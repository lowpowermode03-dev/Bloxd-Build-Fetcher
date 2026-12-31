# Changed — Bundle Modifications Report (Part 043 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `43 / 210` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L26-L79` → after: `L160-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L160-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/370.js#L160-L231) · [Before (L26-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/370.js#L26-L79)

```diff
-       if (!ED.startsWith("./") && !ED.startsWith("../")) return;
-       const mD = ((DD.includes("/") ? DD.slice(0, DD.lastIndexOf("/") + 1) : "") + ED).split("/"),
-         kD = [];
-       for (const cD of mD)
-         if ("" !== cD && "." !== cD)
-           if (".." !== cD) kD.push(cD);
-           else {
-             if (0 === kD.length) return;
-             kD.pop()
-           } const TD = kD.join("/");
-       for (const vD of [TD, `${TD}.ts`, `${TD}.js`])
-         if (vD in aD && !(0, cD.n)(vD)) return vD
-     }
- 
-     function sD(DD) {
-       const ED = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var cU = new Map;
+       return {
+         compilerHost: EU({}, UU, {
+           getCanonicalFileName: function(UU) {
+             return UU
+           },
+           getDefaultLibFileName: function() {
+             return "/" + aU.getDefaultLibFileName(pU)
+           },
+           getNewLine: function() {
+             return UU.newLine
+           },
+           getSourceFile: function(EU, XU) {
+             var dU, HU;
+             return cU.get(EU) || (HU = aU.createSourceFile(EU, UU.readFile(EU), null != (dU = null != XU ? XU : pU.target) ? dU : DU(aU).target, !1), cU.set(HU.fileName, HU), HU)
+           },
+ ... (56 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L33` → after: `L4-L117819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L117819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L4-L117819) · [Before (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L4-L33)

```diff
-   55662: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       default: () => ND
-     });
-     var cD = aD(70),
-       mD = aD(8492),
-       kD = aD(2361),
-       TD = aD(1399),
-       vD = aD.n(TD),
-       nD = aD(2012),
-       sD = aD(5024),
-       ID = aD(1522),
-       uD = aD(8471),
-       yD = aD(8530),
-       SD = aD(8478),
-       CD = aD(8487),
- ... (14 more removed lines; see GitHub link above)
+   55810: (UU, pU, aU) => {
+     var EU = "/index.js",
+       cU = {};
+     (UU => {
+       var pU = Object.defineProperty,
+         cU = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (UU, aU) => {
+           for (var EU in aU) pU(UU, EU, {
+             get: aU[EU],
+             enumerable: !0
+           })
+         }),
+         XU = {};
+       cU(XU, {
+         ANONYMOUS: () => d2,
+         AccessFlags: () => MX,
+         AssertionLevel: () => qa,
+ ... (117800 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L36-L96` → after: `L117822-L126756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R117822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L117822-L126756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L117822-L126756) · [Before (L36-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L36-L96)

```diff
-       let aD = "";
-       const cD = [],
-         mD = "-" !== ED[0].marker ? "ol" : "ul";
-       for (const {
-           indent: kD,
-           content: TD
-         }
-         of ED) {
-         for (; cD.length > 0 && kD < cD[cD.length - 1];) aD += `</${mD}></li>`, cD.pop();
-         (0 === cD.length || kD > cD[cD.length - 1]) && (cD.length > 0 && (aD = aD.replace(/<\/li>$/, "")), aD += `<${mD} class="DocsList">`, cD.push(kD)), aD += `<li class="DocsListItem">${TD}</li>`
-       }
-       for (; cD.length > 0;) aD += `</${mD}>`, cD.pop(), cD.length > 0 && (aD += "</li>");
-       return aD
-     }
-     uD.e.registerLanguage("javascript", SD.d), uD.e.registerLanguage("typescript", CD.b);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function WZU(UU, pU, aU, EU) {
+         const cU = WE.checkDefined(qZU.SmartIndenter.getContainingList(EU, aU)),
+           XU = cK(cU, EU);
+         WE.assert(-1 !== XU), 1 !== cU.length ? (WE.assert(!pU.has(EU), "Deleting a node twice"), pU.add(EU), UU.deleteRange(aU, {
+           pos: sZU(aU, EU),
+           end: XU === cU.length - 1 ? pZU(aU, EU, {}) : hZU(aU, EU, cU[XU - 1], cU[XU + 1])
+         })) : fZU(UU, aU, EU)
+       }(UU => {
+         function pU(UU, pU, aU) {
+           if (aU.namedBindings) {
+             const EU = aU.name.getStart(pU),
+               cU = P0(pU, aU.name.end);
+             if (cU && 28 === cU.kind) {
+               const aU = zs(pU.text, cU.end, !1, !0);
+               UU.deleteRange(pU, {
+ ... (8919 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L98-L113` → after: `L126758-L128505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R126758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L126758-L128505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L126758-L128505) · [Before (L98-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L98-L113)

```diff
-       },
-       ND = (0, cD.memo)((function(DD) {
-         var ED, aD, TD, SD, CD, ND, GD;
-         let {
-           popOutDocs: tD,
-           hideDocs: KD,
-           tutorialEnabled: HD
-         } = DD;
-         const [QD, rD] = (0, cD.useState)(mD.c[0].id), qD = (0, cD.useRef)(null), BD = (0, cD.useRef)(null), [JD, RD] = (0, cD.useState)(""), [XD, oD] = (0, cD.useState)(0), [LD, xD] = (0, cD.useState)(null), [iD, zD] = (0, cD.useState)(!1), [fD, lD] = (0, cD.useState)(160), hD = … [truncated]
-         (0, cD.useEffect)((() => {
-           ZD && JD.length > 0 && (RD(""), gD((DD => DD + 1)))
-         }), [ZD, JD]);
-         const OD = JD.length > 0,
-           dD = (0, cD.useMemo)((() => function(DD) {
-             if (!DD) return [];
-             const ED = DD.toLowerCase(),
+         return 1 === HU.size ? qp(HU.values()) : HU;
+ 
+         function MU(UU, pU) {
+           const aU = XU(UU, pU);
+           if (!aU || !dU) return aU;
+           for (const EU of aU) dU(EU, (pU => {
+             const aU = hU.getOriginalLocationEnsuringConfiguredProject(UU, pU);
+             if (!aU) return;
+             const EU = hU.getScriptInfo(aU.fileName);
+             for (const UU of EU.containingProjects) UU.isOrphan() || HU.has(UU) || sU.enqueue({
+               project: UU,
+               location: aU
+             });
+             const cU = hU.getSymlinkedProjects(EU);
+             cU && cU.forEach(((UU, pU) => {
+               for (const EU of UU) EU.isOrphan() || HU.has(EU) || sU.enqueue({
+ ... (1732 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L115-L130` → after: `L128507-L128530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R128507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L128507-L128530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L128507-L128530) · [Before (L115-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L115-L130)

```diff
-             for (const cD of mD.c) {
-               const DD = cD.content.toLowerCase();
-               let mD = 0,
-                 kD = -1,
-                 TD = 0,
-                 vD = DD.indexOf(ED, TD);
-               for (; - 1 !== vD;) - 1 === kD && (kD = vD), mD++, TD = vD + ED.length, vD = DD.indexOf(ED, TD);
-               if (0 === mD) continue;
-               const nD = Math.max(0, kD - 40),
-                 sD = Math.min(cD.content.length, kD + ED.length + 40),
-                 ID = (nD > 0 ? "..." : "") + cD.content.slice(nD, sD).replace(/\n/g, " ") + (sD < cD.content.length ? "..." : "");
-               aD.push({
-                 doc: cD,
-                 matchCount: mD,
-                 snippet: ID
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((UU => {
+               const pU = UU.getLanguageService().getEditsForFileRename(aU, EU, cU, XU),
+                 sU = [];
+               for (const aU of pU) dU.has(aU.fileName) || (HU.push(aU), sU.push(aU.fileName));
+               for (const aU of sU) dU.add(aU)
+             })), pU ? HU.map((UU => this.mapTextChangeToCodeEdit(UU))) : HU
+           }
+           getCodeFixes(UU, pU) {
+             const {
+               file: aU,
+               project: EU
+             } = this.getFileAndProject(UU), cU = EU.getScriptInfoForNormalizedPath(aU), {
+               startPosition: XU,
+               endPosition: dU
+             } = this.getStartAndEndPosition(UU, cU);
+             let HU;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L132-L163` → after: `L128532-L128850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R128532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L128532-L128850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L128532-L128850) · [Before (L132-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L132-L163)

```diff
-             return aD.sort(((DD, ED) => ED.matchCount - DD.matchCount)), aD
-           }(JD)), [JD]),
-           DE = OD ? null !== (ED = null !== (aD = null === (TD = dD.find((DD => DD.doc.id === QD))) || void 0 === TD ? void 0 : TD.doc) && void 0 !== aD ? aD : null === (SD = dD[0]) || void 0 === SD ? void 0 : SD.doc) && void 0 !== ED ? ED : null : null !== (CD = mD.c.find((DD => … [truncated]
-           {
-             t: EE
-           } = (0, ID.H)(),
-           aE = EE("codeEditor:copySnippet"),
-           cE = (0, cD.useMemo)((() => DE ? function(DD, ED, aD, cD) {
-             let mD = ED;
-             mD = mD.replace(/\r\n/g, "\n");
-             const kD = [];
-             mD = mD.replace(/```(\w*)\n([\s\S]*?)```/g, ((DD, ED, cD) => {
-               const mD = kD.length;
-               let TD = jD(cD);
-               try {
-                 TD = uD.e.highlight(cD.trimEnd(), {
- ... (16 more removed lines; see GitHub link above)
+             return pU ? HU.map((UU => this.mapCodeFixAction(UU))) : HU
+           }
+           getCombinedCodeFix(UU, pU) {
+             let {
+               scope: aU,
+               fixId: EU
+             } = UU;
+             WE.assert("file" === aU.type);
+             const {
+               file: cU,
+               project: XU
+             } = this.getFileAndProject(aU.args), dU = XU.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: cU
+             }, EU, this.getFormatOptions(cU), this.getPreferences(cU));
+             return pU ? {
+ ... (303 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L165-L171` → after: `L128852-L128870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R128852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L128852-L128870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L128852-L128870) · [Before (L165-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L165-L171)

```diff
-               return kD.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${nD}</code>${eD(aD,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${TD}\0`
-             })), mD = jD(mD), mD = mD.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), mD = mD.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), mD = mD.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), mD = mD.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let TD = 0; TD < kD.length; TD++) mD = mD.replace(`\0PLACEHOLDER_${TD}\0`, kD[TD]);
-             if (cD) {
-               const DD = jD(cD).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 ED = new RegExp(DD, "gi");
-               mD = mD.replace(/([^<>]+)(?=<|$)/g, (DD => DD.replace(ED, (DD => `<mark class="DocsHighlight">${DD}</mark>`))))
+               null == (cU = hc) || cU.instant(hc.Phase.Session, "response", {
+                 seq: DU.seq,
+                 command: DU.command,
+                 success: !!XU
+               }), XU ? this.doOutput(XU, DU.command, DU.seq, !0, HU) : dU && this.doOutput(void 0, DU.command, DU.seq, !1, HU, "No content available.")
+             } catch (nU) {
+               if (null == (XU = hc) || XU.popAll(), nU instanceof ec) return null == (dU = hc) || dU.instant(hc.Phase.Session, "commandCanceled", {
+                 seq: null == DU ? void 0 : DU.seq,
+                 command: null == DU ? void 0 : DU.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, DU.command, DU.seq, !0, this.performanceData);
+               this.logErrorWorker(nU, this.toStringMessage(UU), vU), null == (HU = hc) || HU.instant(hc.Phase.Session, "commandError", {
+                 seq: null == DU ? void 0 : DU.seq,
+                 command: null == DU ? void 0 : DU.command,
+                 message: nU.message
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L174-L226` → after: `L128879-L129488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R128879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L128879-L129488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L128879-L129488) · [Before (L174-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L174-L226)

```diff
-           }(DE.id, DE.content, aE, OD ? JD : void 0) : ""), [DE, aE, OD, JD]);
-         (0, cD.useEffect)((() => {
-           const DD = BD.current;
-           if (!DD) return;
-           const ED = DD => {
-             var ED, aD, cD, mD, kD;
-             const TD = null === (ED = (aD = DD.target).closest) || void 0 === ED ? void 0 : ED.call(aD, ".DocsCopyButton");
-             if (!TD) return;
-             DD.preventDefault(), DD.stopPropagation();
-             const vD = null !== (cD = null === (mD = TD.parentElement) || void 0 === mD || null === (kD = mD.querySelector("code")) || void 0 === kD ? void 0 : kD.textContent) && void 0 !== cD ? cD : "";
-             (0, sD.j)(vD.trimEnd()).then((() => {
-               TD.classList.add("Copied"), setTimeout((() => {
-                 TD.classList.remove("Copied")
-               }), 1500)
-             })).catch((DD => {
-               console.warn("Could not copy documentation code", DD)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(UU) {
+             return this.projectService.getFormatCodeOptions(UU)
+           }
+           getPreferences(UU) {
+             return this.projectService.getPreferences(UU)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function MNU(UU) {
+ ... (594 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L228-L234` → after: `L129490-L129515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R129490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L129490-L129515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L129490-L129515) · [Before (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L228-L234)

```diff
-             const aD = Array.from((null === (ED = BD.current) || void 0 === ED ? void 0 : ED.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ED => {
-               var aD;
-               return null === (aD = ED.textContent) || void 0 === aD ? void 0 : aD.includes(DD)
-             }));
-             aD && aD.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return h3.validatePackageName(UU) === h3.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (pU = this.typesRegistryCache) ? void 0 : pU.has(UU)))
+           }
+           installPackage(UU) {
+             this.packageInstallId++;
+             const pU = {
+                 kind: "installPackage",
+                 ...UU,
+                 id: this.packageInstallId
+               },
+               aU = new Promise(((UU, pU) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: UU,
+                   reject: pU
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L236-L237` → after: `L129517-L129522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R129517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L129517-L129522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L129517-L129522) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L236-L237)

```diff
-           }), [BD]),
-           sE = (0, cD.useCallback)((DD => {
+           }
+           enqueueInstallTypingsRequest(UU, pU, aU) {
+             const EU = fBU(UU, pU, aU);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${R3(EU)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(EU) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${EU … [truncated]
+           }
+           handleMessage(UU) {
```

#### 10. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L239-L412` → after: `L129524-L129560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R129524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L129524-L129560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L129524-L129560) · [Before (L239-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L239-L412)

```diff
-             const cD = null !== (ED = null === (aD = qD.current) || void 0 === aD ? void 0 : aD.clientWidth) && void 0 !== ED ? ED : window.innerWidth,
-               mD = Math.max(120, cD - 200);
-             return Math.min(Math.max(DD, 120), mD)
-           }), []),
-           IE = (0, cD.useCallback)((() => {
-             var DD;
-             hD.current && (hD.current = !1, null === (DD = qD.current) || void 0 === DD || DD.classList.remove("DocsSidebarResizing"))
-           }), []),
-           uE = (0, cD.useCallback)((DD => {
-             var ED;
-             DD.preventDefault(), hD.current = !0, null === (ED = qD.current) || void 0 === ED || ED.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, cD.useEffect)((() => {
-           const DD = qD.current,
-             ED = DD => {
-               if (!hD.current || !qD.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${R3(UU)}`), UU.kind) {
+               case K3:
+                 this.typesRegistryCache = new Map(Object.entries(UU.typesRegistry));
+                 break;
+               case M3: {
+                 const EU = null == (pU = this.packageInstalledPromise) ? void 0 : pU.get(UU.id);
+                 WE.assertIsDefined(EU, "Should find the promise for package install"), null == (aU = this.packageInstalledPromise) || aU.delete(UU.id), UU.success ? EU.resolve({
+                   successMessage: UU.message
+                 }) : EU.reject(UU.message), this.projectService.updateTypingsForProject(UU), this.event(UU, "setTypings");
+                 break
+               }
+               case C3: {
+                 const pU = {
+                     message: UU.message
+                   },
+                   aU = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L414-L427` → after: `L129562-L129717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R129562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L129562-L129717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/371.js#L129562-L129717) · [Before (L414-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/371.js#L414-L427)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, FD.jsx)("div", {
-                   className: "DocsContent",
-                   ref: BD,
-                   dangerouslySetInnerHTML: {
-                     __html: cE
-                   }
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                     aU = "telemetry";
+                   this.event(pU, aU)
+                 }
+                 const pU = {
+                     eventId: UU.eventId,
+                     packages: UU.packagesToInstall,
+                     success: UU.installSuccess
+                   },
+                   aU = "endInstallTypes";
+                 this.event(pU, aU);
+                 break
+               }
+               case n3:
+                 this.projectService.updateTypingsForProject(UU);
+                 break;
+               case A3:
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   55881: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       handleLobbyPromoMessage: () => eD
+   56154: (UU, pU, aU) => {
+     aU.d(pU, {
+       collectImportedWorldCodePluginNames: () => vU
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L8-L11) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L8-L24)

```diff
-     var cD = aD(1632),
-       mD = aD(43265),
-       kD = aD(925),
-       TD = aD(2852),
-       vD = aD(2772),
-       nD = aD(1762),
-       sD = aD(1819),
-       ID = aD(5583),
-       uD = aD(785);
-     let yD = null;
- 
-     function SD() {
-       var DD;
-       null === (DD = yD) || void 0 === DD || DD(), yD = null
-     }
-     const CD = 6e5,
- ... (1 more removed lines; see GitHub link above)
+     var EU = aU(5091),
+       cU = aU(43535),
+       XU = aU(55810),
+       dU = aU.n(XU);
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L27-L37` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L14-L19) · [Before (L27-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L27-L37)

```diff
-       if (null === (0, mD.n)(DD)) return;
-       const ED = function() {
-         SD();
-         let DD = !1,
-           ED = null;
-         const {
-           websocketUrl: aD,
-           lobbyName: cD
-         } = vD.gameBridge.latest("connectedGame"), mD = vD.gameBridge.subscribe("connectedGame", (DD => {
-           DD.websocketUrl === aD && DD.lobbyName === cD || kD()
-         }));
+       const pU = UU.importClause;
+       if (!pU) return !0;
+       if (pU.isTypeOnly) return !1;
+       const aU = pU.namedBindings;
+       return !(aU && !dU().isNamespaceImport(aU)) || (!!pU.name || aU.elements.some((UU => !UU.isTypeOnly)))
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L39-L64` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L21-L22) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L39-L64)

```diff
-         function kD() {
-           var aD;
-           DD = !0, null === (aD = ED) || void 0 === aD || aD(), mD()
-         }
-         return yD = kD, () => {
-           if (DD) return;
-           (0, uD.g)("lobby_promo_v1"), (0, ID.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const aD = performance.now();
-           ED = (0, sD.r)((DD => {
-             let {
-               fps: ED,
-               startMs: cD
-             } = DD;
-             cD >= aD && (kD(), (0, ID.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", ED.toFixed(1)))
-           }))
-         }
- ... (10 more removed lines; see GitHub link above)
+     function sU(UU) {
+       return !UU.isTypeOnly && (!UU.exportClause || !dU().isNamedExports(UU.exportClause) || (0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly))))
```

#### 5. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L68-L86` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L25-L26) · [Before (L68-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L68-L86)

```diff
-     function eD(DD, ED) {
-       DD === mD.d ? jD(ED) : DD === mD.g ? function(DD) {
-         const ED = (0, mD.n)(DD);
-         null !== ED && (VD = !0, aD.e(270).then((() => aD(67006))).then((DD => {
-           let {
-             openLobbyPromoPopup: aD
-           } = DD;
-           aD(ED.pack)
-         })).catch((DD => {
-           console.error("Lobby promo popup failed to load", DD)
-         })))
-       }(ED) : DD === mD.b && (SD(), VD && aD.e(270).then((() => aD(67006))).then((DD => {
-         let {
-           closeLobbyPromoPopup: ED
-         } = DD;
-         ED()
- ... (3 more removed lines; see GitHub link above)
+     function hU(UU) {
+       return dU().isImportDeclaration(UU) && dU().isStringLiteral(UU.moduleSpecifier) && HU(UU) || dU().isExportDeclaration(UU) && UU.moduleSpecifier && dU().isStringLiteral(UU.moduleSpecifier) && sU(UU) ? UU.moduleSpecifier.text : dU().isImportEqualsDeclaration(UU) && !UU.isType … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L88` → after: `L28-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L28-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/372.js#L28-L83) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/372.js#L88)

```diff
-   }
+ 
+     function DU(UU, pU, aU) {
+       if (!pU.startsWith("./") && !pU.startsWith("../")) return;
+       const cU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + pU).split("/"),
+         XU = [];
+       for (const EU of cU)
+         if ("" !== EU && "." !== EU)
+           if (".." !== EU) XU.push(EU);
+           else {
+             if (0 === XU.length) return;
+             XU.pop()
+           } const dU = XU.join("/");
+       for (const HU of [dU, `${dU}.ts`, `${dU}.js`])
+         if (HU in aU && !(0, EU.s)(HU)) return HU
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/373.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/373.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => TD
+       default: () => PU
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L10` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/373.js#L8-L20) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/373.js#L8-L10)

```diff
-     var cD = aD(1870),
-       mD = aD(1877),
-       kD = aD(1435);
+     var EU = aU(76),
+       cU = aU(8622),
+       XU = aU(2370),
+       dU = aU(1423),
+       HU = aU.n(dU),
+       sU = aU(2018),
+       hU = aU(5157),
+       DU = aU(1609),
+       vU = aU(8601),
+       AU = aU(8644),
+       nU = aU(8612),
+       MU = aU(8620),
+       KU = aU(1455);
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L13-L31` → after: `L23-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L23-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/373.js#L23-L193) · [Before (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/373.js#L13-L31)

```diff
-       cD.NotificationProvider.showCustomPopup({
-         body: ED => (0, kD.jsx)(mD.k, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: ED
-           },
-           children: (0, kD.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: DD.map((DD => {
-               let {
-                 name: ED,
-                 amount: aD
-               } = DD;
- ... (3 more removed lines; see GitHub link above)
+       return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+ 
+     function bU(UU) {
+       const pU = [];
+       for (const XU of UU.split("\n")) {
+         const UU = XU.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         UU && pU.push({
+           indent: UU[1].replace(/\t/g, "  ").length,
+           marker: UU[2],
+           content: UU[3]
+         })
+       }
+       let aU = "";
+       const EU = [],
+         cU = "-" !== pU[0].marker ? "ol" : "ul";
+ ... (155 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L34-L37` → after: `L217-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L217-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/373.js#L217-L431) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/373.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [NU, Up]);
+         const Ep = (0, EU.useCallback)((UU => {
+             if (!xU.current) return;
+             const pU = xU.current.querySelectorAll(".DocsHighlight");
+             if (0 === pU.length) return;
+             const aU = (uU + UU + pU.length) % pU.length;
+             YU(aU), LU(aU)
+           }), [uU]),
+           cp = (0, EU.useCallback)((UU => {
+             var pU;
+             const aU = null === (pU = FU[UU]) || void 0 === pU ? void 0 : pU.tabStep;
+             aU && aU === tU && (0, RU.i)(aU), UU !== PU ? (SU(!0), IU(UU), YU(0), xU.current && (xU.current.scrollTop = 0), oU && LU(0)) : SU(!GU)
+           }), [oU, PU, GU, tU]),
+           Xp = (0, EU.useCallback)((UU => {
+             var pU;
+             const aU = Array.from((null === (pU = xU.current) || void 0 === pU ? void 0 : pU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((pU => {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   55909: (DD, ED, aD) => {
-     aD.d(ED, {
-       ensureLocalBloxdTypes: () => VD
+   56127: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       handleLobbyPromoMessage: () => TU
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L8-L17) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L8-L17)

```diff
-     var cD = aD(8535),
-       mD = aD(55590),
-       kD = aD(55584),
-       TD = aD(43275),
-       vD = aD(43290),
-       nD = aD(43307);
-     const sD = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var EU = aU(1690),
+       cU = aU(43509),
+       XU = aU(996),
+       dU = aU(2865),
+       HU = aU(2760),
+       sU = aU(1566),
+       hU = aU(1849),
+       DU = aU(5715),
+       vU = aU(851);
+     let AU = null;
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L19-L21` → after: `L19-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L19-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L19-L28) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L19-L21)

```diff
-     function ID(DD) {
-       return DD.replace(/^\//, "")
-     }
+     function nU() {
+       MU();
+       let UU = !1,
+         pU = null;
+       const {
+         websocketUrl: aU,
+         lobbyName: EU
+       } = HU.gameBridge.latest("connectedGame"), cU = HU.gameBridge.subscribe("connectedGame", (UU => {
+         UU.websocketUrl === aU && UU.lobbyName === EU || XU()
+       }));
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L23-L42` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L30-L32) · [Before (L23-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L23-L42)

```diff
-     function uD(DD) {
-       return ID((0, vD.t)(DD.name, "")).replace(/\/$/, "")
-     }
- 
-     function yD(DD) {
-       return DD.typesVfsPath.slice(DD.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function SD(DD) {
-       return JSON.stringify({
-         name: DD.specifier,
-         types: yD(DD)
-       }, null, "\t") + "\n"
-     }
-     async function CD(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (4 more removed lines; see GitHub link above)
+       function XU() {
+         var aU;
+         UU = !0, null === (aU = pU) || void 0 === aU || aU(), cU()
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L44-L66` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L34-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L34-L44) · [Before (L44-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L44-L66)

```diff
-       return aD
-     }
-     async function FD(DD, ED, aD) {
-       const cD = uD(ED),
-         mD = await (0, nD.k)(DD, cD);
-       if (!mD) return;
-       const kD = new Set([yD(ED), "package.json"]);
-       if (aD)
-         for (const nD of Object.keys(ED.files)) kD.add(nD);
-       const TD = await CD(mD),
-         vD = new Set;
-       for (const uD of TD) {
-         if (kD.has(uD)) continue;
-         await (0, nD.C)(DD, `${cD}/${uD}`);
-         const ED = uD.split("/");
-         for (let DD = 1; DD < ED.length; DD++) vD.add(ED.slice(0, DD).join("/"))
- ... (7 more removed lines; see GitHub link above)
+       return AU = XU, () => {
+         if (UU) return;
+         (0, vU.k)("lobby_promo_v1"), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
+         const aU = performance.now();
+         pU = (0, hU.n)((UU => {
+           let {
+             fps: pU,
+             startMs: EU
+           } = UU;
+           EU >= aU && (XU(), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", pU.toFixed(1)))
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L71-L94` → after: `L56-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L56-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L56-L66) · [Before (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L71-L94)

```diff
-       const ED = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const cD of Object.values(TD.e)) ED[cD.specifier] = [`.${cD.typesVfsPath}`];
-       const aD = [];
-       for (const cD of DD)
-         for (const DD of Object.keys(cD.files)) aD.push(ID((0, vD.t)(cD.name, DD)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
-           noEmit: !0,
- ... (8 more removed lines; see GitHub link above)
+       if (null === (0, cU.m)(UU)) return;
+       const pU = nU();
+       (0, sU.E)(EU.W, {
+         maxAgeMs: KU
+       }).catch((() => null)).then((UU => {
+         if (null === UU) return;
+         const aU = (0, XU.x)(),
+           EU = null !== aU && VU.has(aU),
+           cU = UU && (0, dU.purchasesAllowed)() && !EU;
+         HU.gameBridge.send("setLobbyPromoShown", cU && "display" === vU.b.lobby_promo_v1), cU && pU()
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L96-L107` → after: `L68-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L68-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/374.js#L68-L90) · [Before (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/374.js#L96-L107)

```diff
-     async function VD(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const aD = new Set(ED.map((DD => DD.name))),
-         yD = Object.values(TD.e).flatMap((ED => {
-           const cD = ID(ED.typesVfsPath),
-             mD = `${uD(ED)}/package.json`;
-           return [...aD.has(ED.name) ? Object.entries(ED.files).map((aD => {
-             let [cD, mD] = aD;
-             return (0, nD.L)(DD, ID((0, vD.t)(ED.name, cD)), mD)
-           })) : [], (0, nD.L)(DD, cD, ED.types), (0, nD.L)(DD, mD, SD(ED))]
-         }));
-       await Promise.all([(0, nD.L)(DD, "node_modules/@bloxd/index.d.ts", cD.default), (0, nD.L)(DD, "node_modules/@bloxd/globals.d.ts", kD.d), (0, nD.L)(DD, "node_modules/@bloxd/lib.d.ts", mD.e), (0, nD.L)(DD, "node_modules/@bloxd/package.json", sD), (0, nD.L)(DD, "tsconfig.json" … [truncated]
+     let CU = !1;
+ 
+     function rU(UU) {
+       const pU = (0, cU.m)(UU);
+       null !== pU && (CU = !0, aU.e(271).then((() => aU(67444))).then((UU => {
+         let {
+           openLobbyPromoPopup: aU
+         } = UU;
+         aU(pU.pack)
+       })).catch((UU => {
+         console.error("Lobby promo popup failed to load", UU)
+       })))
+     }
+ 
+     function TU(UU, pU) {
+       UU === cU.g ? bU(pU) : UU === cU.h ? rU(pU) : UU === cU.d && (MU(), CU && aU.e(271).then((() => aU(67444))).then((UU => {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   55924: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => sD
+   56134: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       openSeasonPassRewardsCreditedPopup: () => dU
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/375.js#L8-L10) · [Before (L8-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/375.js#L8-L156)

```diff
-     var cD = aD(44245),
-       mD = aD(44259),
-       kD = aD(44237),
-       TD = aD(44254),
-       vD = aD(44308);
-     class nD {
-       constructor(DD, ED, aD, cD) {
-         this.name = DD, this.worldAxisForNormal = ED, this.worldAxisForFileX = aD, this.worldAxisForFileY = cD
-       }
-     }
-     class sD {
-       static _NearestPow2Floor(DD) {
-         return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(DD) {
-         if (!DD.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var EU = aU(1897),
+       cU = aU(1901),
+       XU = aU(1455);
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/375.js#L13-L36) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/375.js#L159)

```diff
-       return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
+       EU.NotificationProvider.showCustomPopup({
+         body: pU => (0, XU.jsx)(cU.i, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: pU
+           },
+           children: (0, XU.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: UU.map((UU => {
+               let {
+                 name: pU,
+                 amount: aU
+               } = UU;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L2)

```diff
- export const ids = [375, 376];
+ export const ids = [376];
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   55931: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       _DDSTextureLoader: () => kD
+   56158: (UU, pU, aU) => {
+     aU.d(pU, {
+       ensureLocalBloxdTypes: () => bU
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L8-L42) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L8-L12)

```diff
-     var cD = aD(44237),
-       mD = aD(55922);
-     class kD {
-       constructor() {
-         this.supportCascades = !0
+     var EU = aU(8649),
+       cU = aU(55786),
+       XU = aU(55780),
+       dU = aU(43523),
+       HU = aU(43535),
+       sU = aU(43543);
+     const hU = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function DU(UU) {
+       return UU.replace(/^\//, "")
+     }
+ 
+     function vU(UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L44-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L44-L59) · [Before (L14-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L14-L32)

```diff
-       loadCubeData(DD, ED, aD, kD) {
-         const TD = ED.bV();
-         let vD, nD = !1,
-           sD = 1e3;
-         if (Array.isArray(DD))
-           for (let cD = 0; cD < DD.length; cD++) {
-             const aD = DD[cD];
-             vD = mD.DDSTools.GetDDSInfo(aD), ED.width = vD.width, ED.height = vD.height, nD = (vD.isRGB || vD.isLuminance || vD.mipmapCount > 1) && ED.generateMipMaps, TD._unpackFlipY(vD.isCompressed), mD.DDSTools.UploadDDSLevels(TD, ED, aD, vD, nD, 6, -1, cD), vD.isFourCC || 1 ! … [truncated]
-           } else {
-             const kD = DD;
-             vD = mD.DDSTools.GetDDSInfo(kD), ED.width = vD.width, ED.height = vD.height, aD && (vD.sphericalPolynomial = new cD.c), nD = (vD.isRGB || vD.isLuminance || vD.mipmapCount > 1) && ED.generateMipMaps, TD._unpackFlipY(vD.isCompressed), mD.DDSTools.UploadDDSLevels(TD, ED, … [truncated]
-           }
-         TD._setCubeMapTextureParams(ED, nD, sD), ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), kD && kD({
-           isDDS: !0,
-           width: ED.width,
-           info: vD,
- ... (3 more removed lines; see GitHub link above)
+       return aU
+     }
+     async function KU(UU, pU, aU) {
+       const EU = vU(pU),
+         cU = await (0, sU.h)(UU, EU);
+       if (!cU) return;
+       const XU = new Set([AU(pU), "package.json"]);
+       if (aU)
+         for (const sU of Object.keys(pU.files)) XU.add(sU);
+       const dU = await MU(cU),
+         HU = new Set;
+       for (const vU of dU) {
+         if (XU.has(vU)) continue;
+         await (0, sU.v)(UU, `${EU}/${vU}`);
+         const pU = vU.split("/");
+         for (let UU = 1; UU < pU.length; UU++) HU.add(pU.slice(0, UU).join("/"))
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L61-L66) · [Before (L34-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L34-L39)

```diff
-       loadData(DD, ED, aD) {
-         const cD = mD.DDSTools.GetDDSInfo(DD),
-           kD = (cD.isRGB || cD.isLuminance || cD.mipmapCount > 1) && ED.generateMipMaps && Math.max(cD.width, cD.height) >> cD.mipmapCount - 1 === 1;
-         aD(cD.width, cD.height, kD, cD.isFourCC, (() => {
-           mD.DDSTools.UploadDDSLevels(ED.bV(), ED, DD, cD, kD, 1)
-         }))
+       const hU = [...HU].sort(((UU, pU) => pU.split("/").length - UU.split("/").length));
+       for (const vU of hU) try {
+         await (0, sU.v)(UU, `${EU}/${vU}`)
+       } catch (DU) {
+         if (DU instanceof DOMException && "InvalidModificationError" === DU.name) continue;
+         throw DU
```

#### 6. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L71-L94) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L198)

```diff
-       return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
+       const pU = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const EU of Object.values(dU.e)) pU[EU.specifier] = [`.${EU.typesVfsPath}`];
+       const aU = [];
+       for (const EU of UU)
+         for (const UU of Object.keys(EU.files)) aU.push(DU((0, HU.v)(EU.name, UU)));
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

#### 7. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/376.js#L96-L107) · [Before (L200-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/376.js#L200-L466)

```diff
-     const ID = sD("DXT1"),
-       uD = sD("DXT3"),
-       yD = sD("DXT5"),
-       SD = sD("DX10");
-     class CD {
-       static GetDDSInfo(DD) {
-         const ED = new Int32Array(DD.buffer, DD.byteOffset, 31),
-           aD = new Int32Array(DD.buffer, DD.byteOffset, 35);
-         let cD = 1;
-         ED[2] & vD && (cD = Math.max(1, ED[7]));
-         const mD = ED[21],
-           kD = mD === SD ? aD[32] : 0;
-         let TD = 0;
-         switch (mD) {
-           case 113:
-             TD = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function bU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const aU = new Set(pU.map((UU => UU.name))),
+         AU = Object.values(dU.e).flatMap((pU => {
+           const EU = DU(pU.typesVfsPath),
+             cU = `${vU(pU)}/package.json`;
+           return [...aU.has(pU.name) ? Object.entries(pU.files).map((aU => {
+             let [EU, cU] = aU;
+             return (0, sU.B)(UU, DU((0, HU.v)(pU.name, EU)), cU)
+           })) : [], (0, sU.B)(UU, EU, pU.types), (0, sU.B)(UU, cU, nU(pU))]
+         }));
+       await Promise.all([(0, sU.B)(UU, "node_modules/@bloxd/index.d.ts", EU.default), (0, sU.B)(UU, "node_modules/@bloxd/globals.d.ts", XU.c), (0, sU.B)(UU, "node_modules/@bloxd/lib.d.ts", cU.e), (0, sU.B)(UU, "node_modules/@bloxd/package.json", hU), (0, sU.B)(UU, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L4-L1668)

```diff
-   55946: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       _ENVTextureLoader: () => dD
-     });
-     var cD = aD(44205),
-       mD = aD(44245),
-       kD = aD(44259),
-       TD = aD(44237),
-       vD = aD(44072),
-       nD = aD(44275),
-       sD = (aD(44351), aD(44281)),
-       ID = aD(44370),
-       uD = aD(44077),
-       yD = aD(44097),
-       SD = aD(44284),
-       CD = aD(44295),
- ... (1649 more removed lines; see GitHub link above)
+   56185: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1670-L1671` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L1670-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1670-L1671)

```diff
-       e: () => sD,
-       f: () => ID
+       b: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1673-L1865` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L8-L12) · [Before (L1673-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1673-L1865)

```diff
-     var cD = aD(44391),
-       mD = aD(44480),
-       kD = aD(44077),
-       TD = aD(44097),
-       vD = aD(44541);
-     const nD = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class sD {
-       constructor(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD;
-         this._fullscreenViewport = new mD.d(0, 0, 1, 1);
-         const aD = ED.positions ?? nD.positions,
-           kD = ED.indices ?? nD.indices;
-         this.engine = DD, this._vertexBuffers = {
- ... (177 more removed lines; see GitHub link above)
+     var EU = aU(44459),
+       cU = aU(44477),
+       XU = aU(44453),
+       dU = aU(44461),
+       HU = aU(44517);
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1877` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L24) · [Before (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1877)

```diff
-         DD.ZED()?.bV().flushFramebuffer();
+         UU.CpU()?.KV().flushFramebuffer();
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1920` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L67) · [Before (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1920)

```diff
-         const mD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
+         const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
```

#### 6. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1959` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L106) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1959)

```diff
-         const cD = new kD.b;
+         const EU = new XU.c;
```

#### 7. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1979` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L126) · [Before (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1979)

```diff
-               isNaN(VD) && (VD = 0), isNaN(eD) && (eD = 0), isNaN(bD) && (bD = 0), 0 === DD.type && (VD /= 255, eD /= 255, bD /= 255), DD.gammaSpace && (VD = Math.pow((0, mD.b)(VD), TD.e), eD = Math.pow((0, mD.b)(eD), TD.e), bD = Math.pow((0, mD.b)(bD), TD.e));
+               isNaN(bU) && (bU = 0), isNaN(CU) && (CU = 0), isNaN(rU) && (rU = 0), 0 === UU.type && (bU /= 255, CU /= 255, rU /= 255), UU.gammaSpace && (bU = Math.pow((0, cU.d)(bU), dU.l), CU = Math.pow((0, cU.d)(CU), dU.l), rU = Math.pow((0, cU.d)(rU), dU.l));
```

#### 8. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1987-L1988` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L134-L135) · [Before (L1987-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1987-L1988)

```diff
-               } else VD = (0, mD.b)(VD, 0, WD), eD = (0, mD.b)(eD, 0, WD), bD = (0, mD.b)(bD, 0, WD);
-               const wD = new vD.b(VD, eD, bD);
+               } else bU = (0, cU.d)(bU, 0, TU), CU = (0, cU.d)(CU, 0, TU), rU = (0, cU.d)(rU, 0, TU);
+               const fU = new HU.d(bU, CU, rU);
```

#### 9. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1995` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L142) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1995)

```diff
-         return cD.scaleInPlace(SD), cD.convertIncidentRadianceToIrradiance(), cD.convertIrradianceToLambertianRadiance(), kD.c.FromHarmonics(cD)
+         return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
```

#### 10. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L1998` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L145) · [Before (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L1998)

```diff
-     sD._FileFaces = [new nD("right", new cD.p(1, 0, 0), new cD.p(0, 0, -1), new cD.p(0, -1, 0)), new nD("left", new cD.p(-1, 0, 0), new cD.p(0, 0, 1), new cD.p(0, -1, 0)), new nD("up", new cD.p(0, 1, 0), new cD.p(1, 0, 0), new cD.p(0, 0, 1)), new nD("down", new cD.p(0, -1, 0), ne … [truncated]
+     hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), ne … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2000-L2008` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L147-L149) · [Before (L2000-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2000-L2008)

```diff
-   55960: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       Dispose: () => eD,
-       DumpData: () => VD,
-       DumpDataAsync: () => jD,
-       DumpFramebuffer: () => FD,
-       DumpTools: () => bD,
-       EncodeImageAsync: () => CD,
-       RegisterDumpTools: () => wD
+   56183: (UU, pU, aU) => {
+     aU.d(pU, {
+       DDSTools: () => MU
```

#### 12. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2010-L2048` → after: `L151-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L151-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L151-L190) · [Before (L2010-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2010-L2048)

```diff
-     var cD = aD(44281),
-       mD = aD(55953),
-       kD = aD(44355),
-       TD = aD(44259),
-       vD = aD(44084),
-       nD = aD(44106),
-       sD = aD(44330),
-       ID = aD(44284);
-     let uD = null;
-     async function yD() {
-       return uD || (uD = async function() {
-         const DD = vD.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         DD instanceof OffscreenCanvas && nD.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: ED
-         } = await Promise.resolve().then((() => aD(44092)));
- ... (23 more removed lines; see GitHub link above)
+     var EU = aU(44477),
+       cU = aU(44317),
+       XU = aU(56185),
+       dU = aU(44557);
+     const HU = 131072,
+       sU = 131072;
+ 
+     function hU(UU) {
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
+     }
+     const DU = hU("DXT1"),
+       vU = hU("DXT3"),
+       AU = hU("DXT5"),
+       nU = hU("DX10");
+     class MU {
+       static GetDDSInfo(UU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2050-L2054` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L192-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L192-L211) · [Before (L2050-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2050-L2054)

```diff
-           canvas: DD,
-           dumpEngine: {
-             engine: cD,
-             renderer: kD,
-             wrapper: sD
+           width: pU[4],
+           height: pU[3],
+           mipmapCount: EU,
+           isFourCC: 4 === (4 & pU[20]),
+           isRGB: 64 === (64 & pU[20]),
+           isLuminance: (pU[20] & sU) === sU,
+           isCube: 512 === (512 & pU[28]),
+           isCompressed: cU === DU || cU === vU || cU === AU,
+           dxgiFormat: XU,
+           textureType: dU
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         const HU = new Float32Array(EU),
+           sU = new Uint16Array(cU, aU);
+         let hU = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2057-L2072` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L227-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L227-L239) · [Before (L2057-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2057-L2072)

```diff
-       }()), await uD
-     }
-     let SD = (() => {
-       var DD;
-       let ED, aD = [];
-       return DD = class {
-         static async EncodeImageAsync(DD, ED, aD, cD, mD, TD) {
-           const vD = await yD(),
-             nD = vD.dumpEngine;
-           nD.engine.setSize(ED, aD, !0);
-           const sD = nD.engine.createRawTexture(DD, ED, aD, 5, !1, !mD, 1);
-           return nD.renderer.setViewport(), nD.renderer.applyEffectWrapper(nD.wrapper), nD.wrapper.effect._bindTexture("textureSampler", sD), nD.renderer.draw(), sD.dispose(), await new Promise(((DD, ED) => {
-             kD.e.ToBlob(vD.canvas, (aD => {
-               aD ? DD(aD) : ED(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), cD, TD)
-           }))
+         return new Uint16Array(cU, aU, EU)
+       }
+       static _GetFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         if (MU.StoreLODInAlphaChannel) {
+           const dU = new Float32Array(EU),
+             HU = new Float32Array(cU, aU);
+           let sU = 0;
+           for (let aU = 0; aU < pU; aU++)
+             for (let pU = 0; pU < UU; pU++) {
+               const EU = 4 * (pU + aU * UU);
+               dU[sU] = HU[EU], dU[sU + 1] = HU[EU + 1], dU[sU + 2] = HU[EU + 2], dU[sU + 3] = XU, sU += 4
+             }
+           return dU
```

#### 15. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2074-L2113` → after: `L241-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L241-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L241-L359) · [Before (L2074-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2074-L2113)

```diff
-       }, (() => {
-         const mD = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ED = [ID.g], (0, cD.g)(DD, null, ED, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: DD => "EncodeImageAsync" in DD,
-             get: DD => DD.EncodeImageAsync
-           },
-           metadata: mD
-         }, null, aD), mD && Object.defineProperty(DD, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
- ... (24 more removed lines; see GitHub link above)
+         return new Float32Array(cU, aU, EU)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         const HU = new Uint16Array(EU),
+           sU = new Float32Array(cU, aU);
+         let hU = 0;
+         for (let DU = 0; DU < pU; DU++)
+           for (let pU = 0; pU < UU; pU++) HU[hU] = (0, dU.f)(sU[hU]), HU[hU + 1] = (0, dU.f)(sU[hU + 1]), HU[hU + 2] = (0, dU.f)(sU[hU + 2]), MU.StoreLODInAlphaChannel ? HU[hU + 3] = (0, dU.f)(XU) : HU[hU + 3] = (0, dU.f)(sU[hU + 3]), hU += 4;
+         return HU
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(UU, pU, aU, cU, XU, dU) {
+         const HU = new Uint8Array(cU),
+           sU = new Float32Array(XU, aU);
+         let hU = 0;
+         for (let DU = 0; DU < pU; DU++)
+           for (let pU = 0; pU < UU; pU++) {
+ ... (103 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2115` → after: `L361-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L361-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/377.js#L361-L426) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/377.js#L2115)

```diff
-         aD = DD
+         var BU;
+         const uU = MU._ExtractLongWordOrder(rU[23]),
+           YU = MU._ExtractLongWordOrder(rU[24]),
+           NU = MU._ExtractLongWordOrder(rU[25]),
+           LU = MU._ExtractLongWordOrder(rU[26]);
+         zU && (IU = UU._getRGBABufferInternalSizedFormat(EU.textureType)), RU = 1, rU[2] & HU && !1 !== dU && (RU = Math.max(1, rU[7]));
+         const GU = KU || 0,
+           SU = UU.getCaps();
+         for (let cU = GU; cU < sU; cU++) {
+           for (fU = rU[4], WU = rU[3], FU = 0; FU < RU; ++FU) {
+             if (-1 === hU || hU === FU) {
+               const XU = -1 === hU ? FU : 0;
+               if (!EU.isCompressed && EU.isFourCC) {
+                 pU.format = 5, PU = fU * WU * 4;
+                 let EU = null;
+                 if (UU._badOS || UU._badDesktopOS || !SU.textureHalfFloat && !SU.textureFloat) 128 === xU ? (EU = MU._GetFloatAsUIntRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU), bU && 0 == XU && bU.push(MU._GetFloatRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, … [truncated]
+ ... (50 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L2)

```diff
- export const ids = [378];
+ export const ids = [377, 378];
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L4)

```diff
-   55926: (DD, ED, aD) => {
+   56200: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L6)

```diff
-       _IESTextureLoader: () => vD
+       _DDSTextureLoader: () => XU
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L8-L195) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L8)

```diff
-     var cD = aD(44259);
+     var EU = aU(44453),
+       cU = aU(56183);
+     class XU {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(UU, pU, aU, XU) {
+         const dU = pU.KV();
+         let HU, sU = !1,
+           hU = 1e3;
+         if (Array.isArray(UU))
+           for (let EU = 0; EU < UU.length; EU++) {
+             const aU = UU[EU];
+             HU = cU.DDSTools.GetDDSInfo(aU), pU.width = HU.width, pU.height = HU.height, sU = (HU.isRGB || HU.isLuminance || HU.mipmapCount > 1) && pU.generateMipMaps, dU._unpackFlipY(HU.isCompressed), cU.DDSTools.UploadDDSLevels(dU, pU, aU, HU, sU, 6, -1, EU), HU.isFourCC || 1 ! … [truncated]
+           } else {
+             const XU = UU;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L198) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L11)

```diff
-       return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L200-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L200-L465) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L13-L17)

```diff
- 
-     function kD(DD, ED, aD) {
-       for (; aD.length !== ED;) {
-         const ED = mD(DD.lines[DD.index++]);
-         aD.push(...ED)
+     const DU = hU("DXT1"),
+       vU = hU("DXT3"),
+       AU = hU("DXT5"),
+       nU = hU("DX10");
+     class MU {
+       static GetDDSInfo(UU) {
+         const pU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           aU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let EU = 1;
+         pU[2] & HU && (EU = Math.max(1, pU[7]));
+         const cU = pU[21],
+           XU = cU === nU ? aU[32] : 0;
+         let dU = 0;
+         switch (cU) {
+           case 113:
+             dU = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/378.js#L468) · [Before (L20-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/378.js#L20-L101)

```diff
- 
-     function TD(DD, ED, aD) {
-       let mD = 0,
-         kD = 0,
-         TD = 0,
-         vD = 0,
-         nD = 0,
-         sD = 0;
-       for (let cD = 0; cD < DD.numberOfHorizontalAngles - 1; cD++)
-         if (aD < DD.horizontalAngles[cD + 1] || cD === DD.numberOfHorizontalAngles - 2) {
-           kD = cD, TD = DD.horizontalAngles[cD], vD = DD.horizontalAngles[cD + 1];
-           break
-         } for (let cD = 0; cD < DD.numberOfVerticalAngles - 1; cD++)
-         if (ED < DD.verticalAngles[cD + 1] || cD === DD.numberOfVerticalAngles - 2) {
-           mD = cD, nD = DD.verticalAngles[cD], sD = DD.verticalAngles[cD + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     MU.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L4)

```diff
-   55935: (DD, ED, aD) => {
+   56215: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L6)

```diff
-       _BasisTextureLoader: () => eD
+       _ENVTextureLoader: () => OU
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L11` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L8-L553) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L8-L11)

```diff
-     var cD, mD = aD(44355),
-       kD = aD(44106),
-       TD = aD(55942),
-       vD = aD(44072);
+     var EU = aU(44403),
+       cU = aU(44459),
+       XU = aU(44477),
+       dU = aU(44453),
+       HU = aU(44292),
+       sU = aU(44488),
+       hU = (aU(44564), aU(44491)),
+       DU = aU(44587),
+       vU = aU(44295),
+       AU = aU(44314),
+       nU = aU(44496),
+       MU = aU(44509),
+       KU = aU(44486),
+       VU = aU(44367),
+       bU = aU(56224);
+     let CU = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L14-L43` → after: `L556-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L556-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L556-L759) · [Before (L14-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L14-L43)

```diff
-       const DD = 0,
-         ED = 1,
-         aD = 2,
-         cD = 3,
-         mD = 6,
-         kD = 8,
-         TD = 9,
-         vD = 10,
-         nD = 14;
-       let sD = null;
- 
-       function ID(DD, ED, aD, cD, mD) {
-         const kD = DD.getImageTranscodedSizeInBytes(ED, aD, cD);
-         let TD = new Uint8Array(kD);
-         if (!DD.transcodeImage(TD, ED, aD, cD, 1, 0)) return null;
-         if (mD) {
- ... (14 more removed lines; see GitHub link above)
+       rU || (rU = !0, VU.b.prototype.setTextureFromPostProcess = function(UU, pU, aU) {
+         let EU = null;
+         pU && (pU._forcedOutputTexture ? EU = pU._forcedOutputTexture : pU._textures.data[pU._currentRenderTextureInd] && (EU = pU._textures.data[pU._currentRenderTextureInd])), this._bindTexture(UU, EU?.texture ?? null, aU)
+       }, VU.b.prototype.setTextureFromPostProcessOutput = function(UU, pU, aU) {
+         this._bindTexture(UU, pU?._outputTexture?.texture ?? null, aU)
+       }, AU.c.prototype.setTextureFromPostProcess = function(UU, pU) {
+         this._engine.setTextureFromPostProcess(this._samplers[UU], pU, UU)
+       }, AU.c.prototype.setTextureFromPostProcessOutput = function(UU, pU) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[UU], pU, UU)
+       }, (0, KU.f)("BABYLON.PostProcess", CU))
+     }
+     var fU = aU(44317),
+       WU = aU(56211),
+       qU = aU(44619),
+       lU = aU(44601),
+       RU = aU(44631),
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L45-L46` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L761-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L761-L782) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L45-L46)

```diff
-             return kD
-           }(TD, 0, DD.getImageWidth(ED, aD) + 3 & -4, DD.getImageHeight(ED, aD) + 3 & -4)
+             } else if (!pU.isReady(!0)) {
+               aU = !1;
+               continue
+             }
+             let EU = pU._edgesRenderer,
+               cU = pU.hasThinInstances;
+             if (pU.isAnInstance) {
+               const UU = pU.sourceMesh;
+               UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (EU = UU._edgesRenderer, cU = !0)
+             } else pU.hasInstances && pU.edgesShareWithInstances && (cU = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && EU?.isEnabled && (EU.isReady(cU) || (aU = !1))
+           }
+           if (this.renderParticles && UU.particlesEnabled) {
+             const pU = this.particleSystemList || UU.particleSystems;
+             for (const UU of pU) UU.isReady() || (aU = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L48` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L784) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L48)

```diff
-         return TD
+         return this._engine.currentRenderPassId = pU, aU
```

#### 7. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L50-L85` → after: `L786-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L786-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L786-L820) · [Before (L50-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L50-L85)

```diff
-       onmessage = uD => {
-         if ("init" === uD.data.action) {
-           if (uD.data.url) try {
-             importScripts(uD.data.url)
-           } catch (yD) {
-             postMessage({
-               action: "error",
-               error: yD
-             })
-           }
-           sD || (sD = BASIS({
-             wasmBinary: uD.data.wasmBinary
-           })), null !== sD && sD.then((DD => {
-             BASIS = DD, DD.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (20 more removed lines; see GitHub link above)
+       _prepareRenderingManager() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = this._scene;
+         let EU, cU, XU = null;
+         const dU = this.renderList ? this.renderList : aU.frameGraph ? aU.meshes : aU.getActiveMeshes().data,
+           HU = this.renderList || aU.frameGraph ? dU.length : aU.getActiveMeshes().length;
+         if (this.getCustomRenderList && (XU = this.getCustomRenderList(UU, dU, HU)), XU) EU = XU.length, cU = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !pU && !this._engine.isWebGPU) return dU;
+           this._defaultRenderListPrepared = !0, XU = dU, EU = HU, cU = !this.renderList || this.forceLayerMaskCheck
+         }
+         const sU = aU.activeCamera,
+           hU = this.cameraForLOD ?? sU,
+           DU = aU.getBoundingBoxRenderer?.();
+         if (aU._activeMeshesFrozen && this._isFrozen) {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L87-L91` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L822-L824) · [Before (L87-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L87-L91)

```diff
-                 cD.push(ED)
-               }
-               return {
-                 hasAlpha: ED,
-                 images: cD
+               } else if (!EU.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 9. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L93-L114` → after: `L826-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L826-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L826-L838) · [Before (L93-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L93-L114)

```diff
-             }(SD);
-           let FD = uD.data.ignoreSupportedFormats ? null : function(sD, ID) {
-               let uD = null;
-               sD.supportedCompressionFormats && (uD = sD.supportedCompressionFormats.astc ? vD : sD.supportedCompressionFormats.bc7 ? mD : sD.supportedCompressionFormats.s3tc ? ID.hasAlpha ? cD : aD : sD.supportedCompressionFormats.pvrtc ? ID.hasAlpha ? TD : kD : sD.supportedComp … [truncated]
-               return uD
-             }(uD.data.config, CD),
-             jD = !1;
-           null === FD && (jD = !0, FD = CD.hasAlpha ? cD : aD);
-           let VD = !0;
-           SD.startTranscoding() || (VD = !1);
-           const eD = [];
-           for (let DD = 0; DD < CD.images.length && VD; DD++) {
-             const ED = CD.images[DD];
-             if (void 0 === sD.loadSingleImage || sD.loadSingleImage === DD) {
-               let aD = ED.levels.length;
-               !1 === sD.loadMipmapLevels && (aD = 1);
- ... (6 more removed lines; see GitHub link above)
+               let XU, dU;
+               if (hU) {
+                 const UU = EU._internalAbstractMeshDataInfo._currentLOD.get(hU);
+                 UU && UU[1] === pU ? XU = UU[0] : (XU = aU.customLODSelector ? aU.customLODSelector(EU, hU) : EU.getLOD(hU), UU ? (UU[0] = XU, UU[1] = pU) : EU._internalAbstractMeshDataInfo._currentLOD.set(hU, [XU, pU]))
+               } else XU = EU;
+               if (!XU) continue;
+               if (XU !== EU && 0 !== XU.billboardMode && XU.computeWorldMatrix(), XU._preActivateForIntermediateRendering(UU), dU = !(!cU || !sU) && 0 === (EU.layerMask & sU.layerMask), EU.isEnabled() && EU.isVisible && EU.TpU && !dU) {
+                 if (this._activeMeshes.push(EU), XU._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, XU !== EU && XU._activate(UU, !0), this.enableBoundingBoxRendering && DU && DU._preActiveMesh(EU), EU._activate(UU, !0) && EU.TpU.length) {
+                   EU.isAnInstance ? EU._internalAbstractMeshDataInfo._actAsRegularMesh && (XU = EU) : XU._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, XU._internalAbstractMeshDataInfo._isActiveIntermediate = !0, aU._prepareSkeleton(XU);
+                   for (let UU = 0; UU < XU.TpU.length; UU++) {
+                     const pU = XU.TpU[UU];
+                     this.enableBoundingBoxRendering && DU && DU._evaluateSubMesh(EU, pU), this._renderingManager.dispatch(pU, XU)
+                   }
```

#### 10. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L116` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L840) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L116)

```diff
-                 aD.transcodedPixels = mD, eD.push(aD.transcodedPixels.buffer)
+                 EU._postActivate()
```

#### 11. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L133-L180` → after: `L862-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L862-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L862-L1240) · [Before (L133-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L133-L180)

```diff
-     }! function(DD) {
-       DD[DD.cTFETC1 = 0] = "cTFETC1", DD[DD.cTFETC2 = 1] = "cTFETC2", DD[DD.cTFBC1 = 2] = "cTFBC1", DD[DD.cTFBC3 = 3] = "cTFBC3", DD[DD.cTFBC4 = 4] = "cTFBC4", DD[DD.cTFBC5 = 5] = "cTFBC5", DD[DD.cTFBC7 = 6] = "cTFBC7", DD[DD.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", DD[DD.cTFPVR … [truncated]
-     }(cD || (cD = {}));
-     const sD = {
-       JSModuleURL: `${mD.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${mD.e._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let ID = null,
-       uD = null,
-       yD = 0;
-     const SD = async () => (ID || (ID = new Promise(((DD, ED) => {
-       uD ? DD(uD) : mD.e.LoadFileAsync(mD.e.GetBabylonScriptURL(sD.WasmModuleURL)).then((aD => {
-         if ("function" !== typeof URL) return ED("Basis transcoder requires an environment with a URL constructor");
-         const cD = URL.createObjectURL(new Blob([`(${nD})()`], {
-           type: "application/javascript"
-         }));
- ... (32 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(UU, pU, aU, EU)
+       }
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(UU, pU, aU, EU), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const UU = new ZU(this.name, this._scene, this.options);
+ ... (363 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L183-L191` → after: `L1507-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1507-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1507-L1579) · [Before (L183-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L183-L191)

```diff
-     }, FD = (DD, ED) => {
-       let aD = ED._gl?.TEXTURE_2D;
-       DD.isCube && (aD = ED._gl?.TEXTURE_CUBE_MAP), ED._bindTextureDirectly(aD, DD, !0)
-     }, jD = (DD, ED) => {
-       const aD = DD.bV();
-       for (let mD = 0; mD < ED.fileInfo.images.length; mD++) {
-         const nD = ED.fileInfo.images[mD].levels[0];
-         if (DD._invertVScale = DD.invertY, -1 === ED.format || ED.format === cD.cTFRGB565)
-           if (DD.type = 10, DD.format = 4, !aD._features.basisNeedsPOT || Math.log2(nD.width) % 1 === 0 && Math.log2(nD.height) % 1 === 0) DD._invertVScale = !DD.invertY, DD.width = nD.width + 3 & -4, DD.height = nD.height + 3 & -4, DD.samplingMode = 2, FD(DD, aD), aD._uploadData … [truncated]
+     }
+     async function yU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GU;
+       const EU = UU.KV();
+       UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, EU.updateTextureSamplingMode(3, UU), await oU(UU, pU, !0, aU), UU.isReady = !0
+     }
+     async function kU(UU, pU, aU) {
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU,
+         cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const XU = UU.KV(),
+         dU = new HU.e(XU, 5),
+         hU = new sU.b(XU, dU);
+       UU._irradianceTexture = hU, hU._dominantDirection = cU, dU.isCube = !0, dU.format = 5, dU.type = 0, dU.generateMipMaps = !0, dU._cachedAnisotropicFilteringLevel = null, dU.generateMipMaps = !0, dU.width = aU, dU.height = aU, XU.updateTextureSamplingMode(3, dU), await oU(dU, … [truncated]
+     }
+     async function oU(UU, pU, cU) {
+       let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU;
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L193-L195` → after: `L1581-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1581-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1581-L1589) · [Before (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L193-L195)

```diff
-             const ED = new vD.d(aD, 2);
-             DD._invertVScale = DD.invertY, ED.type = 10, ED.format = 4, ED.width = nD.width + 3 & -4, ED.height = nD.height + 3 & -4, FD(ED, aD), aD._uploadDataToTextureDirectly(ED, new Uint16Array(nD.transcodedPixels.buffer), mD, 0, 4, !0), aD._rescaleTexture(ED, DD, aD.scenes[0 … [truncated]
-               aD._releaseTexture(ED), FD(DD, aD)
+             const pU = new Image;
+             pU.src = sU, hU = new Promise(((cU, XU) => {
+               pU.onload = () => {
+                 JU(pU, DU, vU, nU, sU, EU, aU, AU, KU, MU, UU).then((() => cU())).catch((UU => {
+                   XU(UU)
+                 }))
+               }, pU.onerror = UU => {
+                 XU(UU)
+               }
```

#### 14. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L198-L206` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1592) · [Before (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L198-L206)

```diff
-         else {
-           DD.width = nD.width, DD.height = nD.height, DD.generateMipMaps = ED.fileInfo.images[mD].levels.length > 1;
-           const cD = VD.GetInternalFormatFromBasisFormat(ED.format, aD);
-           DD.format = cD, FD(DD, aD);
-           const vD = ED.fileInfo.images[mD].levels;
-           for (let ED = 0; ED < vD.length; ED++) {
-             const kD = vD[ED];
-             aD._uploadCompressedDataToTextureDirectly(DD, cD, kD.width, kD.height, kD.transcodedPixels, mD, ED)
-           }!aD._features.basisNeedsPOT || Math.log2(DD.width) % 1 === 0 && Math.log2(DD.height) % 1 === 0 || (kD.b.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           rU.push(hU)
```

#### 15. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L208-L212` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1594) · [Before (L208-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L208-L212)

```diff
-       }
-     }, VD = {
-       JSModuleURL: sD.JSModuleURL,
-       WasmModuleURL: sD.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (DD, ED) => {
+       if (await Promise.all(rU), pU.length < hU) {
```

#### 16. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L214-L219` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1596-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1596-L1600) · [Before (L214-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L214-L219)

```diff
-         switch (DD) {
-           case cD.cTFETC1:
-             aD = 36196;
-             break;
-           case cD.cTFBC1:
-             aD = 33776;
+         const EU = Math.pow(2, hU - 1 - pU.length),
+           cU = EU * EU * 4;
+         switch (UU.type) {
+           case 0:
+             aU = new Uint8Array(cU);
```

#### 17. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L221-L222` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1602-L1603) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L221-L222)

```diff
-           case cD.cTFBC4:
-             aD = 33779;
+           case 2:
+             aU = new Uint16Array(cU);
```

#### 18. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L224-L231` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1605-L1606) · [Before (L224-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L224-L231)

```diff
-           case cD.cTFASTC_4x4:
-             aD = 37808;
-             break;
-           case cD.cTFETC2:
-             aD = 37496;
-             break;
-           case cD.cTFBC7:
-             aD = 36492
+           case 1:
+             aU = new Float32Array(cU)
```

#### 19. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L233-L238` → after: `L1608-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1608-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1608-L1625) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L233-L238)

```diff
-         if (void 0 === aD) throw "The chosen Basis transcoder format is not currently supported";
-         return aD
-       },
-       TranscodeAsync: CD,
-       LoadTextureFromTranscodeResult: jD
-     };
+         for (let XU = pU.length; XU < hU; XU++)
+           for (let pU = 0; pU < 6; pU++) DU._uploadArrayBufferViewToTexture(MU?.texture || UU, aU, pU, XU)
+       }
+       if (MU) {
+         const pU = UU._irradianceTexture;
+         UU._irradianceTexture = null, DU._releaseTexture(UU), MU._swapAndDie(UU), UU._irradianceTexture = pU
+       }
+       nU && nU.dispose(), AU && (UU._lodTextureHigh && UU._lodTextureHigh._texture && (UU._lodTextureHigh._texture.isReady = !0), UU._lodTextureMid && UU._lodTextureMid._texture && (UU._lodTextureMid._texture.isReady = !0), UU._lodTextureLow && UU._lodTextureLow._texture && (UU._ … [truncated]
+     }
+ 
+     function gU(UU, pU) {
+       const aU = (pU = jU(pU)).irradiance;
+       if (!aU) return;
+       const EU = new dU.g;
+       cU.t.FromArrayToRef(aU.x, 0, EU.x), cU.t.FromArrayToRef(aU.y, 0, EU.y), cU.t.FromArrayToRef(aU.z, 0, EU.z), cU.t.FromArrayToRef(aU.xx, 0, EU.xx), cU.t.FromArrayToRef(aU.yy, 0, EU.yy), cU.t.FromArrayToRef(aU.zz, 0, EU.zz), cU.t.FromArrayToRef(aU.yz, 0, EU.yz), cU.t.FromArray … [truncated]
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L245-L253` → after: `L1632-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1632-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1632-L1898) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L245-L253)

```diff
-         const TD = ED.bV().getCaps(),
-           vD = {
-             supportedCompressionFormats: {
-               etc1: !!TD.etc1,
-               s3tc: !!TD.s3tc,
-               pvrtc: !!TD.pvrtc,
-               etc2: !!TD.etc2,
-               astc: !!TD.astc,
-               bc7: !!TD.bptc
+         const XU = iU(UU);
+         if (XU) {
+           pU.width = XU.width, pU.height = XU.width;
+           try {
+             wU || (wU = !0, sU.b.prototype._sphericalPolynomialTargetSize = 0, sU.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(sU.b.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = mU.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+                 return null
+               },
+ ... (251 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L255-L260` → after: `L1900-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1900-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1900-L1913) · [Before (L255-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L255-L260)

```diff
-           };
-         CD(DD, vD).then((DD => {
-           const aD = DD.fileInfo.images[0].levels.length > 1 && ED.generateMipMaps;
-           jD(ED, DD), ED.bV()._setCubeMapTextureParams(ED, aD), ED.isReady = !0, ED.onLoadedObservable.notifyObservers(ED), ED.onLoadedObservable.clear(), cD && cD()
-         })).catch((DD => {
-           mD.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), ED.isReady = !0, kD && kD(DD)
+             const AU = {
+               size: vU,
+               right: XU,
+               left: cU,
+               up: dU,
+               down: sU,
+               front: hU,
+               back: DU,
+               format: 5,
+               type: cU instanceof Float32Array ? 1 : 0,
+               gammaSpace: MU
+             };
+             UU(this.ConvertCubeMapToSphericalPolynomial(AU))
+           }))
```

#### 22. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L263-L264` → after: `L1916-L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1916-L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1916-L1952) · [Before (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L263-L264)

```diff
-       loadData(DD, ED, aD) {
-         const cD = ED.bV().getCaps(),
+       static _AreaElement(UU, pU) {
+         return Math.atan2(UU * pU, Math.sqrt(UU * UU + pU * pU + 1))
+       }
+       static _DownsampleFace(UU, pU, aU, EU) {
+         const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
+           XU = aU * aU * EU,
+           dU = new Float32Array(XU),
+           HU = pU / aU,
+           sU = 1 / (HU * HU);
+         for (let DU = 0; DU < aU; DU++) {
+           const UU = Math.floor(DU * HU),
+             XU = Math.floor((DU + 1) * HU);
+           for (let hU = 0; hU < aU; hU++) {
+             const vU = Math.floor(hU * HU),
+               AU = Math.floor((hU + 1) * HU),
+               nU = (DU * aU + hU) * EU;
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L266-L272` → after: `L1954-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1954-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1954-L1989) · [Before (L266-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L266-L272)

```diff
-             supportedCompressionFormats: {
-               etc1: !!cD.etc1,
-               s3tc: !!cD.s3tc,
-               pvrtc: !!cD.pvrtc,
-               etc2: !!cD.etc2,
-               astc: !!cD.astc,
-               bc7: !!cD.bptc
+             ...UU,
+             ...cU,
+             size: aU
+           }
+         }
+         const EU = new XU.c;
+         let sU = 0;
+         const hU = 2 / UU.size,
+           DU = hU,
+           vU = .5 * hU,
+           AU = vU - 1;
+         for (let XU = 0; XU < 6; XU++) {
+           const pU = this._FileFaces[XU],
+             aU = UU[pU.name];
+           let nU = AU;
+           const MU = 5 === UU.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L274-L279` → after: `L1991-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L1991-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L1991-L2072) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L274-L279)

```diff
-           };
-         CD(DD, kD).then((DD => {
-           const cD = DD.fileInfo.images[0].levels[0],
-             mD = DD.fileInfo.images[0].levels.length > 1 && ED.generateMipMaps;
-           aD(cD.width, cD.height, mD, -1 !== DD.format, (() => {
-             jD(ED, DD)
+             nU += DU
+           }
+         }
+         const nU = 6 * (4 * Math.PI) / 6 / sU;
+         return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
+       }
+     }
+     hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), ne … [truncated]
+   },
+   56227: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       Dispose: () => rU,
+       DumpData: () => CU,
+       DumpDataAsync: () => bU,
+       DumpFramebuffer: () => VU,
+       DumpTools: () => TU,
+ ... (66 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L281-L283` → after: `L2074-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L2074-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/379.js#L2074-L2116) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/379.js#L281-L283)

```diff
-         })).catch((DD => {
-           mD.e.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), mD.e.Warn(`Failed to transcode Basis file: ${DD}`), aD(0, 0, !1, !1, (() => {}), !0)
-         }))
+         }
+       }, (() => {
+         const cU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pU = [DU.g], (0, EU.h)(UU, null, pU, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: UU => "EncodeImageAsync" in UU,
+             get: UU => UU.EncodeImageAsync
+           },
+           metadata: cU
+         }, null, aU), cU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L4-L6)

```diff
-   55942: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => bD
+   56193: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       _IESTextureLoader: () => sU
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L8) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L8-L18)

```diff
-     var cD = aD(44281),
-       mD = aD(44284),
-       kD = aD(44077),
-       TD = aD(44245),
-       vD = aD(44275),
-       nD = aD(44271),
-       sD = aD(44141),
-       ID = aD(44153),
-       uD = aD(44361),
-       yD = aD(44448),
-       SD = aD(44330);
+     var EU = aU(44477);
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L20-L31` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L10-L17) · [Before (L20-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L20-L31)

```diff
-     function CD(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const cD = ED.width,
-         mD = ED.height;
-       if (DD instanceof Float32Array) {
-         let ED = DD.byteLength / DD.BYTES_PER_ELEMENT;
-         const aD = new Uint8Array(ED);
-         for (; --ED >= 0;) {
-           let cD = DD[ED];
-           cD < 0 ? cD = 0 : cD > 1 && (cD = 1), aD[ED] = 255 * cD
-         }
-         DD = aD
+     function cU(UU) {
+       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
+     }
+ 
+     function XU(UU, pU, aU) {
+       for (; aU.length !== pU;) {
+         const pU = cU(UU.lines[UU.index++]);
+         aU.push(...pU)
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L33-L44` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L19-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L19-L44) · [Before (L33-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L33-L44)

```diff
-       const kD = document.createElement("canvas");
-       kD.width = cD, kD.height = mD;
-       const TD = kD.getContext("2d");
-       if (!TD) return null;
-       const vD = TD.createImageData(cD, mD);
-       if (vD.data.set(DD), TD.putImageData(vD, 0, 0), aD) {
-         const DD = document.createElement("canvas");
-         DD.width = cD, DD.height = mD;
-         const ED = DD.getContext("2d");
-         return ED ? (ED.translate(0, mD), ED.scale(1, -1), ED.drawImage(kD, 0, 0), DD.toDataURL("image/png")) : null
-       }
-       return kD.toDataURL("image/png")
+     }
+ 
+     function dU(UU, pU, aU) {
+       let cU = 0,
+         XU = 0,
+         dU = 0,
+         HU = 0,
+         sU = 0,
+         hU = 0;
+       for (let EU = 0; EU < UU.numberOfHorizontalAngles - 1; EU++)
+         if (aU < UU.horizontalAngles[EU + 1] || EU === UU.numberOfHorizontalAngles - 2) {
+           XU = EU, dU = UU.horizontalAngles[EU], HU = UU.horizontalAngles[EU + 1];
+           break
+         } for (let EU = 0; EU < UU.numberOfVerticalAngles - 1; EU++)
+         if (pU < UU.verticalAngles[EU + 1] || EU === UU.numberOfVerticalAngles - 2) {
+           cU = EU, sU = UU.verticalAngles[EU], hU = UU.verticalAngles[EU + 1];
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L48-L53` → after: `L48-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L48-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L48-L87) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L48-L53)

```diff
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const cD = DD.getInternalTexture();
-       if (!cD) return null;
-       const mD = DD._readPixelsSync(ED, aD);
-       return mD ? CD(mD, DD.getSize(), cD.invertY) : null
+       const pU = {
+           lines: new TextDecoder("utf-8").decode(UU).split("\n"),
+           index: 0
+         },
+         aU = {
+           version: pU.lines[0],
+           candelaValues: [],
+           horizontalAngles: [],
+           verticalAngles: [],
+           numberOfHorizontalAngles: 0,
+           numberOfVerticalAngles: 0
+         };
+       for (pU.index = 1; pU.lines.length > 0 && !pU.lines[pU.index].includes("TILT=");) pU.index++;
+       pU.lines[pU.index].includes("INCLUDE"), pU.index++;
+       const EU = cU(pU.lines[pU.index++]);
+       aU.numberOfLights = EU[0], aU.lumensPerLamp = EU[1], aU.numberOfVerticalAngles = EU[3], aU.numberOfHorizontalAngles = EU[4], aU.photometricType = EU[5], aU.unitsType = EU[6], aU.width = EU[7], aU.length = EU[8], aU.height = EU[9], pU.index++;
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L55-L61` → after: `L89-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L89-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/380.js#L89-L102) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/380.js#L55-L61)

```diff
-     async function jD(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const cD = DD.getInternalTexture();
-       if (!cD) return null;
-       const mD = await DD.readPixels(ED, aD);
-       return mD ? CD(mD, DD.getSize(), cD.invertY) : null
+     class sU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(UU, pU, aU) {
+         const EU = HU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength));
+         aU(EU.width, EU.height, !!pU.useMipMaps, !1, (() => {
+           const UU = pU.KV();
+           pU.type = 1, pU.format = 6, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, EU.data)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   55966: (DD, ED, aD) => {
+   56205: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       _HDRTextureLoader: () => ID
+       _BasisTextureLoader: () => rU
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L17` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L8-L47) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L8-L17)

```diff
-     var cD = aD(44245);
-     class mD {
-       static ConvertPanoramaToCubemap(DD, ED, aD, cD) {
-         let mD, kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           TD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (DD.length != ED * aD * 3) {
-           if (DD.length != ED * aD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           mD = 4
-         } else mD = 3;
+     var EU, cU = aU(44573),
+       XU = aU(44317),
+       dU = aU(56211),
+       HU = aU(44292);
+ 
+     function sU() {
+       const UU = 0,
+         pU = 1,
+         aU = 2,
+         EU = 3,
+         cU = 6,
+         XU = 8,
+         dU = 9,
+         HU = 10,
+         sU = 14;
+       let hU = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L19-L40` → after: `L49-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L49-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L49-L68) · [Before (L19-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L19-L40)

```diff
-           front: this.CreateCubemapTexture(cD, this.FACE_FRONT, DD, ED, aD, kD, TD, mD),
-           back: this.CreateCubemapTexture(cD, this.FACE_BACK, DD, ED, aD, kD, TD, mD),
-           left: this.CreateCubemapTexture(cD, this.FACE_LEFT, DD, ED, aD, kD, TD, mD),
-           right: this.CreateCubemapTexture(cD, this.FACE_RIGHT, DD, ED, aD, kD, TD, mD),
-           up: this.CreateCubemapTexture(cD, this.FACE_UP, DD, ED, aD, kD, TD, mD),
-           down: this.CreateCubemapTexture(cD, this.FACE_DOWN, DD, ED, aD, kD, TD, mD),
-           size: cD,
-           type: 1,
-           format: 4,
-           gammaSpace: !1
-         }
-       }
-       static CreateCubemapTexture(DD, ED, aD, cD, mD, kD, TD, vD) {
-         const nD = new ArrayBuffer(DD * DD * 4 * 3),
-           sD = new Float32Array(nD),
-           ID = kD ? Math.max(1, Math.round(cD / 4 / DD)) : 1,
- ... (6 more removed lines; see GitHub link above)
+           hasAlpha: pU,
+           images: EU
+         }
+       }
+ 
+       function AU(UU, pU, aU, EU, cU) {
+         const XU = UU.getImageTranscodedSizeInBytes(pU, aU, EU);
+         let dU = new Uint8Array(XU);
+         if (!UU.transcodeImage(dU, pU, aU, EU, 1, 0)) return null;
+         if (cU) {
+           dU = nU(dU, 0, UU.getImageWidth(pU, aU) + 3 & -4, UU.getImageHeight(pU, aU) + 3 & -4)
+         }
+         return dU
+       }
+ 
+       function nU(UU, pU, aU, EU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L43-L45` → after: `L71-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L71-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L71-L113) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L43-L45)

```diff
-             let kD = ED[0],
-               nD = ED[2];
-             for (let ED = 0; ED < DD; ED++)
+             const HU = pU + 8 * (sU * dU + EU);
+             cU[0] = UU[HU] | UU[HU + 1] << 8, cU[1] = UU[HU + 2] | UU[HU + 3] << 8, cU[2] = (2 * (31 & cU[0]) + 1 * (31 & cU[1])) / 3 | (2 * (2016 & cU[0]) + 1 * (2016 & cU[1])) / 3 & 2016 | (2 * (63488 & cU[0]) + 1 * (63488 & cU[1])) / 3 & 63488, cU[3] = (2 * (31 & cU[1]) + 1 *  … [truncated]
+             for (let pU = 0; pU < 4; pU++) {
+               const dU = UU[HU + 4 + pU];
+               let hU = (4 * sU + pU) * aU + 4 * EU;
+               XU[hU++] = cU[3 & dU], XU[hU++] = cU[dU >> 2 & 3], XU[hU++] = cU[dU >> 4 & 3], XU[hU] = cU[dU >> 6 & 3]
+             }
+           }
+         return XU
+       }
+       onmessage = UU => {
+         if ("init" === UU.data.action) {
+           if (UU.data.url) try {
+             importScripts(UU.data.url)
+           } catch (pU) {
+             postMessage({
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L47-L50` → after: `L115-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L115-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L115-L121) · [Before (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L47-L50)

```diff
-                 const ID = nD.subtract(kD).scale(jD).add(kD);
-                 ID.normalize();
-                 const uD = this.CalcProjectionSpherical(ID, aD, cD, mD, vD, TD);
-                 sD[VD * DD * 3 + 3 * ED + 0] += uD.r * yD, sD[VD * DD * 3 + 3 * ED + 1] += uD.g * yD, sD[VD * DD * 3 + 3 * ED + 2] += uD.b * yD, kD = kD.add(SD), nD = nD.add(CD)
+                 const EU = aU.levels[pU],
+                   cU = AU(XU, UU, pU, HU, sU);
+                 if (!cU) {
+                   hU = !1;
+                   break
+                 }
+                 EU.transcodedPixels = cU, nU.push(EU.transcodedPixels.buffer)
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L52-L53` → after: `L123-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L123-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L123-L239) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L52-L53)

```diff
-             jD += FD * uD
-           }
+             }
+           }
+           XU.close(), XU.delete(), sU && (HU = -1), hU ? postMessage({
+             action: "transcode",
+             success: hU,
+             id: UU.data.id,
+             fileInfo: dU,
+             format: HU
+           }, nU) : postMessage({
+             action: "transcode",
+             success: hU,
+             id: UU.data.id
+           })
+         }
+       }
+     }
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L55-L152` → after: `L241-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L241-L244) · [Before (L55-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(DD, ED, aD, cD, mD, kD) {
-         let TD = Math.atan2(DD.z, DD.x);
-         const vD = Math.acos(DD.y);
-         for (; TD < -Math.PI;) TD += 2 * Math.PI;
-         for (; TD > Math.PI;) TD -= 2 * Math.PI;
-         let nD = TD / Math.PI;
-         const sD = vD / Math.PI;
-         nD = .5 * nD + .5;
-         let ID = Math.round(nD * aD);
-         ID < 0 ? ID = 0 : ID >= aD && (ID = aD - 1);
-         let uD = Math.round(sD * cD);
-         uD < 0 ? uD = 0 : uD >= cD && (uD = cD - 1);
-         const yD = kD ? cD - uD - 1 : uD;
-         return {
-           r: ED[yD * aD * mD + ID * mD + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: KU,
+       LoadTextureFromTranscodeResult: bU
+     };
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L157-L158` → after: `L249-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L249-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L249-L267) · [Before (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(UU, pU, aU, EU, XU) {
+         if (Array.isArray(UU)) return;
+         const dU = pU.KV().getCaps(),
+           HU = {
+             supportedCompressionFormats: {
+               etc1: !!dU.etc1,
+               s3tc: !!dU.s3tc,
+               pvrtc: !!dU.pvrtc,
+               etc2: !!dU.etc2,
+               astc: !!dU.astc,
+               bc7: !!dU.bptc
+             }
+           };
+         KU(UU, HU).then((UU => {
+           const aU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
+           bU(pU, UU), pU.KV()._setCubeMapTextureParams(pU, aU), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), EU && EU()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L161-L169` → after: `L270-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L270-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/381.js#L270-L288) · [Before (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/381.js#L161-L169)

```diff
-         const cD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
-           mD = vD(cD),
-           kD = nD(cD, mD),
-           TD = mD.width * mD.height,
-           sD = new Float32Array(4 * TD);
-         for (let vD = 0; vD < TD; vD += 1) sD[4 * vD] = kD[3 * vD], sD[4 * vD + 1] = kD[3 * vD + 1], sD[4 * vD + 2] = kD[3 * vD + 2], sD[4 * vD + 3] = 1;
-         aD(mD.width, mD.height, ED.generateMipMaps, !1, (() => {
-           const DD = ED.bV();
-           ED.type = 1, ED.format = 5, ED._gammaSpace = !1, DD._uploadDataToTextureDirectly(ED, sD)
+         const EU = pU.KV().getCaps(),
+           XU = {
+             supportedCompressionFormats: {
+               etc1: !!EU.etc1,
+               s3tc: !!EU.s3tc,
+               pvrtc: !!EU.pvrtc,
+               etc2: !!EU.etc2,
+               astc: !!EU.astc,
+               bc7: !!EU.bptc
+             }
+           };
+         KU(UU, XU).then((UU => {
+           const EU = UU.fileInfo.images[0].levels[0],
+             cU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
+           aU(EU.width, EU.height, cU, -1 !== UU.format, (() => {
+             bU(pU, UU)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L4-L6)

```diff
-   55973: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       _KTXTextureLoader: () => FD
+   56211: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => rU
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L111` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L8-L18) · [Before (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L8-L111)

```diff
-     var cD = aD(44106);
-     class mD {
-       constructor(DD, ED) {
-         if (this.data = DD, this.isInvalid = !1, !mD.IsValid(DD)) return this.isInvalid = !0, void cD.b.Error("texture missing KTX identifier");
-         const aD = Uint32Array.BYTES_PER_ELEMENT,
-           kD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * aD),
-           TD = 67305985 === kD.getUint32(0, !0);
-         return this.glType = kD.getUint32(1 * aD, TD), this.glTypeSize = kD.getUint32(2 * aD, TD), this.glFormat = kD.getUint32(3 * aD, TD), this.glInternalFormat = kD.getUint32(4 * aD, TD), this.glBaseInternalFormat = kD.getUint32(5 * aD, TD), this.pixelWidth = kD.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(DD, ED) {
-         switch (this.loadType) {
-           case mD.COMPRESSED_2D:
-             this._upload2DCompressedLevels(DD, ED);
-           case mD.TEX_2D:
-           case mD.COMPRESSED_3D:
-           case mD.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var EU = aU(44491),
+       cU = aU(44496),
+       XU = aU(44295),
+       dU = aU(44459),
+       HU = aU(44488),
+       sU = aU(44486),
+       hU = aU(44350),
+       DU = aU(44362),
+       vU = aU(44581),
+       AU = aU(44660),
+       nU = aU(44544);
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L114-L115` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L21-L44) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L114-L115)

```diff
-       const aD = ED?.jsDecoderModule || KTX2DECODER;
-       DD && (DD.wasmBaseUrl && (aD.Transcoder.WasmBaseUrl = DD.wasmBaseUrl), DD.wasmUASTCToASTC && (aD.LiteTranscoder_UASTC_ASTC.WasmModuleURL = DD.wasmUASTCToASTC), DD.wasmUASTCToBC7 && (aD.LiteTranscoder_UASTC_BC7.WasmModuleURL = DD.wasmUASTCToBC7), DD.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const EU = pU.width,
+         cU = pU.height;
+       if (UU instanceof Float32Array) {
+         let pU = UU.byteLength / UU.BYTES_PER_ELEMENT;
+         const aU = new Uint8Array(pU);
+         for (; --pU >= 0;) {
+           let EU = UU[pU];
+           EU < 0 ? EU = 0 : EU > 1 && (EU = 1), aU[pU] = 255 * EU
+         }
+         UU = aU
+       }
+       const XU = document.createElement("canvas");
+       XU.width = EU, XU.height = cU;
+       const dU = XU.getContext("2d");
+       if (!dU) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L119-L130` → after: `L48-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L48-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L48-L158) · [Before (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L119-L130)

```diff
-       let ED;
-       "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = aD => {
-         if (aD.data) switch (aD.data.action) {
-           case "init": {
-             const cD = aD.data.urls;
-             cD && (cD.jsDecoderModule && "undefined" === typeof DD && (importScripts(cD.jsDecoderModule), DD = KTX2DECODER), uD(cD)), aD.data.wasmBinaries && uD(void 0, {
-               ...aD.data.wasmBinaries,
-               jsDecoderModule: DD
-             }), ED = new DD.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const EU = UU.getInternalTexture();
+       if (!EU) return null;
+       const cU = UU._readPixelsSync(pU, aU);
+       return cU ? MU(cU, UU.getSize(), EU.invertY) : null
+     }
+     async function VU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const EU = UU.getInternalTexture();
+       if (!EU) return null;
+       const cU = await UU.readPixels(pU, aU);
+       return cU ? MU(cU, UU.getSize(), EU.invertY) : null
+     }
+     var bU = aU(44797),
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L155-L214` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L161-L169) · [Before (L155-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L155-L214)

```diff
-       }
-     }! function(DD) {
-       DD[DD.ETC1S = 0] = "ETC1S", DD[DD.UASTC4x4 = 1] = "UASTC4x4", DD[DD.RGBA32 = 2] = "RGBA32"
-     }(vD || (vD = {})),
-     function(DD) {
-       DD[DD.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", DD[DD.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", DD[DD.BC7_RGBA = 1] = "BC7_RGBA", DD[DD.BC3_RGBA = 2] = "BC3_RGBA", DD[DD.BC1_RGB = 3] = "BC1_RGB", DD[DD.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", DD[DD.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(nD || (nD = {})),
-     function(DD) {
-       DD[DD.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", DD[DD.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", DD[DD.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", DD[DD.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(sD || (sD = {}));
-     class SD {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(DD) {
-         if (SD._WorkerPoolPromise || SD._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         updateURL(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             aU = arguments.length > 2 ? arguments[2] : void 0,
+             EU = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.CpU().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = pU, this._forcedExtension = EU, this.delayLoadState = 4;
+           const cU = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             cU ? cU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), aU && aU()
+           }, this.delayLoad()
```

#### 6. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L216-L229` → after: `L171-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L171-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L171-L227) · [Before (L216-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L216-L229)

```diff
-       }
-       async _uploadAsync(DD, ED, aD) {
-         const cD = await this._decodeAsync(DD, aD);
-         this._createTexture(cD, ED, aD)
-       }
-       async _decodeAsync(DD, ED) {
-         const aD = this._engine.getCaps(),
-           cD = {
-             astc: !!aD.astc,
-             bptc: !!aD.bptc,
-             s3tc: !!aD.s3tc,
-             pvrtc: !!aD.pvrtc,
-             etc2: !!aD.etc2,
-             etc1: !!aD.etc1
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const UU = this.CpU();
+           if (!UU) return;
+           let pU = this.url;
+           !pU && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (pU = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(pU, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
+         }
+         _prepareRowForTextureGeneration(UU, pU, aU, EU) {
+           UU *= this._cachedUScale, pU *= this._cachedVScale, UU -= this.uRotationCenter * this._cachedUScale, pU -= this.vRotationCenter * this._cachedVScale, aU -= this.wRotationCenter, dU.t.TransformCoordinatesFromFloatsToRef(UU, pU, aU, this._rowGenerationMatrix, EU), EU.x += … [truncated]
+         }
+         getTextureMatrix() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * UU === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * UU, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const pU = this.CpU();
+           if (!pU) return this._cachedTextureMatrix;
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L231-L255` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L229) · [Before (L231-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L231-L255)

```diff
-         if (SD._WorkerPoolPromise) {
-           const aD = await SD._WorkerPoolPromise;
-           return await new Promise(((mD, kD) => {
-             aD.push(((aD, TD) => {
-               const vD = DD => {
-                   aD.removeEventListener("error", vD), aD.removeEventListener("message", nD), kD(DD), TD()
-                 },
-                 nD = DD => {
-                   "decoded" === DD.data.action && (aD.removeEventListener("error", vD), aD.removeEventListener("message", nD), DD.data.success ? mD(DD.data.decodedData) : kD({
-                     message: DD.data.eu
-                   }), TD())
-                 };
-               aD.addEventListener("error", vD), aD.addEventListener("message", nD), aD.postMessage({
-                 action: "setDefaultDecoderOptions",
-                 options: SD.DefaultDecoderOptions._getKTX2DecoderOptions()
-               });
- ... (9 more removed lines; see GitHub link above)
+           return CU.c.Clone((() => new UU(this._texture ? this._texture.url : null, this.CpU(), pU)), this)
```

#### 8. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L257-L267` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L231-L242) · [Before (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L257-L267)

```diff
-         if (SD._DecoderModulePromise) {
-           const cD = await SD._DecoderModulePromise;
-           return SD.DefaultDecoderOptions.isDirty && (SD._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = SD.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((mD, kD) => {
-             cD.decode(DD, aD, ED).then((DD => {
-               mD(DD)
-             })).catch((DD => {
-               kD({
-                 message: DD
-               })
-             }))
-           }))
+         serialize() {
+           const pU = this.name;
+           UU.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const aU = super.serialize(UU._SerializeInternalTextureUniqueId);
+           if (!aU) return null;
+           if (UU.SerializeBuffers || UU.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) aU.base64String = this._buffer, aU.name = aU.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const UU = this.mimeType || "image/png";
+             aU.base64String = `data:${UU};base64,${(0,nU.i)(this._buffer)}`
+           } else(UU.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (aU.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? KU(this) : VU(this));
+           return aU.invertY = this._invertY, aU.samplingMode = this.samplingMode, aU._creationFlags = this._creationFlags, aU._useSRGBBuffer = this._useSRGBBuffer, UU._SerializeInternalTextureUniqueId && (aU.internalTextureUniqueId = this._texture?.uniqueId), aU.internalTextureLa … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L269-L286` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L244-L245) · [Before (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L269-L286)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(DD, ED, aD) {
-         if ((DD.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, ED), aD && (aD.transcodedFormat = DD.transcodedFormat, aD.isInGammaSpace = DD.isInGammaSpace, aD.hasAlpha = DD.hasAlpha, aD.transcoderName = DD.transcoderName);
-         let cD = !0;
-         switch (DD.transcodedFormat) {
-           case 32856:
-             ED.type = 0, ED.format = 5;
-             break;
-           case 33321:
-             ED.type = 0, ED.format = 6;
-             break;
-           case 33323:
-             ED.type = 0, ED.format = 7;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Texture"
```

#### 10. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L288-L292` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L247-L248) · [Before (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L288-L292)

```diff
-         if (ED._gammaSpace = DD.isInGammaSpace, ED.generateMipMaps = DD.mipmaps.length > 1, ED.width = DD.mipmaps[0].width, ED.height = DD.mipmaps[0].height, DD.errors) throw new Error("KTX2 container - could not transcode the data. " + DD.errors);
-         for (let mD = 0; mD < DD.mipmaps.length; ++mD) {
-           const aD = DD.mipmaps[mD];
-           if (!aD || !aD.data) throw new Error("KTX2 container - could not transcode one of the image");
-           cD ? (ED.width = aD.width, ED.height = aD.height, this._engine._uploadDataToTextureDirectly(ED, aD.data, 0, mD, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ED, DD.transcodedFormat, aD.width, aD.height, aD.data, 0, mD)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 11. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L294-L299` → after: `L250-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L250-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L250-L335) · [Before (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L294-L299)

```diff
-         ED._extension = ".ktx2", ED.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(DD) {
-         if (DD.byteLength >= 12) {
-           const ED = new Uint8Array(DD.buffer, DD.byteOffset, 12);
-           if (171 === ED[0] && 75 === ED[1] && 84 === ED[2] && 88 === ED[3] && 32 === ED[4] && 50 === ED[5] && 48 === ED[6] && 187 === ED[7] && 13 === ED[8] && 10 === ED[9] && 26 === ED[10] && 10 === ED[11]) return !0
+         static Parse(pU, aU, EU) {
+           if (pU.customType) {
+             const UU = vU.e.Instantiate(pU.customType).Parse(pU, aU, EU);
+             return pU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== pU.samplingMode && UU.updateSamplingMode(pU.samplingMode), UU
+           }
+           if (pU.isCube && !pU.isRenderTarget) return UU._CubeTextureParser(pU, aU, EU);
+           const cU = void 0 !== pU.internalTextureUniqueId;
+           if (!pU.name && !pU.isRenderTarget && !cU) return null;
+           let XU;
+           if (cU) {
+             const UU = aU.KV().getLoadedTexturesCache();
+             for (const aU of UU)
+               if (aU.uniqueId === pU.internalTextureUniqueId) {
+                 XU = aU;
+                 break
+               }
+ ... (70 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L301-L416` → after: `L337-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L337-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L337-L374) · [Before (L301-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function CD(DD) {
-       switch (DD) {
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
+         static CreateFromBase64String(pU, aU, EU, cU, XU) {
+           let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
+           return new UU("data:" + aU, EU, cU, XU, dU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, pU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(pU, aU, EU) {
+           let cU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             XU = arguments.length > 4 ? arguments[4] : void 0,
+             dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
+             sU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             hU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             DU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             vU = arguments.length > 10 ? arguments[10] : void 0,
+             AU = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== pU.substring(0, 5) && (pU = "data:" + pU), new UU(pU, EU, XU, dU, HU, sU, hU, aU, cU, DU, void 0, void 0, vU, AU)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L418-L452` → after: `L376-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L376-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/382.js#L376-L534) · [Before (L418-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/382.js#L418-L452)

```diff
-           }
-         }), this._ktx2DecoderOptions = DD, DD
-       }
-     };
-     class FD {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(DD, ED, aD, cD) {
-         if (Array.isArray(DD)) return;
-         ED._invertVScale = !ED.invertY;
-         const kD = ED.bV(),
-           TD = new mD(DD, 6),
-           vD = CD(TD.glInternalFormat);
-         null !== vD ? (ED.format = vD, ED._useSRGBBuffer = kD._getUseSRGBBuffer(!0, !ED.generateMipMaps), ED._gammaSpace = !0) : ED.format = TD.glInternalFormat;
-         const nD = TD.numberOfMipmapLevels > 1 && ED.generateMipMaps;
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: XU
+         }, zU, BU), (0, EU.h)(null, null, aU, {
+           kind: "field",
+           name: "uOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "uOffset" in UU,
+             get: UU => UU.uOffset,
+             set: (UU, pU) => {
+               UU.uOffset = pU
+             }
+           },
+           metadata: XU
+         }, uU, YU), (0, EU.h)(null, null, MU, {
+ ... (143 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L4)

```diff
-   55976: (DD, ED, aD) => {
+   56231: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L6)

```diff
-       _TGATextureLoader: () => vD
+       _HDRTextureLoader: () => AU
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L23` → after: `L8-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L8-L73) · [Before (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L8-L23)

```diff
-     var cD = aD(44106);
- 
-     function mD(DD) {
-       let ED = 0;
-       return {
-         id_length: DD[ED++],
-         colormap_type: DD[ED++],
-         image_type: DD[ED++],
-         colormap_index: DD[ED++] | DD[ED++] << 8,
-         colormap_length: DD[ED++] | DD[ED++] << 8,
-         colormap_size: DD[ED++],
-         origin: [DD[ED++] | DD[ED++] << 8, DD[ED++] | DD[ED++] << 8],
-         width: DD[ED++] | DD[ED++] << 8,
-         height: DD[ED++] | DD[ED++] << 8,
-         pixel_size: DD[ED++],
-         flags: DD[17]
+     var EU = aU(44459);
+     class cU {
+       static ConvertPanoramaToCubemap(UU, pU, aU, EU) {
+         let cU, XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (UU.length != pU * aU * 3) {
+           if (UU.length != pU * aU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           cU = 4
+         } else cU = 3;
+         return {
+           front: this.CreateCubemapTexture(EU, this.FACE_FRONT, UU, pU, aU, XU, dU, cU),
+           back: this.CreateCubemapTexture(EU, this.FACE_BACK, UU, pU, aU, XU, dU, cU),
+           left: this.CreateCubemapTexture(EU, this.FACE_LEFT, UU, pU, aU, XU, dU, cU),
+           right: this.CreateCubemapTexture(EU, this.FACE_RIGHT, UU, pU, aU, XU, dU, cU),
+           up: this.CreateCubemapTexture(EU, this.FACE_UP, UU, pU, aU, XU, dU, cU),
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L28-L33` → after: `L78-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L78-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L78-L94) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L28-L33)

```diff
-       if (ED.length < 19) return void cD.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let aD = 18;
-       const kD = mD(ED);
-       if (kD.id_length + aD > ED.length) return void cD.b.Error("Unable to load TGA file - Not enough data");
-       aD += kD.id_length;
-       let vD, nD = !1,
+       return pU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, pU - 1023) : pU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, pU + 1074) : UU * Math.pow(2, pU)
+     }
+ 
+     function dU(UU, pU, aU, EU, cU, dU) {
+       cU > 0 ? (cU = XU(1, cU - 136), UU[dU + 0] = pU * cU, UU[dU + 1] = aU * cU, UU[dU + 2] = EU * cU) : (UU[dU + 0] = 0, UU[dU + 1] = 0, UU[dU + 2] = 0)
+     }
+ 
+     function HU(UU, pU) {
+       let aU, EU = "";
+       for (let cU = pU; cU < UU.length - pU && (aU = String.fromCharCode(UU[cU]), "\n" != aU); cU++) EU += aU;
+       return EU
+     }
+ 
+     function sU(UU) {
+       let pU = HU(UU, 0);
+       if ("#" != pU[0] || "?" != pU[1]) throw "Bad HDR Format.";
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L35-L49` → after: `L96-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L96-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L96-L110) · [Before (L35-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L35-L49)

```diff
-         ID = !1;
-       switch (kD.image_type) {
-         case 9:
-           nD = !0;
-         case 1:
-           sD = !0;
-           break;
-         case 10:
-           nD = !0;
-         case 2:
-           break;
-         case 11:
-           nD = !0;
-         case 3:
-           ID = !0
+         cU = 0;
+       do {
+         cU += pU.length + 1, pU = HU(UU, cU), "FORMAT=32-bit_rle_rgbe" == pU ? EU = !0 : 0 == pU.length && (aU = !0)
+       } while (!aU);
+       if (!EU) throw "HDR Bad header format, unsupported FORMAT";
+       cU += pU.length + 1, pU = HU(UU, cU);
+       const XU = /^-Y (.*) \+X (.*)$/g.exec(pU);
+       if (!XU || XU.length < 3) throw "HDR Bad header format, no size";
+       const dU = parseInt(XU[2]),
+         sU = parseInt(XU[1]);
+       if (dU < 8 || dU > 32767) throw "HDR Bad header format, unsupported size";
+       return cU += pU.length + 1, {
+         height: sU,
+         width: dU,
+         dataPosition: cU
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L51-L81` → after: `L112-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L112-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L112-L139) · [Before (L51-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L51-L81)

```diff
-       const uD = kD.pixel_size >> 3,
-         yD = kD.width * kD.height * uD;
-       let SD, CD, FD, jD, VD, eD, bD;
-       if (sD && (SD = ED.subarray(aD, aD += kD.colormap_length * (kD.colormap_size >> 3))), nD) {
-         let DD, cD, mD;
-         vD = new Uint8Array(yD);
-         let kD = 0;
-         const TD = new Uint8Array(uD);
-         for (; aD < yD && kD < yD;)
-           if (DD = ED[aD++], cD = 1 + (127 & DD), 128 & DD) {
-             for (mD = 0; mD < uD; ++mD) TD[mD] = ED[aD++];
-             for (mD = 0; mD < cD; ++mD) vD.set(TD, kD + mD * uD);
-             kD += uD * cD
-           } else {
-             for (cD *= uD, mD = 0; mD < cD; ++mD) vD[kD + mD] = ED[aD++];
-             kD += cD
- ... (15 more removed lines; see GitHub link above)
+     }
+ 
+     function hU(UU, pU) {
+       return DU(UU, pU)
+     }
+ 
+     function DU(UU, pU) {
+       let aU = pU.height;
+       const EU = pU.width;
+       let cU, XU, HU, sU, hU, DU, AU, nU, MU = pU.dataPosition;
+       const KU = new ArrayBuffer(4 * EU),
+         VU = new Uint8Array(KU),
+         bU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
+         CU = new Float32Array(bU);
+       for (; aU > 0;) {
+         if (cU = UU[MU++], XU = UU[MU++], HU = UU[MU++], sU = UU[MU++], 2 != cU || 2 != XU || 128 & HU || pU.width < 8 || pU.width > 32767) return vU(UU, pU);
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L83-L85` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L141) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L83-L85)

```diff
-       const WD = "_getImageData" + (ID ? "Grey" : "") + kD.pixel_size + "bits",
-         wD = TD[WD](kD, SD, vD, FD, VD, eD, CD, jD, bD);
-       DD.bV()._uploadDataToTextureDirectly(DD, wD)
+       return CU
```

#### 8. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L87-L155` → after: `L143-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L143-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L143-L152) · [Before (L87-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L87-L155)

```diff
-     const TD = {
-       GetTGAHeader: mD,
-       UploadContent: kD,
-       _getImageData8bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-         const sD = aD,
-           ID = ED,
-           uD = DD.width,
-           yD = DD.height;
-         let SD, CD, FD, jD = 0;
-         const VD = new Uint8Array(uD * yD * 4);
-         for (FD = cD; FD !== kD; FD += mD)
-           for (CD = TD; CD !== nD; CD += vD, jD++) SD = sD[jD], VD[4 * (CD + uD * FD) + 3] = 255, VD[4 * (CD + uD * FD) + 2] = ID[3 * SD + 0], VD[4 * (CD + uD * FD) + 1] = ID[3 * SD + 1], VD[4 * (CD + uD * FD) + 0] = ID[3 * SD + 2];
-         return VD
-       },
-       _getImageData16bits: function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-         const sD = aD,
- ... (53 more removed lines; see GitHub link above)
+ 
+     function vU(UU, pU) {
+       let aU = pU.height;
+       const EU = pU.width;
+       let cU, XU, HU, sU, hU, DU = pU.dataPosition;
+       const vU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
+         AU = new Float32Array(vU);
+       for (; aU > 0;) {
+         for (hU = 0; hU < pU.width; hU++) cU = UU[DU++], XU = UU[DU++], HU = UU[DU++], sU = UU[DU++], dU(AU, cU, XU, HU, sU, (pU.height - aU) * EU * 3 + 3 * hU);
+         aU--
```

#### 9. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L157` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L154-L156) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L157)

```diff
-     };
+       return AU
+     }
+     cU.FACE_LEFT = [new EU.t(-1, -1, -1), new EU.t(1, -1, -1), new EU.t(-1, 1, -1), new EU.t(1, 1, -1)], cU.FACE_RIGHT = [new EU.t(1, -1, 1), new EU.t(-1, -1, 1), new EU.t(1, 1, 1), new EU.t(-1, 1, 1)], cU.FACE_FRONT = [new EU.t(1, -1, -1), new EU.t(1, -1, 1), new EU.t(1, 1, -1), … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L163` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L162) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 11. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L167` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L166-L170) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L167)

```diff
-           TD = mD(cD);
+           cU = sU(EU),
+           XU = hU(EU, cU),
+           dU = cU.width * cU.height,
+           HU = new Float32Array(4 * dU);
+         for (let sU = 0; sU < dU; sU += 1) HU[4 * sU] = XU[3 * sU], HU[4 * sU + 1] = XU[3 * sU + 1], HU[4 * sU + 2] = XU[3 * sU + 2], HU[4 * sU + 3] = 1;
```

#### 12. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L169` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/383.js#L172-L173) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/383.js#L169)

```diff
-           kD(ED, cD)
+           const UU = pU.KV();
+           pU.type = 1, pU.format = 5, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, HU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   55980: (DD, ED, aD) => {
+   56240: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L6-L7)

```diff
-       ReadExrDataAsync: () => uE,
-       _ExrTextureLoader: () => IE
+       _KTXTextureLoader: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L9-L163` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L8-L15) · [Before (L9-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L9-L163)

```diff
-     var cD = aD(44106),
-       mD = aD(44259),
-       kD = aD(44342);
-     const TD = 4,
-       vD = 4,
-       nD = 1,
-       sD = 2,
-       ID = 8,
-       uD = 65536,
-       yD = uD >> 3,
-       SD = 14,
-       CD = 65537,
-       FD = 1 << SD,
-       jD = FD - 1,
-       VD = 59,
-       eD = 63,
- ... (139 more removed lines; see GitHub link above)
+     var EU = aU(44317);
+     class cU {
+       constructor(UU, pU) {
+         if (this.data = UU, this.isInvalid = !1, !cU.IsValid(UU)) return this.isInvalid = !0, void EU.b.Error("texture missing KTX identifier");
+         const aU = Uint32Array.BYTES_PER_ELEMENT,
+           XU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * aU),
+           dU = 67305985 === XU.getUint32(0, !0);
+         return this.glType = XU.getUint32(1 * aU, dU), this.glTypeSize = XU.getUint32(2 * aU, dU), this.glFormat = XU.getUint32(3 * aU, dU), this.glInternalFormat = XU.getUint32(4 * aU, dU), this.glBaseInternalFormat = XU.getUint32(5 * aU, dU), this.pixelWidth = XU.getUint32(6 *  … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L165-L170` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L17-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L17-L24) · [Before (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L165-L170)

```diff
-     }
- 
-     function BD(DD) {
-       for (let ED = 1; ED < DD.length; ED++) {
-         const aD = DD[ED - 1] + DD[ED] - 128;
-         DD[ED] = aD
+       uploadLevels(UU, pU) {
+         switch (this.loadType) {
+           case cU.COMPRESSED_2D:
+             this._upload2DCompressedLevels(UU, pU);
+           case cU.TEX_2D:
+           case cU.COMPRESSED_3D:
+           case cU.TEX_3D:
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L172-L213` → after: `L26-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L26-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L26-L39) · [Before (L172-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L172-L213)

```diff
-     }
- 
-     function JD(DD, ED) {
-       let aD = 0,
-         cD = Math.floor((DD.length + 1) / 2),
-         mD = 0;
-       const kD = DD.length - 1;
-       for (; !(mD > kD) && (ED[mD++] = DD[aD++], !(mD > kD));) ED[mD++] = DD[cD++]
-     }! function(DD) {
-       DD[DD.NO_COMPRESSION = 0] = "NO_COMPRESSION", DD[DD.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", DD[DD.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", DD[DD.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", DD[DD.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", DD[DD.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(WD || (WD = {})),
-     function(DD) {
-       DD[DD.INCREASING_Y = 0] = "INCREASING_Y", DD[DD.DECREASING_Y = 1] = "DECREASING_Y"
-     }(wD || (wD = {}));
-     const RD = 20000630;
- 
- ... (26 more removed lines; see GitHub link above)
+       _upload2DCompressedLevels(UU, pU) {
+         let aU = cU.HEADER_LEN + this.bytesOfKeyValueData,
+           EU = this.pixelWidth,
+           XU = this.pixelHeight;
+         const dU = pU ? this.numberOfMipmapLevels : 1;
+         for (let cU = 0; cU < dU; cU++) {
+           const pU = new Int32Array(this.data.buffer, this.data.byteOffset + aU, 1)[0];
+           aU += 4;
+           for (let dU = 0; dU < this.numberOfFaces; dU++) {
+             const HU = new Uint8Array(this.data.buffer, this.data.byteOffset + aU, pU);
+             UU.KV()._uploadCompressedDataToTextureDirectly(UU, UU.format, EU, XU, HU, dU, cU), aU += pU, aU += 3 - (pU + 3) % 4
+           }
+           EU = Math.max(1, .5 * EU), XU = Math.max(1, .5 * XU)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L215-L224` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L41-L46) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L215-L224)

```diff
-     }
-     const oD = 32768,
-       LD = 65535;
- 
-     function xD(DD, ED, aD, cD, mD) {
-       for (; aD < DD;) ED = ED << 8 | tD(cD, mD), aD += 8;
-       return {
-         l: ED >> (aD -= DD) & (1 << DD) - 1,
-         c: ED,
-         lc: aD
+       static IsValid(UU) {
+         if (UU.byteLength >= 12) {
+           const pU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
+           if (171 === pU[0] && 75 === pU[1] && 84 === pU[2] && 88 === pU[3] && 32 === pU[4] && 49 === pU[5] && 49 === pU[6] && 187 === pU[7] && 13 === pU[8] && 10 === pU[9] && 26 === pU[10] && 10 === pU[11]) return !0
+         }
+         return !1
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L227-L231` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L49-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L49-L55) · [Before (L227-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L227-L231)

```diff
- 
-     function iD(DD, ED, aD, cD) {
-       return {
-         c: DD = DD << 8 | tD(aD, cD),
-         lc: ED += 8
+     cU.HEADER_LEN = 64, cU.COMPRESSED_2D = 0, cU.COMPRESSED_3D = 1, cU.TEX_2D = 2, cU.TEX_3D = 3;
+     class XU {
+       constructor(UU) {
+         this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
+           workerPromise: Promise.resolve(UU),
+           idle: !0
+         })))
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L233-L251` → after: `L57-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L57-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L57-L77) · [Before (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L233-L251)

```diff
-     }
- 
-     function zD(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-       if (DD == ED) {
-         if (cD < 8) {
-           const DD = iD(aD, cD, mD, kD);
-           aD = DD.c, cD = DD.lc
-         }
-         let DD = aD >> (cD -= 8);
-         if (DD = new Uint8Array([DD])[0], vD.value + DD > nD) return null;
-         const ED = TD[vD.value - 1];
-         for (; DD-- > 0;) TD[vD.value++] = ED
-       } else {
-         if (!(vD.value < nD)) return null;
-         TD[vD.value++] = DD
-       }
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
+           UU.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(UU) {
+         this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
+       }
+       _executeOnIdleWorker(UU) {
+         for (const pU of this._workerInfos)
+           if (pU.idle) return this._execute(pU, UU), !0;
+         return !1
+       }
+       _execute(UU, pU) {
+         UU.idle = !1, UU.workerPromise.then((aU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L254-L289` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L80-L106) · [Before (L254-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L254-L289)

```diff
-     const fD = new Array(59);
- 
-     function lD(DD, ED, aD, cD, mD, kD) {
-       const TD = ED;
-       let vD = 0,
-         nD = 0;
-       for (; cD <= mD; cD++) {
-         if (TD.value - ED.value > aD) return;
-         let sD = xD(6, vD, nD, DD, TD);
-         const ID = sD.l;
-         if (vD = sD.c, nD = sD.lc, kD[cD] = ID, ID == eD) {
-           if (TD.value - ED.value > aD) throw new Error("Error in HufUnpackEncTable");
-           sD = xD(8, vD, nD, DD, TD);
-           let ID = sD.l + bD;
-           if (vD = sD.c, nD = sD.lc, cD + ID > mD + 1) throw new Error("Error in HufUnpackEncTable");
-           for (; ID--;) kD[cD++] = 0;
- ... (20 more removed lines; see GitHub link above)
+     class dU extends XU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = pU, this._options = aU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const pU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(pU), this._execute(pU, UU)
+           } else this._pendingActions.push(UU)
+       }
+       _execute(UU, pU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L292-L293` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L113-L115) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L292-L293)

```diff
-     function hD(DD) {
-       return 63 & DD
+     function vU(UU, pU) {
+       const aU = pU?.jsDecoderModule || KTX2DECODER;
+       UU && (UU.wasmBaseUrl && (aU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (aU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (aU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L297-L333` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L119-L130) · [Before (L297-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L297-L333)

```diff
-       return DD >> 6
-     }
- 
-     function UD(DD, ED, aD, cD, mD, kD) {
-       const TD = aD.value,
-         vD = PD(ED, aD),
-         nD = PD(ED, aD);
-       aD.value += 4;
-       const sD = PD(ED, aD);
-       if (aD.value += 4, vD < 0 || vD >= CD || nD < 0 || nD >= CD) throw new Error("Wrong HUF_ENCSIZE");
-       const ID = new Array(CD),
-         uD = new Array(FD);
-       ! function(DD) {
-         for (let ED = 0; ED < FD; ED++) DD[ED] = {}, DD[ED].len = 0, DD[ED].lit = 0, DD[ED].p = null
-       }(uD);
-       if (lD(DD, aD, cD - (aD.value - TD), vD, nD, ID), sD > 8 * (cD - (aD.value - TD))) throw new Error("Wrong hufUncompress");
- ... (21 more removed lines; see GitHub link above)
+       let pU;
+       "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = aU => {
+         if (aU.data) switch (aU.data.action) {
+           case "init": {
+             const EU = aU.data.urls;
+             EU && (EU.jsDecoderModule && "undefined" === typeof UU && (importScripts(EU.jsDecoderModule), UU = KTX2DECODER), vU(EU)), aU.data.wasmBinaries && vU(void 0, {
+               ...aU.data.wasmBinaries,
+               jsDecoderModule: UU
+             }), pU = new UU.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
```

#### 12. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L335-L361` → after: `L132-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L132-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L132-L140) · [Before (L335-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L335-L361)

```diff
-         }
-       }(ID, vD, nD, uD),
-       function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-         let sD = 0,
-           ID = 0;
-         const uD = TD,
-           yD = Math.trunc(cD.value + (mD + 7) / 8);
-         for (; cD.value < yD;) {
-           let mD = iD(sD, ID, aD, cD);
-           for (sD = mD.c, ID = mD.lc; ID >= SD;) {
-             const TD = ED[sD >> ID - SD & jD];
-             if (TD.len) {
-               ID -= TD.len;
-               const DD = zD(TD.lit, kD, sD, ID, aD, cD, vD, nD, uD);
-               DD && (sD = DD.c, ID = DD.lc)
-             } else {
- ... (11 more removed lines; see GitHub link above)
+           case "setDefaultDecoderOptions":
+             UU.KTX2Decoder.DefaultDecoderOptions = aU.data.options;
+             break;
+           case "decode":
+             pU.decode(aU.data.data, aU.data.caps, aU.data.options).then((UU => {
+               const pU = [];
+               for (let aU = 0; aU < UU.mipmaps.length; ++aU) {
+                 const EU = UU.mipmaps[aU];
+                 EU && EU.data && pU.push(EU.data.buffer)
```

#### 13. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L363-L375` → after: `L142-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L142-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L142-L153) · [Before (L363-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L363-L375)

```diff
-               if (ED == TD.lit) throw new Error("HufDecode issues")
-             }
-           }
-         }
-         const CD = 8 - mD & 7;
-         for (sD >>= CD, ID -= CD; ID > 0;) {
-           const DD = ED[sD << SD - ID & jD];
-           if (!DD.len) throw new Error("HufDecode issues");
-           {
-             ID -= DD.len;
-             const ED = zD(DD.lit, kD, sD, ID, aD, cD, vD, nD, uD);
-             ED && (sD = ED.c, ID = ED.lc)
-           }
+               postMessage({
+                 action: "decoded",
+                 success: !0,
+                 decodedData: UU
+               }, pU)
+             })).catch((UU => {
+               postMessage({
+                 action: "decoded",
+                 success: !1,
+                 KH: UU
+               })
+             }))
```

#### 14. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L400-L407` → after: `L157-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L157-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L157-L182) · [Before (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L400-L407)

```diff
- 
-     function OD(DD, ED) {
-       const aD = pD(DD),
-         cD = pD(ED),
-         mD = aD - (cD >> 1) & LD;
-       return {
-         a: cD + mD - oD & LD,
-         b: mD
+     async function nU(UU, pU, aU) {
+         return await new Promise(((EU, cU) => {
+           const XU = pU => {
+               UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), cU(pU)
+             },
+             dU = pU => {
+               "init" === pU.data.action && (UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), EU(UU))
+             };
+           UU.addEventListener("error", XU), UU.addEventListener("message", dU), UU.postMessage({
+             action: "init",
+             urls: aU,
+             wasmBinaries: pU
+           })
+         }))
+       }! function(UU) {
+         UU[UU.ETC1S = 0] = "ETC1S", UU[UU.UASTC4x4 = 1] = "UASTC4x4", UU[UU.RGBA32 = 2] = "RGBA32"
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L409-L454` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L184-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L184-L205) · [Before (L409-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L409-L454)

```diff
-     }
- 
-     function dD(DD, ED, aD, cD, mD, kD, TD) {
-       const vD = TD < 16384,
-         nD = aD > mD ? mD : aD;
-       let sD, ID, uD = 1;
-       for (; uD <= nD;) uD <<= 1;
-       for (uD >>= 1, sD = uD, uD >>= 1; uD >= 1;) {
-         ID = 0;
-         const TD = ID + kD * (mD - sD),
-           nD = kD * uD,
-           yD = kD * sD,
-           SD = cD * uD,
-           CD = cD * sD;
-         let FD, jD, VD, eD;
-         for (; ID <= TD; ID += yD) {
- ... (30 more removed lines; see GitHub link above)
+       static _Initialize(UU) {
+         if (MU._WorkerPoolPromise || MU._DecoderModulePromise) return;
+         const pU = {
+           wasmBaseUrl: DU.g.ScriptBaseUrl,
+           jsDecoderModule: DU.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         UU && "function" === typeof Worker && "undefined" !== typeof URL ? MU._WorkerPoolPromise = new Promise((aU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L456-L519` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L207-L215) · [Before (L456-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L456-L519)

```diff
-       return ID
-     }
- 
-     function DE(DD) {
-       return new DataView(DD.array.buffer, DD.offset.value, DD.size)
-     }
- 
-     function EE(DD) {
-       const ED = DD.viewer.buffer.slice(DD.offset.value, DD.offset.value + DD.size),
-         aD = new Uint8Array(function(DD) {
-           let ED = DD.byteLength;
-           const aD = [];
-           let cD = 0;
-           const mD = new DataView(DD);
-           for (; ED > 0;) {
-             const DD = mD.getInt8(cD++);
- ... (48 more removed lines; see GitHub link above)
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU.DefaultNumWorkers;
+         this._engine = UU;
+         const aU = "object" === typeof pU && pU.workerPool || MU.WorkerPool;
+         if (aU) MU._WorkerPoolPromise = Promise.resolve(aU);
+         else {
+           "object" === typeof pU ? MU._KTX2DecoderModule = pU?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (MU._KTX2DecoderModule = KTX2DECODER);
+           const UU = "number" === typeof pU ? pU : pU.numWorkers ?? MU.DefaultNumWorkers;
+           MU._Initialize(UU)
```

#### 17. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L521-L562` → after: `L217-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L217-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L217-L256) · [Before (L521-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L521-L562)

```diff
-       return new DataView(mD.buffer)
-     }
- 
-     function mE(DD) {
-       const ED = DD.viewer,
-         aD = {
-           value: DD.offset.value
-         },
-         cD = new Uint16Array(DD.width * DD.scanlineBlockSize * (DD.channels * DD.type)),
-         mD = new Uint8Array(yD);
-       let kD = 0;
-       const TD = new Array(DD.channels);
-       for (let sD = 0; sD < DD.channels; sD++) TD[sD] = {}, TD[sD].start = kD, TD[sD].end = TD[sD].start, TD[sD].nx = DD.width, TD[sD].ny = DD.lines, TD[sD].size = DD.type, kD += TD[sD].nx * TD[sD].ny * TD[sD].size;
-       const vD = GD(ED, aD),
-         nD = GD(ED, aD);
-       if (nD >= yD) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (26 more removed lines; see GitHub link above)
+       }
+       async _uploadAsync(UU, pU, aU) {
+         const EU = await this._decodeAsync(UU, aU);
+         this._createTexture(EU, pU, aU)
+       }
+       async _decodeAsync(UU, pU) {
+         const aU = this._engine.getCaps(),
+           EU = {
+             astc: !!aU.astc,
+             bptc: !!aU.bptc,
+             s3tc: !!aU.s3tc,
+             pvrtc: !!aU.pvrtc,
+             etc2: !!aU.etc2,
+             etc1: !!aU.etc1
+           };
+         if (MU._WorkerPoolPromise) {
+ ... (24 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L564-L653` → after: `L258-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L258-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L258-L268) · [Before (L564-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L564-L653)

```diff
-       return new DataView(jD.buffer)
-     }
-     var kE, TE = aD(44355);
-     ! function(DD) {
-       DD[DD.Float = 0] = "Float", DD[DD.HalfFloat = 1] = "HalfFloat"
-     }(kE || (kE = {}));
-     class vE {}
-     async function nE(DD, ED, aD, cD) {
-       const mD = {
-         size: 0,
-         viewer: ED,
-         array: new Uint8Array(ED.buffer),
-         offset: aD,
-         width: DD.dataWindow.xMax - DD.dataWindow.xMin + 1,
-         height: DD.dataWindow.yMax - DD.dataWindow.yMin + 1,
-         channels: DD.channels.length,
- ... (74 more removed lines; see GitHub link above)
+         if (MU._DecoderModulePromise) {
+           const EU = await MU._DecoderModulePromise;
+           return MU.DefaultDecoderOptions.isDirty && (MU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = MU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((cU, XU) => {
+             EU.decode(UU, aU, pU).then((UU => {
+               cU(UU)
+             })).catch((UU => {
+               XU({
+                 message: UU
+               })
+             }))
+           }))
```

#### 19. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L656-L666` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L272-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L272-L281) · [Before (L656-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L656-L666)

```diff
-       if (1 === mD.type) switch (cD) {
-         case kE.Float:
-           mD.getter = QD, mD.inputSize = sD;
-           break;
-         case kE.HalfFloat:
-           mD.getter = GD, mD.inputSize = sD
-       } else {
-         if (2 !== mD.type) throw new Error("Unsupported pixelType " + mD.type + " for " + DD.compression);
-         switch (cD) {
-           case kE.Float:
-             mD.getter = HD, mD.inputSize = vD;
+       _createTexture(UU, pU, aU) {
+         if ((UU.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, pU), aU && (aU.transcodedFormat = UU.transcodedFormat, aU.isInGammaSpace = UU.isInGammaSpace, aU.hasAlpha = UU.hasAlpha, aU.transcoderName = UU.transcoderName);
+         let EU = !0;
+         switch (UU.transcodedFormat) {
+           case 32856:
+             pU.type = 0, pU.format = 5;
+             break;
+           case 33321:
+             pU.type = 0, pU.format = 6;
```

#### 20. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L668-L669` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L283-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L283-L293) · [Before (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L668-L669)

```diff
-           case kE.HalfFloat:
-             mD.getter = rD, mD.inputSize = vD
+           case 33323:
+             pU.type = 0, pU.format = 7;
+             break;
+           default:
+             pU.format = UU.transcodedFormat, EU = !1
+         }
+         if (pU._gammaSpace = UU.isInGammaSpace, pU.generateMipMaps = UU.mipmaps.length > 1, pU.width = UU.mipmaps[0].width, pU.height = UU.mipmaps[0].height, UU.errors) throw new Error("KTX2 container - could not transcode the data. " + UU.errors);
+         for (let cU = 0; cU < UU.mipmaps.length; ++cU) {
+           const aU = UU.mipmaps[cU];
+           if (!aU || !aU.data) throw new Error("KTX2 container - could not transcode one of the image");
+           EU ? (pU.width = aU.width, pU.height = aU.height, this._engine._uploadDataToTextureDirectly(pU, aU.data, 0, cU, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(pU, UU.transcodedFormat, aU.width, aU.height, aU.data, 0, cU)
```

#### 21. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L690-L714` → after: `L306-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L306-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L306-L417) · [Before (L690-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L690-L714)

```diff
-     function sE(DD, ED, aD, cD) {
-       const mD = {
-         value: 0
-       };
-       for (let kD = 0; kD < DD.height / DD.scanlineBlockSize; kD++) {
-         const TD = AD(aD, cD) - ED.dataWindow.yMin;
-         DD.size = PD(aD, cD), DD.lines = TD + DD.scanlineBlockSize > DD.height ? DD.height - TD : DD.scanlineBlockSize;
-         const vD = DD.size < DD.lines * DD.bytesPerLine && DD.uncompress ? DD.uncompress(DD) : DE(DD);
-         cD.value += DD.size;
-         for (let aD = 0; aD < DD.scanlineBlockSize; aD++) {
-           const cD = kD * DD.scanlineBlockSize,
-             TD = aD + DD.scanOrder(cD);
-           if (TD >= DD.height) continue;
-           const nD = aD * DD.bytesPerLine,
-             sD = (DD.height - 1 - TD) * DD.outLineWidth;
-           for (let aD = 0; aD < DD.channels; aD++) {
- ... (9 more removed lines; see GitHub link above)
+     function KU(UU) {
+       switch (UU) {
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
+ ... (96 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L717` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L420) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = UU, UU
```

#### 23. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L719-L720` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L422) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L719-L720)

```diff
-     }
-     vE.DefaultOutputType = kE.HalfFloat, vE.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 24. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L725-L726` → after: `L427-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L427-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L427-L435) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L725-L726)

```diff
-       loadCubeData(DD, ED, aD, cD, mD) {
-         throw ".exr not supported in Cube."
+       loadCubeData(UU, pU, aU, EU) {
+         if (Array.isArray(UU)) return;
+         pU._invertVScale = !pU.invertY;
+         const XU = pU.KV(),
+           dU = new cU(UU, 6),
+           HU = KU(dU.glInternalFormat);
+         null !== HU ? (pU.format = HU, pU._useSRGBBuffer = XU._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = dU.glInternalFormat;
+         const sU = dU.numberOfMipmapLevels > 1 && pU.generateMipMaps;
+         XU._unpackFlipY(!0), dU.uploadLevels(pU, pU.generateMipMaps), pU.width = dU.pixelWidth, pU.height = dU.pixelHeight, XU._setCubeMapTextureParams(pU, sU, dU.numberOfMipmapLevels - 1), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L728-L740` → after: `L437-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L437-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L437-L449) · [Before (L728-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L728-L740)

```diff
-       loadData(DD, ED, aD) {
-         const mD = new DataView(DD.buffer),
-           kD = {
-             value: 0
-           },
-           TD = XD(mD, kD);
-         nE(TD, mD, kD, vE.DefaultOutputType).then((DD => {
-           sE(DD, TD, mD, kD);
-           const cD = TD.dataWindow.xMax - TD.dataWindow.xMin + 1,
-             vD = TD.dataWindow.yMax - TD.dataWindow.yMin + 1;
-           aD(cD, vD, ED.generateMipMaps, !1, (() => {
-             const aD = ED.bV();
-             ED.format = TD.format, ED.type = DD.textureType, ED.invertY = !1, ED._gammaSpace = !TD.linearSpace, DD.byteArray && aD._uploadDataToTextureDirectly(ED, DD.byteArray, 0, 0, void 0, !0)
+       loadData(UU, pU, aU, XU) {
+         if (cU.IsValid(UU)) {
+           pU._invertVScale = !pU.invertY;
+           const EU = new cU(UU, 1),
+             XU = KU(EU.glInternalFormat);
+           null !== XU ? (pU.format = XU, pU._useSRGBBuffer = pU.KV()._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = EU.glInternalFormat, aU(EU.pixelWidth, EU.pixelHeight, pU.generateMipMaps, !0, (() => {
+             EU.uploadLevels(pU, pU.generateMipMaps)
+           }), EU.isInvalid)
+         } else if (MU.IsValid(UU)) {
+           new MU(pU.KV())._uploadAsync(UU, pU, XU).then((() => {
+             aU(pU.width, pU.height, pU.generateMipMaps, !0, (() => {}), !1)
+           }), (UU => {
+             EU.b.Warn(`Failed to load KTX2 texture data: ${UU.message}`), aU(0, 0, !1, !1, (() => {}), !0)
```

#### 26. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L742-L770` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/384.js#L451) · [Before (L742-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/384.js#L742-L770)

```diff
-         })).catch((DD => {
-           cD.b.Error("Failed to load EXR texture: ", DD)
-         }))
-       }
-     }
-     async function uE(DD) {
-       const ED = new DataView(DD),
-         aD = {
-           value: 0
-         },
-         mD = XD(ED, aD);
-       try {
-         const DD = await nE(mD, ED, aD, kE.Float);
-         return sE(DD, mD, ED, aD), DD.byteArray ? {
-           width: mD.dataWindow.xMax - mD.dataWindow.xMin + 1,
-           height: mD.dataWindow.yMax - mD.dataWindow.yMin + 1,
- ... (13 more removed lines; see GitHub link above)
+         } else EU.b.Error("texture missing KTX identifier"), aU(0, 0, !1, !1, (() => {}), !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   56064: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
+   56247: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       _TGATextureLoader: () => HU
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/385.js#L8-L86) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/385.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimation",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
+     var EU = aU(44317);
+ 
+     function cU(UU) {
+       let pU = 0;
+       return {
+         id_length: UU[pU++],
+         colormap_type: UU[pU++],
+         image_type: UU[pU++],
+         colormap_index: UU[pU++] | UU[pU++] << 8,
+         colormap_length: UU[pU++] | UU[pU++] << 8,
+         colormap_size: UU[pU++],
+         origin: [UU[pU++] | UU[pU++] << 8, UU[pU++] | UU[pU++] << 8],
+         width: UU[pU++] | UU[pU++] << 8,
+         height: UU[pU++] | UU[pU++] << 8,
+         pixel_size: UU[pU++],
+         flags: UU[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L13-L236` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L88-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/385.js#L88-L99) · [Before (L13-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/385.js#L13-L236)

```diff
-       name: mD,
-       shader: kD
-     }
-   },
-   56011: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimationDeclaration",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
- ... (208 more removed lines; see GitHub link above)
+       GetTGAHeader: cU,
+       UploadContent: XU,
+       _getImageData8bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+         const hU = aU,
+           DU = pU,
+           vU = UU.width,
+           AU = UU.height;
+         let nU, MU, KU, VU = 0;
+         const bU = new Uint8Array(vU * AU * 4);
+         for (KU = EU; KU !== XU; KU += cU)
+           for (MU = dU; MU !== sU; MU += HU, VU++) nU = hU[VU], bU[4 * (MU + vU * KU) + 3] = 255, bU[4 * (MU + vU * KU) + 2] = DU[3 * nU + 0], bU[4 * (MU + vU * KU) + 1] = DU[3 * nU + 1], bU[4 * (MU + vU * KU) + 0] = DU[3 * nU + 2];
+         return bU
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L238-L243` → after: `L101-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L101-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/385.js#L101-L156) · [Before (L238-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/385.js#L238-L243)

```diff
-       vD = "defaultVertexDeclaration",
-       nD = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     cD.d.IncludesShadersStore[vD] || (cD.d.IncludesShadersStore[vD] = nD);
-     const sD = {
-       name: vD,
-       shader: nD
+       _getImageData16bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+         const hU = aU,
+           DU = UU.width,
+           vU = UU.height;
+         let AU, nU, MU, KU = 0;
+         const VU = new Uint8Array(DU * vU * 4);
+         for (MU = EU; MU !== XU; MU += cU)
+           for (nU = dU; nU !== sU; nU += HU, KU += 2) {
+             AU = hU[KU + 0] + (hU[KU + 1] << 8);
+             const UU = 255 * ((31744 & AU) >> 10) / 31 | 0,
+               pU = 255 * ((992 & AU) >> 5) / 31 | 0,
+               aU = 255 * (31 & AU) / 31 | 0;
+             VU[4 * (nU + DU * MU) + 0] = UU, VU[4 * (nU + DU * MU) + 1] = pU, VU[4 * (nU + DU * MU) + 2] = aU, VU[4 * (nU + DU * MU) + 3] = 32768 & AU ? 0 : 255
+           }
+         return VU
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L245-L388` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/385.js#L158-L171) · [Before (L245-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/385.js#L245-L388)

```diff
-     var ID = aD(55985),
-       uD = aD(55992),
-       yD = aD(55995);
-     const SD = "uvAttributeDeclaration",
-       CD = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     cD.d.IncludesShadersStore[SD] || (cD.d.IncludesShadersStore[SD] = CD);
-     const FD = {
-       name: SD,
-       shader: CD
-     };
-     var jD = aD(56001),
-       VD = aD(56004),
-       eD = aD(56011),
-       bD = aD(56020);
-     const WD = "prePassVertexDeclaration",
-       wD = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     class HU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(UU, pU, aU) {
+         const EU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
+           dU = cU(EU);
+         aU(dU.width, dU.height, pU.generateMipMaps, !1, (() => {
+           XU(pU, EU)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/386.js#L4) · [Before (L4-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/386.js#L4-L135)

```diff
-   56107: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "clipPlaneFragment",
-       kD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56097: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => TD
- ... (116 more removed lines; see GitHub link above)
+   56255: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L137` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/386.js#L6-L7) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/386.js#L137)

```diff
-       defaultPixelShader: () => lE
+       ReadExrDataAsync: () => Ip,
+       _ExrTextureLoader: () => Pp
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L139-L339` → after: `L9-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L9-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/386.js#L9-L808) · [Before (L139-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/386.js#L139-L339)

```diff
-     var cD = aD(44113);
-     const mD = "decalFragmentDeclaration",
-       kD = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-         name: mD,
-         shader: kD
-       },
-       vD = "defaultFragmentDeclaration",
-       nD = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     cD.d.IncludesShadersStore[vD] || (cD.d.IncludesShadersStore[vD] = nD);
-     const sD = {
-       name: vD,
-       shader: nD
-     };
-     var ID = aD(55985),
- ... (185 more removed lines; see GitHub link above)
+     var EU = aU(44317),
+       cU = aU(44477),
+       XU = aU(44557);
+     const dU = 4,
+       HU = 4,
+       sU = 1,
+       hU = 2,
+       DU = 8,
+       vU = 65536,
+       AU = vU >> 3,
+       nU = 14,
+       MU = 65537,
+       KU = 1 << nU,
+       VU = KU - 1,
+       bU = 59,
+       CU = 63,
+ ... (784 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/387.js#L4-L17) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/387.js#L4)

```diff
-   56001: (DD, ED, aD) => {
+   56343: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimation",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56295: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L8` → after: `L21-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L21-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/387.js#L21-L126) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/387.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimationDeclaration",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56292: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bonesDeclaration",
+       XU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L11-L17` → after: `L129-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L129-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/387.js#L129-L226) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/387.js#L11-L17)

```diff
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   67187: (DD, ED, aD) => {
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56303: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "instancesDeclaration",
+       XU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L19-L27` → after: `L228-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L228-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/387.js#L228-L385) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/387.js#L19-L27)

```diff
-       rgbdDecodePixelShader: () => nD
-     });
-     var cD = aD(44113),
-       mD = aD(56001);
-     const kD = "rgbdDecodePixelShader",
-       TD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     cD.d.ShadersStore[kD] || (cD.d.ShadersStore[kD] = TD);
-     const vD = [mD.c];
-     for (const sD of vD) cD.d.IncludesShadersStore[sD.name] || (cD.d.IncludesShadersStore[sD.name] = sD.shader);
+       defaultVertexShader: () => Zp
+     });
+     var EU = aU(44324);
+     const cU = "decalVertexDeclaration",
+       XU = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+         name: cU,
+         shader: XU
+       },
+       HU = "defaultVertexDeclaration",
+       sU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     EU.e.IncludesShadersStore[HU] || (EU.e.IncludesShadersStore[HU] = sU);
+     const hU = {
+       name: HU,
+       shader: sU
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L4)

```diff
-   56001: (DD, ED, aD) => {
+   56392: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L6-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L6-L59) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L6)

```diff
-       c: () => TD
+       e: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "clipPlaneFragment",
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56377: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L61-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L61-L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
+     const cU = "fogFragmentDeclaration",
+       XU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56290: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
```

#### 4. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L11` → after: `L77-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L77-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L77-L103) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L11)

```diff
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56329: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "logDepthDeclaration",
+       XU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L109-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L109-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L17)

```diff
-   67207: (DD, ED, aD) => {
+   56276: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "meshUboDeclaration",
+       XU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56267: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L19-L27` → after: `L137-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L137-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/388.js#L137-L336) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/388.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => nD
-     });
-     var cD = aD(44113),
-       mD = aD(56001);
-     const kD = "rgbdEncodePixelShader",
-       TD = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     cD.d.ShadersStore[kD] || (cD.d.ShadersStore[kD] = TD);
-     const vD = [mD.c];
-     for (const sD of vD) cD.d.IncludesShadersStore[sD.name] || (cD.d.IncludesShadersStore[sD.name] = sD.shader);
+       defaultPixelShader: () => Jp
+     });
+     var EU = aU(44324);
+     const cU = "decalFragmentDeclaration",
+       XU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+         name: cU,
+         shader: XU
+       },
+       HU = "defaultFragmentDeclaration",
+       sU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     EU.e.IncludesShadersStore[HU] || (EU.e.IncludesShadersStore[HU] = sU);
+     const hU = {
+       name: HU,
+       shader: sU
+ ... (184 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/389.js#L4)

```diff
-   56064: (DD, ED, aD) => {
+   56290: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/389.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/389.js#L6)

```diff
-       e: () => TD
+       d: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/389.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/389.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimation",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 4. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/389.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/389.js#L17-L19)

```diff
-   56011: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
+   67618: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdDecodePixelShader: () => sU
```

#### 5. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/389.js#L21-L27) · [Before (L21-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/389.js#L21-L167)

```diff
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimationDeclaration",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56004: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "bonesDeclaration",
-       kD = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56290);
+     const XU = "rgbdDecodePixelShader",
+       dU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     EU.e.ShadersStore[XU] || (EU.e.ShadersStore[XU] = dU);
+     const HU = [cU.d];
+     for (const hU of HU) EU.e.IncludesShadersStore[hU.name] || (EU.e.IncludesShadersStore[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/390.js#L4)

```diff
-   56107: (DD, ED, aD) => {
+   56290: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/390.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/390.js#L6)

```diff
-       b: () => TD
+       d: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/390.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/390.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "clipPlaneFragment",
-       kD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 4. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/390.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/390.js#L17-L19)

```diff
-   56097: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => TD
+   67634: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdEncodePixelShader: () => sU
```

#### 5. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/390.js#L21-L27) · [Before (L21-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/390.js#L21-L69)

```diff
-     var cD = aD(44113);
-     const mD = "clipPlaneFragmentDeclaration",
-       kD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     cD.d.IncludesShadersStore[mD] || (cD.d.IncludesShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56109: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "fogFragment",
-       kD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56290);
+     const XU = "rgbdEncodePixelShader",
+       dU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     EU.e.ShadersStore[XU] || (EU.e.ShadersStore[XU] = dU);
+     const HU = [cU.d];
+     for (const hU of HU) EU.e.IncludesShadersStore[hU.name] || (EU.e.IncludesShadersStore[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L4)

```diff
-   56205: (DD, ED, aD) => {
+   56343: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L6)

```diff
-       e: () => TD
+       d: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 4. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L10-L11)

```diff
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 5. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L17)

```diff
-   56154: (DD, ED, aD) => {
+   56295: (UU, pU, aU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L21)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 7. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L23-L24)

```diff
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 8. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L30)

```diff
-   56146: (DD, ED, aD) => {
+   56292: (UU, pU, aU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L34)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 10. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L36-L37)

```diff
-       kD = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 11. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L43)

```diff
-   56196: (DD, ED, aD) => {
+   56338: (UU, pU, aU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L45)

```diff
-       e: () => TD
+       b: () => dU
```

#### 13. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L47)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 14. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L49-L50) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L49-L50)

```diff
-       kD = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 15. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L56)

```diff
-   56211: (DD, ED, aD) => {
+   56346: (UU, pU, aU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L58)

```diff
-       c: () => TD
+       e: () => dU
```

#### 17. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L60)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 18. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L62-L63) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L62-L63)

```diff
-       kD = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 19. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L69)

```diff
-   56174: (DD, ED, aD) => {
+   56319: (UU, pU, aU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L71)

```diff
-       e: () => TD
+       d: () => dU
```

#### 21. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L73)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 22. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L75-L90` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L75-L76) · [Before (L75-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L75-L90)

```diff
-       kD = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56135: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
-     });
-     var cD = aD(44113);
-     aD(56125), aD(56132);
-     const mD = "defaultUboDeclaration",
-       kD = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 23. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L96` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L82) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L96)

```diff
-   56217: (DD, ED, aD) => {
+   56354: (UU, pU, aU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L98` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L84) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L98)

```diff
-       d: () => TD
+       b: () => dU
```

#### 25. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L100` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L86) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L100)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 26. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L102-L103` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L88-L89) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L102-L103)

```diff
-       kD = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 27. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L109` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L95) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L109)

```diff
-   56176: (DD, ED, aD) => {
+   56325: (UU, pU, aU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L113` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L99) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L113)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 29. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L115-L129` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L101-L102) · [Before (L115-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L115-L129)

```diff
-       kD = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56138: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "helperFunctions",
-       kD = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 30. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L135` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L108) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L135)

```diff
-   56161: (DD, ED, aD) => {
+   56303: (UU, pU, aU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L137` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L110) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L137)

```diff
-       b: () => TD
+       d: () => dU
```

#### 32. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L139` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L112) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L139)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 33. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L141-L142` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L114-L115) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L141-L142)

```diff
-       kD = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 34. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L148` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L121) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L148)

```diff
-   56192: (DD, ED, aD) => {
+   56333: (UU, pU, aU) => {
```

#### 35. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L150` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L123) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L150)

```diff
-       c: () => TD
+       b: () => dU
```

#### 36. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L152` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L125) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L152)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 37. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L154-L181` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L127-L128) · [Before (L154-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L154-L181)

```diff
-       kD = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56184: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "logDepthDeclaration",
-       kD = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
- ... (12 more removed lines; see GitHub link above)
+       XU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 38. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L187-L213` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L134) · [Before (L187-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L187-L213)

```diff
-   56132: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "meshUboDeclaration",
-       kD = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56125: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
- ... (11 more removed lines; see GitHub link above)
+   56363: (UU, pU, aU) => {
```

#### 39. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L217` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L138) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L217)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 40. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L219-L220` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L140-L141) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L219-L220)

```diff
-       kD = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 41. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L226` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L147) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L226)

```diff
-   56118: (DD, ED, aD) => {
+   56561: (UU, pU, aU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L228-L378` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L149-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/391.js#L149-L167) · [Before (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/391.js#L228-L378)

```diff
-       defaultVertexShaderWGSL: () => GE
-     });
-     var cD = aD(44113),
-       mD = aD(56125),
-       kD = aD(56132),
-       TD = aD(56135);
-     const vD = "uvAttributeDeclaration",
-       nD = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     cD.d.IncludesShadersStoreWGSL[vD] || (cD.d.IncludesShadersStoreWGSL[vD] = nD);
-     const sD = {
-       name: vD,
-       shader: nD
-     };
-     var ID = aD(56138),
-       uD = aD(56146),
-       yD = aD(56154),
- ... (135 more removed lines; see GitHub link above)
+       colorVertexShader: () => CU
+     });
+     var EU = aU(44324),
+       cU = aU(56292),
+       XU = aU(56295),
+       dU = aU(56319),
+       HU = aU(56325),
+       sU = aU(56303),
+       hU = aU(56333),
+       DU = aU(56338),
+       vU = aU(56343),
+       AU = aU(56346),
+       nU = aU(56354),
+       MU = aU(56363);
+     const KU = "colorVertexShader",
+       VU = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L4)

```diff
-   56250: (DD, ED, aD) => {
+   56392: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L6)

```diff
-       c: () => TD
+       e: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L10-L11)

```diff
-       kD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 5. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L17)

```diff
-   56241: (DD, ED, aD) => {
+   56377: (UU, pU, aU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L19)

```diff
-       e: () => TD
+       b: () => dU
```

#### 7. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L21)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 8. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L23-L24)

```diff
-       kD = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+       XU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 9. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L30)

```diff
-   56135: (DD, ED, aD) => {
+   56396: (UU, pU, aU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L34-L48` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L34) · [Before (L34-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L34-L48)

```diff
-     var cD = aD(44113);
-     aD(56125), aD(56132);
-     const mD = "defaultUboDeclaration",
-       kD = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56252: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
+     var EU = aU(44324);
```

#### 11. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L50-L103` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L36-L37) · [Before (L50-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L50-L103)

```diff
-       kD = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56243: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "fogFragmentDeclaration",
-       kD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
- ... (38 more removed lines; see GitHub link above)
+       XU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 12. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L109` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L43) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L109)

```diff
-   56132: (DD, ED, aD) => {
+   56383: (UU, pU, aU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L113-L129` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L47-L50) · [Before (L113-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L113-L129)

```diff
-     var cD = aD(44113);
-     const mD = "meshUboDeclaration",
-       kD = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56125: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "sceneUboDeclaration",
-       kD = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
- ... (1 more removed lines; see GitHub link above)
+     var EU = aU(44324);
+     const cU = "fogFragmentDeclaration",
+       XU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 14. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L56) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L135)

```diff
-   56234: (DD, ED, aD) => {
+   56570: (UU, pU, aU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L137` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L58) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L137)

```diff
-       defaultPixelShaderWGSL: () => iE
+       colorPixelShader: () => vU
```

#### 16. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L139-L329` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/392.js#L60-L69) · [Before (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/392.js#L139-L329)

```diff
-     var cD = aD(44113),
-       mD = aD(56125),
-       kD = aD(56132),
-       TD = aD(56135);
-     const vD = "objectIdFunctions",
-       nD = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     cD.d.IncludesShadersStoreWGSL[vD] || (cD.d.IncludesShadersStoreWGSL[vD] = nD);
-     const sD = {
-         name: vD,
-         shader: nD
-       },
-       ID = "prePassDeclaration",
-       uD = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     cD.d.IncludesShadersStoreWGSL[ID] || (cD.d.IncludesShadersStoreWGSL[ID] = uD);
-     const yD = {
-         name: ID,
- ... (175 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56377),
+       XU = aU(56383),
+       dU = aU(56392),
+       HU = aU(56396);
+     const sU = "colorPixelShader",
+       hU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     EU.e.ShadersStore[sU] || (EU.e.ShadersStore[sU] = hU);
+     const DU = [cU.b, XU.e, dU.e, HU.e];
+     for (const AU of DU) EU.e.IncludesShadersStore[AU.name] || (EU.e.IncludesShadersStore[AU.name] = AU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/393.js#L4-L82) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/393.js#L4)

```diff
-   56138: (DD, ED, aD) => {
+   56485: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimation",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56430: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+ ... (63 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8` → after: `L86-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L86-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/393.js#L86-L126) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/393.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
+     aU(56406), aU(56412);
+     const cU = "defaultUboDeclaration",
+       XU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56499: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "fogVertex",
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L11` → after: `L129-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L129-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/393.js#L129-L220) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/393.js#L11)

```diff
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56439: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "instancesDeclaration",
+       XU = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (76 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L17` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/393.js#L226) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/393.js#L17)

```diff
-   67180: (DD, ED, aD) => {
+   56399: (UU, pU, aU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L19-L27` → after: `L228-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/393.js#L228-L378) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/393.js#L19-L27)

```diff
-       rgbdDecodePixelShaderWGSL: () => nD
-     });
-     var cD = aD(44113),
-       mD = aD(56138);
-     const kD = "rgbdDecodePixelShader",
-       TD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     cD.d.ShadersStoreWGSL[kD] || (cD.d.ShadersStoreWGSL[kD] = TD);
-     const vD = [mD.b];
-     for (const sD of vD) cD.d.IncludesShadersStoreWGSL[sD.name] || (cD.d.IncludesShadersStoreWGSL[sD.name] = sD.shader);
+       defaultVertexShaderWGSL: () => Fp
+     });
+     var EU = aU(44324),
+       cU = aU(56406),
+       XU = aU(56412),
+       dU = aU(56414);
+     const HU = "uvAttributeDeclaration",
+       sU = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     EU.e.IncludesShadersStoreWGSL[HU] || (EU.e.IncludesShadersStoreWGSL[HU] = sU);
+     const hU = {
+       name: HU,
+       shader: sU
+     };
+     var DU = aU(56419),
+       vU = aU(56428),
+       AU = aU(56430),
+ ... (135 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   56138: (DD, ED, aD) => {
+   56528: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/394.js#L8-L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/394.js#L8)

```diff
-     var cD = aD(44113);
+     var EU = aU(44324);
+     const cU = "clipPlaneFragment",
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56514: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "clipPlaneFragmentDeclaration",
+       XU = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L11` → after: `L77-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L77-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/394.js#L77-L103) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/394.js#L11)

```diff
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56468: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "logDepthDeclaration",
+       XU = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L109-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/394.js#L109-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/394.js#L17)

```diff
-   67214: (DD, ED, aD) => {
+   56412: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "meshUboDeclaration",
+       XU = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56406: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L19-L27` → after: `L137-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L137-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/394.js#L137-L329) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/394.js#L19-L27)

```diff
-       rgbdEncodePixelShaderWGSL: () => nD
-     });
-     var cD = aD(44113),
-       mD = aD(56138);
-     const kD = "rgbdEncodePixelShader",
-       TD = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     cD.d.ShadersStoreWGSL[kD] || (cD.d.ShadersStoreWGSL[kD] = TD);
-     const vD = [mD.b];
-     for (const sD of vD) cD.d.IncludesShadersStoreWGSL[sD.name] || (cD.d.IncludesShadersStoreWGSL[sD.name] = sD.shader);
+       defaultPixelShaderWGSL: () => ep
+     });
+     var EU = aU(44324),
+       cU = aU(56406),
+       XU = aU(56412),
+       dU = aU(56414);
+     const HU = "objectIdFunctions",
+       sU = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     EU.e.IncludesShadersStoreWGSL[HU] || (EU.e.IncludesShadersStoreWGSL[HU] = sU);
+     const hU = {
+         name: HU,
+         shader: sU
+       },
+       DU = "prePassDeclaration",
+       vU = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     EU.e.IncludesShadersStoreWGSL[DU] || (EU.e.IncludesShadersStoreWGSL[DU] = vU);
+ ... (177 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/395.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/395.js#L4)

```diff
-   56205: (DD, ED, aD) => {
+   56419: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/395.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/395.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimation",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
```

#### 3. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/395.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/395.js#L17-L19)

```diff
-   56154: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
+   67616: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdDecodePixelShaderWGSL: () => sU
```

#### 4. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/395.js#L21-L27) · [Before (L21-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/395.js#L21-L167)

```diff
-     var cD = aD(44113);
-     const mD = "bakedVertexAnimationDeclaration",
-       kD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56146: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "bonesDeclaration",
-       kD = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56419);
+     const XU = "rgbdDecodePixelShader",
+       dU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     EU.e.ShadersStoreWGSL[XU] || (EU.e.ShadersStoreWGSL[XU] = dU);
+     const HU = [cU.e];
+     for (const hU of HU) EU.e.IncludesShadersStoreWGSL[hU.name] || (EU.e.IncludesShadersStoreWGSL[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/396.js#L4)

```diff
-   56250: (DD, ED, aD) => {
+   56419: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/396.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/396.js#L6)

```diff
-       c: () => TD
+       e: () => dU
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "clipPlaneFragment",
-       kD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
```

#### 4. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/396.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/396.js#L17-L19)

```diff
-   56241: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD
+   67641: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdEncodePixelShaderWGSL: () => sU
```

#### 5. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/396.js#L21-L27) · [Before (L21-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/396.js#L21-L69)

```diff
-     var cD = aD(44113);
-     const mD = "clipPlaneFragmentDeclaration",
-       kD = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     cD.d.IncludesShadersStoreWGSL[mD] || (cD.d.IncludesShadersStoreWGSL[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
-     }
-   },
-   56252: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD
-     });
-     var cD = aD(44113);
-     const mD = "fogFragment",
-       kD = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56419);
+     const XU = "rgbdEncodePixelShader",
+       dU = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     EU.e.ShadersStoreWGSL[XU] || (EU.e.ShadersStoreWGSL[XU] = dU);
+     const HU = [cU.e];
+     for (const hU of HU) EU.e.IncludesShadersStoreWGSL[hU.name] || (EU.e.IncludesShadersStoreWGSL[hU.name] = hU.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/397.js#L4-L14) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/397.js#L4-L6)

```diff
-   56258: (DD, ED, aD) => {
-     function cD(DD) {
-       return Math.floor(DD / 8)
+   56485: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimation",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L16-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/397.js#L16-L27) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/397.js#L8-L10)

```diff
- 
-     function mD(DD) {
-       return 1 << DD % 8
+   },
+   56430: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimationDeclaration",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/397.js#L32) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/397.js#L13)

```diff
-       OptimizeIndices: () => TD
+       e: () => dU
```

#### 4. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L34-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/397.js#L34-L40) · [Before (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/397.js#L15-L30)

```diff
-     class kD {
-       constructor(DD) {
-         this.size = DD, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(DD) {
-         if (DD >= this.size) throw new RangeError("Bit index out of range");
-         const ED = cD(DD),
-           aD = mD(DD);
-         return 0 !== (this._byteArray[ED] & aD)
-       }
-       set(DD, ED) {
-         if (DD >= this.size) throw new RangeError("Bit index out of range");
-         const aD = cD(DD),
-           kD = mD(DD);
-         ED ? this._byteArray[aD] |= kD : this._byteArray[aD] &= ~kD
-       }
+     var EU = aU(44324);
+     const cU = "bonesDeclaration",
+       XU = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
```

#### 5. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L32-L63` → after: `L42-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L42-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/397.js#L42-L170) · [Before (L32-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/397.js#L32-L63)

```diff
- 
-     function TD(DD) {
-       const ED = [],
-         aD = DD.length / 3;
-       for (let kD = 0; kD < aD; kD++) ED.push([DD[3 * kD], DD[3 * kD + 1], DD[3 * kD + 2]]);
-       const cD = new Map;
-       for (let kD = 0; kD < ED.length; kD++) {
-         const DD = ED[kD];
-         for (const ED of DD) {
-           let DD = cD.get(ED);
-           DD || cD.set(ED, DD = []), DD.push(kD)
-         }
-       }
-       const mD = new kD(aD),
-         TD = [],
-         vD = DD => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   56479: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bonesVertex",
+       XU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56490: (UU, pU, aU) => {
+     aU.d(pU, {
+ ... (113 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/398.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/398.js#L4-L6)

```diff
-   66986: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       WorldCodeAiOutOfUsage: () => ND
+   56528: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
```

#### 2. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L74` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/398.js#L8-L11) · [Before (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/398.js#L8-L74)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
-       kD = aD.n(mD),
-       TD = aD(1522),
-       vD = aD(2012),
-       nD = aD(2935),
-       sD = aD(1642),
-       ID = aD(1450),
-       uD = aD(1911),
-       yD = aD(55819),
-       SD = aD(55817),
-       CD = aD(2062),
-       FD = aD(1456),
-       jD = aD(5435);
-     const VD = new class {
-       constructor() {
- ... (51 more removed lines; see GitHub link above)
+     var EU = aU(44324);
+     const cU = "clipPlaneFragment",
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
```

#### 3. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L76-L330` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/398.js#L13-L14) · [Before (L76-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/398.js#L76-L330)

```diff
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
-     };
- 
-     function AD(DD) {
-       let {
-         title: ED,
-         typedGems: aD,
-         usagePointsPerGem: mD,
-         topUp: nD,
-         extraButtons: sD,
-         onToppedUp: ID,
-         onNotEnoughGems: uD
-       } = DD;
-       const {
- ... (239 more removed lines; see GitHub link above)
+       name: cU,
+       shader: XU
```

#### 4. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L333` → after: `L17-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L17-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/398.js#L17-L74) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/398.js#L333)

```diff
-   66991: () => {}
+   56514: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "clipPlaneFragmentDeclaration",
+       XU = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56537: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/399.js#L4-L7) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/399.js#L4-L16)

```diff
-   66997: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       WorldCodeAiNotEnoughGems: () => yD
-     });
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(1522),
-       TD = aD(5435),
-       vD = aD(2012),
-       nD = aD(1877),
-       sD = aD(4904),
-       ID = (aD(66991), aD(1435));
-     const uD = "\0";
+   56543: (UU, pU, aU) => {
+     function EU(UU) {
+       return Math.floor(UU / 8)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L19-L64` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/399.js#L10) · [Before (L19-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/399.js#L19-L64)

```diff
-       let {
-         gems: ED,
-         onCancel: aD,
-         onGetGems: cD
-       } = DD;
-       const {
-         t: yD
-       } = (0, kD.H)(), SD = (0, TD.usePremiumCurrencyBalance)(), CD = yD("superBotXdTopUp:notEnoughCost", {
-         cost: `${uD}cost${uD}`,
-         balance: `${uD}balance${uD}`
-       });
-       return (0, ID.jsx)(nD.k, {
-         className: "WorldCodeAiNotEnoughGems",
-         title: "homePage:premiumCurrencyNotEnough",
-         subtitle: (0, ID.jsx)(ID.Fragment, {
-           children: CD.split(uD).map(((DD, aD) => aD % 2 === 0 ? DD : (0, ID.jsx)(sD.f, {
- ... (30 more removed lines; see GitHub link above)
+       return 1 << UU % 8
```

#### 3. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L66-L67` → after: `L12-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L12-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/399.js#L12-L65) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/399.js#L66-L67)

```diff
-   },
-   66991: () => {}
+     aU.d(pU, {
+       OptimizeIndices: () => dU
+     });
+     class XU {
+       constructor(UU) {
+         this.size = UU, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(UU) {
+         if (UU >= this.size) throw new RangeError("Bit index out of range");
+         const pU = EU(UU),
+           aU = cU(UU);
+         return 0 !== (this._byteArray[pU] & aU)
+       }
+       set(UU, pU) {
+         if (UU >= this.size) throw new RangeError("Bit index out of range");
+         const aU = EU(UU),
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/400.js#L4)

```diff
-   67196: (DD, ED, aD) => {
+   67424: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/400.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/400.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => TD
+       WorldCodeAiOutOfUsage: () => PU
```

#### 3. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L8-L11` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L8-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/400.js#L8-L78) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/400.js#L8-L11)

```diff
-     var cD = aD(44113);
-     const mD = "postprocessVertexShader",
-       kD = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     cD.d.ShadersStoreWGSL[mD] || (cD.d.ShadersStoreWGSL[mD] = kD);
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(1609),
+       HU = aU(2018),
+       sU = aU(2955),
+       hU = aU(1702),
+       DU = aU(1473),
+       vU = aU(1932),
+       AU = aU(56061),
+       nU = aU(56057),
+       MU = aU(2056),
+       KU = aU(1484),
+       VU = aU(5559);
+ 
+     function bU(UU) {
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L13-L14` → after: `L80-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L80-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/400.js#L80-L86) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/400.js#L13-L14)

```diff
-       name: mD,
-       shader: kD
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function lU(UU) {
+       return /^\d+$/.test(UU.trim()) ? Number(UU.trim()) : 0
```

#### 5. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L16` → after: `L88-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L88-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/400.js#L88-L337) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/400.js#L16)

```diff
-   }
+ 
+     function RU(UU) {
+       let {
+         title: pU,
+         typedGems: aU,
+         usagePointsPerGem: cU,
+         topUp: sU,
+         extraButtons: hU,
+         onToppedUp: DU,
+         onNotEnoughGems: vU
+       } = UU;
+       const {
+         t: AU
+       } = (0, dU.J)(), MU = (0, VU.usePremiumCurrencyBalance)(!0), KU = (0, EU.useRef)(null), [CU, rU] = (0, EU.useState)(null === aU ? null : String(aU)), RU = null !== CU && void 0 !== CU ? CU : String(bU(MU));
+       (0, EU.useEffect)((() => {
+         null === CU && null !== MU && null !== KU.current && (KU.current.value = RU, rU(RU))
+ ... (234 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/401.js#L4)

```diff
-   67203: (DD, ED, aD) => {
+   67438: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/401.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/401.js#L6)

```diff
-       postprocessVertexShader: () => TD
+       WorldCodeAiNotEnoughGems: () => AU
```

#### 3. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/401.js#L8-L64) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/401.js#L8-L14)

```diff
-     var cD = aD(44113);
-     const mD = "postprocessVertexShader",
-       kD = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     cD.d.ShadersStore[mD] || (cD.d.ShadersStore[mD] = kD);
-     const TD = {
-       name: mD,
-       shader: kD
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(1609),
+       dU = aU(5559),
+       HU = aU(2018),
+       sU = aU(1901),
+       hU = aU(5038),
+       DU = (aU(67429), aU(1455));
+     const vU = "\0";
+ 
+     function AU(UU) {
+       let {
+         gems: pU,
+         onCancel: aU,
+         onGetGems: EU
+       } = UU;
+ ... (41 more added lines; see GitHub link above)
```
