# Changed — Bundle Modifications Report (Part 008 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `8 / 87` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (96 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L409-L417` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L847-L849) · [Before (L409-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L409-L417)

```diff
-     function FG(VV, GV, FV) {
-       let {
-         key: kV
-       } = FV, iV = 0;
-       const lV = VV[kV],
-         fV = {},
-         KV = {};
-       for (let yV = 1; yV <= GV.length; yV++) KV[yV + iV] = lV[yV], fV[yV + iV] = !0, iV += eV(GV[yV - 1]);
-       VV[kV] = KV, VV[kV]._emit = fV, VV[kV]._multi = !0
+     function di(ii, ui) {
+       const Ui = "number" === typeof ii ? ii : "string" === typeof ii ? Number(ii.replace("px", "")) : NaN;
+       return Number.isFinite(Ui) && Ui > 0 ? Ui : ui
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L421-L449` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L853) · [Before (L421-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L421-L449)

```diff
-       ! function(VV) {
-         VV.scope && "object" === typeof VV.scope && null !== VV.scope && (VV.beginScope = VV.scope, delete VV.scope)
-       }(VV), "string" === typeof VV.beginScope && (VV.beginScope = {
-           _wrap: VV.beginScope
-         }), "string" === typeof VV.endScope && (VV.endScope = {
-           _wrap: VV.endScope
-         }),
-         function(VV) {
-           if (Array.isArray(VV.EX)) {
-             if (VV.skip || VV.excludeBegin || VV.returnBegin) throw hV("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), GG;
-             if ("object" !== typeof VV.beginScope || null === VV.beginScope) throw hV("beginScope must be object"), GG;
-             FG(VV, VV.EX, {
-               key: "beginScope"
-             }), VV.EX = YV(VV.EX, {
-               joinWith: ""
-             })
- ... (13 more removed lines; see GitHub link above)
+       return Yi(ii) ? ii : void 0
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L453-L458` → after: `L857-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L857-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L857-L875) · [Before (L453-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L453-L458)

```diff
-       function GV(GV, FV) {
-         return new RegExp(dV(GV), "m" + (VV.case_insensitive ? "i" : "") + (VV.unicodeRegex ? "u" : "") + (FV ? "g" : ""))
-       }
-       class FV {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
+       const ui = "number" === typeof ii ? vi.v[ii] : ii;
+       return "string" === typeof ui && Object.hasOwn(vi.m, ui) ? vi.m[ui] : void 0
+     }
+ 
+     function ti(ii, ui) {
+       return "string" === typeof ii ? ii : Yi(ii) ? "string" === typeof ii.translationKey ? ui.translate(ii.translationKey, ii.params).map((ii => "string" === typeof ii ? ii : ii.icon)).join("") : "string" === typeof ii.entityName ? ui.shownPlayerName(ii.entityName) : "" : void 0 … [truncated]
+     }
+ 
+     function Ti(ii, ui, Ui, ei) {
+       if (!Array.isArray(ii)) return [];
+       const Ri = [];
+       for (const vi of ii) {
+         var Wi, mi, li, Gi, Ii;
+         if (Yi(vi) && "chatTag" in vi) {
+           Ri.push({
+             kind: "rank",
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L460-L461` → after: `L877-L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L877-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L877-L886) · [Before (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L460-L461)

```diff
-         addRule(VV, GV) {
-           GV.position = this.position++, this.matchIndexes[this.matchAt] = GV, this.regexes.push([GV, VV]), this.matchAt += eV(VV) + 1
+         if (Yi(vi) && "icon" in vi && !("mainRGB" in vi)) {
+           const ii = si(vi.style);
+           Ri.push({
+             kind: "icon",
+             icon: String(vi.icon),
+             size: di(null === ii || void 0 === ii ? void 0 : ii.fontSize, Xi.DEFAULT_FONT_SIZE),
+             colour: (0, Si.Jc)(ii),
+             opacity: (0, Pi.k)(null === ii || void 0 === ii ? void 0 : ii.opacity)
+           });
+           continue
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L463-L468` → after: `L888-L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L888-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L888-L895) · [Before (L463-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L463-L468)

```diff
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const VV = this.regexes.map((VV => VV[1]));
-           this.matcherRe = GV(YV(VV, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
+         if (Yi(vi) && (0, Si.ac)(vi)) {
+           const ii = vi;
+           Ri.push({
+             kind: "bar",
+             bar: ii,
+             ...(0, Pi.x)(ii, ui)
+           });
+           continue
```

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L470-L476` → after: `L897-L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L897-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L897-L925) · [Before (L470-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L470-L476)

```diff
-         exec(VV) {
-           this.matcherRe.lastIndex = this.lastIndex;
-           const GV = this.matcherRe.exec(VV);
-           if (!GV) return null;
-           const FV = GV.findIndex(((VV, GV) => GV > 0 && void 0 !== VV)),
-             kV = this.matchIndexes[FV];
-           return GV.splice(0, FV), Object.assign(GV, kV)
+         let ii, Di;
+         Yi(vi) && (0, Si.$b)(vi) ? (ii = Ui.keyBindingText(String(vi.action)), Di = si(vi.style)) : Yi(vi) && "str" in vi ? (ii = vi.str, Di = si(vi.style)) : (ii = vi, Di = Yi(vi) && "entityName" in vi ? {
+           color: (0, Si.Jc)(si(vi.style))
+         } : void 0);
+         const Zi = di(null === (Wi = Di) || void 0 === Wi ? void 0 : Wi.fontSize, ui),
+           Qi = null !== (mi = (0, Si.Jc)(Di)) && void 0 !== mi ? mi : ei,
+           zi = {
+             fontWeight: null === (li = Di) || void 0 === li ? void 0 : li.fontWeight,
+             fontStyle: null === (Gi = Di) || void 0 === Gi ? void 0 : Gi.fontStyle
+           },
+           Oi = (0, Pi.k)(null === (Ii = Di) || void 0 === Ii ? void 0 : Ii.opacity);
+         if (Yi(ii) && "string" === typeof ii.translationKey) {
+           const ui = Ui.translate(ii.translationKey, ii.params);
+           if (ui.some((ii => "string" !== typeof ii))) {
+             for (const ii of ui) Ri.push("string" === typeof ii ? {
+               kind: "text",
+ ... (13 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L479-L546` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L936) · [Before (L479-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L479-L546)

```diff
-       class kV {
-         constructor() {
-           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
-         }
-         getMatcher(VV) {
-           if (this.multiRegexes[VV]) return this.multiRegexes[VV];
-           const GV = new FV;
-           return this.rules.slice(VV).forEach((VV => {
-             let [FV, kV] = VV;
-             return GV.addRule(FV, kV)
-           })), GV.compile(), this.multiRegexes[VV] = GV, GV
-         }
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
-         }
-         considerAll() {
- ... (52 more removed lines; see GitHub link above)
+       return Ri
```

#### 53. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L550` → after: `L940-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L940-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L940-L981) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L550)

```diff
-       return !!VV && (VV.endsWithParent || lG(VV.starts))
+       return void 0 !== ii && "rank" !== ii.kind
+     }
+ 
+     function gi(ii, ui) {
+       const Ui = qi(ii),
+         ei = qi(ui);
+       return void 0 === ii && !ei || !Ui && void 0 === ui ? 0 : Ui !== ei ? .5 * Xi.HORIZONTAL_PADDING : 0
+     }
+ 
+     function ri(ii) {
+       return "bar" === ii.kind ? ii.height : "rank" === ii.kind ? Xi.DEFAULT_FONT_SIZE : ii.size
+     }
+ 
+     function ki(ii, ui, Ui) {
+       return "icon" === ii.kind ? ii.size : "bar" === ii.kind ? ii.width : "rank" === ii.kind ? ii.rank.icon === vi.q ? Di.c + Xi.HORIZONTAL_PADDING : function(ii, ui) {
+         const Ui = ui.rankIcon(ii.rank.icon);
+ ... (26 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L552-L554` → after: `L983-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L983-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L983-L988) · [Before (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L552-L554)

```diff
-     class fG extends Error {
-       constructor(VV, GV) {
-         super(VV), this.name = "HTMLInjectionError", this.html = GV
+ 
+     function ni(ii, ui, Ui, ei, Ri, Wi, mi) {
+       ui += gi(void 0, ii[0]);
+       for (let li = 0; li < ii.length; li++) {
+         const Gi = Vi(ii[li], ui, Ui, ei, Ri, Wi, mi);
+         ui += 0 === Gi ? 0 : Gi + gi(ii[li], ii[li + 1])
```

#### 55. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L557-L583` → after: `L991-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L991-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L991-L1005) · [Before (L557-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L557-L583)

```diff
-     const KG = kV,
-       yG = iV,
-       IG = Symbol("nomatch"),
-       dG = function(VV) {
-         const kV = Object.create(null),
-           iV = Object.create(null),
-           lV = [];
-         let fV = !0;
-         const KV = "Could not find the language '{}', did you forget to load/include a language module?",
-           yV = {
-             disableAutodetect: !0,
-             name: "Plain text",
-             contains: []
-           };
-         let dV = {
-           ignoreUnescapedHTML: !1,
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Vi(ii, ui, Ui, ei, Ri, Wi, mi, li) {
+       var Gi;
+       if ("icon" === ii.kind) {
+         var Ii;
+         const ei = Ui + Xi.VERTICAL_PADDING / 2,
+           li = null !== (Ii = ii.opacity) && void 0 !== Ii ? Ii : 1,
+           Gi = (0, Zi.f)(ii.icon);
+         var Si;
+         if (Gi) return Ei(Gi, ui, ei, ii.size, null !== (Si = ii.colour) && void 0 !== Si ? Si : "white", li, Ri), ii.size;
+         if ((0, Zi.n)(ii.icon, Wi.isItemName)) {
+           const Ui = Wi.rankIcon(ii.icon);
+           var Yi;
+           if (Ui) Ei(Ui, ui, ei, ii.size, null !== (Yi = ii.colour) && void 0 !== Yi ? Yi : "white", li, Ri);
+           return ii.size
```

#### 56. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L586-L596` → after: `L1057-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1057-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1057-L1063) · [Before (L586-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L586-L596)

```diff
-         function gV(VV, GV, FV) {
-           let kV = "",
-             iV = "";
-           "object" === typeof GV ? (kV = VV, FV = GV.ignoreIllegals, iV = GV.language) : (VG("10.7.0", "highlight(lang, code, ...args) has been deprecated."), VG("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), iV … [truncated]
-           const lV = {
-             code: kV,
-             language: iV
-           };
-           cV("before:highlight", lV);
-           const fV = lV.result ? lV.result : YV(lV.language, lV.code, FV);
-           return fV.code = lV.code, cV("after:highlight", fV), fV
+     function Hi(ii, ui) {
+       for (const {
+           image: Ui,
+           x: ei,
+           y: Ri,
+           size: Wi,
+           opacity: mi
```

#### 57. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L599-L600` → after: `L1070-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1070-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1070-L1075) · [Before (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L599-L600)

```diff
-         function YV(VV, GV, iV, lV) {
-           const yV = Object.create(null);
+     function Ei(ii, ui, Ui, ei, Ri, Wi, mi) {
+       const li = ei / Math.max(ii.width, ii.height);
+       (0, Pi.C)(mi, Wi, (() => {
+         fi(mi, new Path2D(ii.path), ui + (ei - ii.width * li) / 2, Ui + (ei - ii.height * li) / 2, li, Ri, "black")
+       }))
+     }
```

#### 58. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L602-L617` → after: `L1077-L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1077-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1077-L1105) · [Before (L602-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L602-L617)

```diff
-           function IV() {
-             if (!cV.keywords) return void aV.addText(BV);
-             let VV = 0;
-             cV.keywordPatternRe.lastIndex = 0;
-             let GV = cV.keywordPatternRe.exec(BV),
-               FV = "";
-             for (; GV;) {
-               FV += BV.substring(VV, GV.index);
-               const iV = tV.case_insensitive ? GV[0].toLowerCase() : GV[0],
-                 lV = (kV = iV, cV.keywords[kV]);
-               if (lV) {
-                 const [VV, kV] = lV;
-                 if (aV.addText(FV), FV = "", yV[iV] = (yV[iV] || 0) + 1, yV[iV] <= 7 && (mV += kV), VV.startsWith("_")) FV += GV[0];
-                 else {
-                   const FV = tV.classNameAliases[VV] || VV;
-                   MV(GV[0], FV)
+     function fi(ii, ui, Ui, ei, Ri, Wi, mi) {
+       const li = Xi.TEXT_SHADOW_WIDTH;
+       for (const Gi of [-1, 1])
+         for (const Wi of [-1, 1]) Ni(ii, ui, Ui + li * Gi, ei + li * Wi, Ri, mi);
+       Ni(ii, ui, Ui, ei, Ri, Wi)
+     }
+ 
+     function Ni(ii, ui, Ui, ei, Ri, Wi) {
+       ii.save(), ii.translate(Ui, ei), ii.scale(Ri, Ri), ii.fillStyle = Wi, ii.fill(ui), ii.restore()
+     }
+ 
+     function yi(ii, ui, Ui) {
+       const ei = "object" === typeof ii && null !== ii ? ii : {},
+         Ri = function(ii, ui, Ui) {
+           if (!Array.isArray(ii) || 0 === ii.length) return [];
+           const ei = [{
+ ... (13 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L619-L620` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1107-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1107-L1108) · [Before (L619-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L619-L620)

```diff
-               } else FV += GV[0];
-               VV = cV.keywordPatternRe.lastIndex, GV = cV.keywordPatternRe.exec(BV)
+               });
+               continue
```

#### 60. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L622-L635` → after: `L1110-L1129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1110-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1110-L1129) · [Before (L622-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L622-L635)

```diff
-             var kV;
-             FV += BV.substring(VV), aV.addText(FV)
-           }
- 
-           function XV() {
-             null != cV.subLanguage ? function() {
-               if ("" === BV) return;
-               let VV = null;
-               if ("string" === typeof cV.subLanguage) {
-                 if (!kV[cV.subLanguage]) return void aV.addText(BV);
-                 VV = YV(cV.subLanguage, BV, !0, pV[cV.subLanguage]), pV[cV.subLanguage] = VV._top
-               } else VV = wV(BV, cV.subLanguage.length ? cV.subLanguage : null);
-               cV.relevance > 0 && (mV += VV.relevance), aV.__addSublanguage(VV._emitter, VV.language)
-             }() : IV(), BV = ""
+             if (0 === Wi.text.length) continue;
+             const ii = ei[ei.length - 1].items.reduce(((ii, ui) => ii + ("text" === ui.content.kind ? Gi(ui.content.text) : ui.chars)), 0);
+             Ii(Wi.text, ii).forEach(((ii, ui) => {
+               ui > 0 && ei.push({
+                 width: 0,
+                 height: 0,
+                 y: 0,
+                 items: []
+               }), ii.length > 0 && ei[ei.length - 1].items.push({
+                 content: {
+                   ...Wi,
+                   text: ii
+                 },
+                 chars: ii.length,
+                 size: {
+                   x: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L637-L639` → after: `L1131-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1131-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1131-L1141) · [Before (L637-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L637-L639)

```diff
- 
-           function MV(VV, GV) {
-             "" !== VV && (aV.startScope(GV), aV.addText(VV), aV.endScope())
+           let Ri = Xi.VERTICAL_PADDING / 2;
+           for (const Wi of ei) {
+             if (0 === Wi.items.length) continue;
+             const {
+               width: ii,
+               height: ei,
+               sizes: mi
+             } = ji(Wi.items.map((ii => ii.content)), ui, Ui);
+             Wi.items.forEach(((ii, ui) => {
+               ii.size = mi[ui]
+             })), Wi.width = ii, Wi.height = ei, Wi.y = Ri, Ri += ei + Xi.LINE_SPACING
```

#### 62. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L641-L648` → after: `L1143-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1143-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1143-L1169) · [Before (L641-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L641-L648)

```diff
- 
-           function LV(VV, GV) {
-             let FV = 1;
-             const kV = GV.length - 1;
-             for (; FV <= kV;) {
-               if (!VV._emit[FV]) {
-                 FV++;
-                 continue
+           return ei
+         }(ei.content, ui, Ui);
+       let Wi = 0,
+         mi = Xi.VERTICAL_PADDING,
+         li = 0;
+       for (const Gi of Ri) {
+         Wi = Math.max(Wi, Gi.width + 2 * Xi.HORIZONTAL_PADDING), mi += Gi.height + Xi.LINE_SPACING;
+         for (const ii of Gi.items) li += ii.chars
+       }
+       const vi = "string" === typeof ei.backgroundColor ? ei.backgroundColor : "#22283b";
+       return {
+         width: Wi,
+         height: mi,
+         chars: li,
+         draw: (ii, ui) => {
+           const ei = [];
+ ... (11 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L656-L662` → after: `L1199-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1199-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1199-L1202) · [Before (L656-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L656-L662)

```diff
-           function jV(VV, GV) {
-             return VV.scope && "string" === typeof VV.scope && aV.openNode(tV.classNameAliases[VV.scope] || VV.scope), VV.beginScope && (VV.beginScope._wrap ? (MV(BV, tV.classNameAliases[VV.beginScope._wrap] || VV.beginScope._wrap), BV = "") : VV.beginScope._multi && (LV(VV.begin … [truncated]
-               parent: {
-                 value: cV
-               }
-             }), cV
-           }
+     function Ci(ii) {
+       return "object" !== typeof ii || null === ii || Array.isArray(ii) ? void 0 : ii
+     }
+     const iu = new Set(Ki.d);
```

#### 64. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L664-L680` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1204-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1204-L1206) · [Before (L664-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L664-L680)

```diff
-           function RV(VV, GV, kV) {
-             let iV = function(VV, GV) {
-               const FV = VV && VV.exec(GV);
-               return FV && 0 === FV.index
-             }(VV.endRe, kV);
-             if (iV) {
-               if (VV["on:end"]) {
-                 const kV = new FV(VV);
-                 VV["on:end"](GV, kV), kV.isMatchIgnored && (iV = !1)
-               }
-               if (iV) {
-                 for (; VV.endsParent && VV.parent;) VV = VV.parent;
-                 return VV
-               }
-             }
-             if (VV.endsWithParent) return RV(VV.parent, GV, kV)
- ... (1 more removed lines; see GitHub link above)
+     function uu(ii, ui) {
+       return "string" === typeof ii ? di(ii, ui) : ui
+     }
```

#### 65. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L682-L684` → after: `L1208-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1208-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1208-L1216) · [Before (L682-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L682-L684)

```diff
-           function eV(VV) {
-             return 0 === cV.matcher.regexIndex ? (BV += VV[0], 1) : (UV = !0, 0)
-           }
+     function Uu(ii) {
+       return uu(ii.width, Ai)
+     }
+ 
+     function eu(ii, ui) {
+       var Ui;
+       const ei = null !== (Ui = ii.applyTo) && void 0 !== Ui ? Ui : "both";
+       return "both" === ei || ei === ui
+     }
```

#### 66. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L686-L696` → after: `L1218-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1218-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1218-L1312) · [Before (L686-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L686-L696)

```diff
-           function gV(VV) {
-             const FV = VV[0],
-               kV = GV.substring(VV.index),
-               iV = RV(cV, VV, kV);
-             if (!iV) return IG;
-             const lV = cV;
-             cV.endScope && cV.endScope._wrap ? (XV(), MV(FV, cV.endScope._wrap)) : cV.endScope && cV.endScope._multi ? (XV(), LV(cV.endScope, VV)) : lV.skip ? BV += FV : (lV.returnEnd || lV.excludeEnd || (BV += FV), XV(), lV.excludeEnd && (BV = FV));
-             do {
-               cV.scope && aV.closeNode(), cV.skip || cV.subLanguage || (mV += cV.relevance), cV = cV.parent
-             } while (cV !== iV.parent);
-             return iV.starts && jV(iV.starts, VV), lV.returnEnd ? 0 : FV.length
+     function Ru(ii) {
+       const ui = Uu(ii);
+       return "glow" === ii.style ? ui * Mi : Math.ceil(ui / 2) + 1
+     }
+ 
+     function Wu(ii, ui, Ui) {
+       var ei, Ri;
+       const Wi = null !== (ei = Ci(ii.info)) && void 0 !== ei ? ei : {},
+         mi = "string" === typeof ii.name ? ii.name : "",
+         li = Wi.subtitle;
+       if (Array.isArray(Wi.content) && 0 === Wi.content.length && !(Array.isArray(li) && li.length > 0)) return null;
+       const Gi = "number" === typeof ii.hideNameSeed ? ii.hideNameSeed : null,
+         Ii = "" === mi || !0 === ii.mesh ? mi : (0, ci.e)(mi, !Ui.canSeeRealPlayerNames, Gi);
+       if (!Ii && !Wi.content) return null;
+       const Si = "string" === typeof ii.colour ? ii.colour : "default",
+         Di = Object.hasOwn(vi.t, Si) ? vi.t[Si] : void 0,
+ ... (79 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L698-L721` → after: `L1314-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1314-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1314-L1327) · [Before (L698-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L698-L721)

```diff
-           let oV = {};
- 
-           function OV(kV, lV) {
-             const KV = lV && lV[0];
-             if (BV += kV, null == KV) return XV(), 0;
-             if ("EX" === oV.type && "end" === lV.type && oV.index === lV.index && "" === KV) {
-               if (BV += GV.slice(lV.index, lV.index + 1), !fV) {
-                 const GV = new Error(`0 width match regex (${VV})`);
-                 throw GV.languageName = VV, GV.badRule = oV.rule, GV
-               }
-               return 1
-             }
-             if (oV = lV, "EX" === lV.type) return function(VV) {
-               const GV = VV[0],
-                 kV = VV.rule,
-                 iV = new FV(kV),
- ... (8 more removed lines; see GitHub link above)
+           let Ri = null;
+           if (null !== ri) {
+             const ui = lu - Ni - yi;
+             null !== ti && void 0 !== ti && ti.backgroundColour && (ii.fillStyle = ti.backgroundColour, ii.fillRect(Su, ui, vu, Ni)), ii.fillStyle = function(ii, ui) {
+               const Ui = null === ii || void 0 === ii ? void 0 : ii.foregroundColour;
+               if ("string" === typeof Ui) return Ui;
+               const ei = [...Array.isArray(Ui) && Ui.length > 0 ? Ui : wi].sort(((ii, ui) => ii.healthFraction - ui.healthFraction)),
+                 Ri = ei.find((ii => ui <= ii.healthFraction));
+               return (null !== Ri && void 0 !== Ri ? Ri : ei[ei.length - 1]).colour
+             }(ti, ri), ii.fillRect(Su, ui, Math.round(vu * ri), Ni), Ri = {
+               x: Su,
+               y: ui,
+               width: vu,
+               height: Ni
```

#### 68. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L723-L725` → after: `L1329-L1419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1329-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1329-L1419) · [Before (L723-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L723-L725)

```diff
-             if ("end" === lV.type) {
-               const VV = gV(lV);
-               if (VV !== IG) return VV
+           }
+           if (qi) {
+             const ui = [];
+             eu(qi, "nametag") && ui.push({
+               x: Su,
+               y: Pu,
+               width: vu,
+               height: ki.height + (si ? Vi.height : 0)
+             }), Ri && eu(qi, "healthbar") && ui.push(Ri), ui.length > 0 && function(ii, ui, Ui) {
+               const ei = Uu(ui),
+                 Ri = ei / 2,
+                 Wi = ii => ii.width > 0 && ii.height > 0,
+                 mi = Ui.map((ii => ({
+                   x: ii.x + Ri,
+                   y: ii.y + Ri,
+                   width: ii.width - ei,
+ ... (75 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L727-L729` → after: `L1421-L1444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1421-L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1421-L1444) · [Before (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L727-L729)

```diff
-             if ("illegal" === lV.type && "" === KV) return BV += "\n", 1;
-             if (CV > 1e5 && CV > 3 * lV.index) {
-               throw new Error("potential infinite loop, way more iterations than matches")
+             return null
+           }(ii, [Pi, ...Di], vi);
+           Xi !== Pi && function(ii, ui, ei) {
+             Iu || (Iu = !0, Promise.resolve().then((() => Ui(1612))).then((Ui => {
+               let {
+                 rY: Ri
+               } = Ui;
+               Ri(new Error("A canvas didn't take canvasTxt's font"), {
+                 font: ii,
+                 OS: ui,
+                 drawnWith: null !== ei && void 0 !== ei ? ei : "the kept font, scaled"
+               })
+             })).catch((() => {})))
+           }(Pi, Zi, Xi);
+           const Qi = lu(ii.font);
+           if (null === Xi && null !== Qi && Qi > 0) {
+ ... (8 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L733-L751` → after: `L1447-L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1447-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1447-L1463) · [Before (L733-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L733-L751)

```diff
-           const tV = qV(VV);
-           if (!tV) throw hV(KV.replace("{}", VV)), new Error('Unknown language: "' + VV + '"');
-           const AV = iG(tV);
-           let TV = "",
-             cV = lV || AV;
-           const pV = {},
-             aV = new dV.__emitter(dV);
-           ! function() {
-             const VV = [];
-             for (let GV = cV; GV !== tV; GV = GV.parent) GV.scope && VV.unshift(GV.scope);
-             VV.forEach((VV => aV.openNode(VV)))
-           }();
-           let BV = "",
-             mV = 0,
-             DV = 0,
-             CV = 0,
- ... (3 more removed lines; see GitHub link above)
+           return this.drawLines(ii, ui, ei, Ri, Wi, mi, vi)
+         },
+         drawLines: function(ii, ui, Ui, ei, Ri, Wi, mi) {
+           const li = Ui + Ri,
+             Gi = ei + Wi;
+           let Ii, vi = ei + Wi / 2 + mi / 2;
+           "right" === this.align ? (Ii = li, ii.textAlign = "right") : "left" === this.align ? (Ii = Ui, ii.textAlign = "left") : (Ii = Ui + Ri / 2, ii.textAlign = "center");
+           for (const Yi of ui) {
+             ii.measureText(Yi).width >= Ri && (ui = ui.replace(Yi, ""))
+           }
+           ui = (0, mu.S)(ui);
+           const Si = [],
+             Pi = ui.split("\n"),
+             Di = this.justify ? ii.measureText("\u200a").width : 0;
+           Pi.forEach((ui => {
+             let Ui = ii.measureText(ui).width;
+ ... (1 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L753-L758` → after: `L1465-L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1465-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1465-L1477) · [Before (L753-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L753-L758)

```diff
-               for (cV.matcher.considerAll();;) {
-                 CV++, UV ? UV = !1 : cV.matcher.considerAll(), cV.matcher.lastIndex = DV;
-                 const VV = cV.matcher.exec(GV);
-                 if (!VV) break;
-                 const FV = OV(GV.substring(DV, VV.index), VV);
-                 DV = VV.index + FV
+               let ei = ui;
+               const Wi = Ri;
+               let mi, li, Gi;
+               for (Ui = ii.measureText(ei).width; Ui > Wi;) {
+                 for (mi = 0, li = 0, Gi = ""; li < Wi;) mi++, Gi = ei.substr(0, mi), li = ii.measureText(Gi).width;
+                 mi--, Gi = Gi.substr(0, mi);
+                 const ui = mi;
+                 if (" " !== ei.substr(mi, 1)) {
+                   for (;
+                     " " !== ei.substr(mi, 1) && 0 !== mi;) mi--;
+                   0 === mi && (mi = ui), Gi = ei.substr(0, mi)
+                 }
+                 Gi = this.justify ? this.justifyLine(ii, Gi, Di, "\u200a", Ri) : Gi, ei = ei.substr(mi), Ui = ii.measureText(ei).width, Si.push(Gi)
```

#### 72. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L760` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1479) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L760)

```diff
-               OV(GV.substring(DV))
+               Ui > 0 && Si.push(ei)
```

#### 73. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L762-L794` → after: `L1481-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1481-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1481-L1490) · [Before (L762-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L762-L794)

```diff
-             return aV.finalize(), TV = aV.toHTML(), {
-               language: VV,
-               value: TV,
-               relevance: mV,
-               illegal: !1,
-               _emitter: aV,
-               _top: cV
-             }
-           } catch (JV) {
-             if (JV.message && JV.message.includes("Illegal")) return {
-               language: VV,
-               value: KG(GV),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: JV.message,
- ... (17 more removed lines; see GitHub link above)
+           }));
+           const Zi = this.lineHeight ? this.lineHeight : this.getTextHeight(ii, ui),
+             Xi = Zi * (Si.length - 1),
+             Qi = Xi / 2;
+           let zi = ei;
+           "top" === this.vAlign ? vi = ei + mi : "bottom" === this.vAlign ? (vi = Gi - Xi, zi = Gi) : (zi = ei + Wi / 2, vi -= Qi), Si.forEach((ui => {
+             ui = ui.trim(), ii.fillText(ui, Ii, vi), vi += Zi
+           })), this.debug && (ii.lineWidth = 3, ii.strokeStyle = "#00909e", ii.strokeRect(Ui, ei, Ri, Wi), ii.lineWidth = 2, ii.strokeStyle = "#f6d743", ii.beginPath(), ii.moveTo(Ii, ei), ii.lineTo(Ii, Gi), ii.stroke(), ii.strokeStyle = "#ff6363", ii.beginPath(), ii.moveTo(Ui, zi … [truncated]
+           return {
+             height: Xi + Zi
```

#### 74. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L798-L822` → after: `L1543-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1543-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1543-L1564) · [Before (L798-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L798-L822)

```diff
-         function wV(VV, GV) {
-           GV = GV || dV.languages || Object.keys(kV);
-           const FV = function(VV) {
-               const GV = {
-                 value: KG(VV),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: yV,
-                 _emitter: new dV.__emitter(dV)
-               };
-               return GV._emitter.addText(VV), GV
-             }(VV),
-             iV = GV.filter(qV).filter(TV).map((GV => YV(GV, VV, !1)));
-           iV.unshift(FV);
-           const lV = iV.sort(((VV, GV) => {
-               if (VV.relevance !== GV.relevance) return GV.relevance - VV.relevance;
- ... (9 more removed lines; see GitHub link above)
+     function nu(ii, ui) {
+       const Ui = ju.encode(JSON.stringify(ui)),
+         ei = new Uint8Array(Ui.length + 1);
+       return ei[0] = ii, ei.set(Ui, 1), ei
+     }
+     const Vu = {
+         name: "Ag",
+         info: null,
+         colour: "default",
+         ranks: [],
+         effects: [],
+         health: .5,
+         jv: null,
+         hideNameSeed: null
+       },
+       Hu = [nu(zu.b.Nametag, Vu), nu(zu.b.Nametag, {
+ ... (6 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L825-L843` → after: `L1580-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1580-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1580-L1625) · [Before (L825-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L825-L843)

```diff
-         function oV(VV) {
-           let GV = null;
-           const FV = function(VV) {
-             let GV = VV.className + " ";
-             GV += VV.parentNode ? VV.parentNode.className : "";
-             const FV = dV.languageDetectRe.exec(GV);
-             if (FV) {
-               const GV = qV(FV[1]);
-               return GV || (QV(KV.replace("{}", FV[1])), QV("Falling back to no-highlight mode for this block.", VV)), GV ? FV[1] : "no-highlight"
-             }
-             return GV.split(/\s+/).find((VV => eV(VV) || qV(VV)))
-           }(VV);
-           if (eV(FV)) return;
-           if (cV("before:highlightElement", {
-               el: VV,
-               language: FV
- ... (3 more removed lines; see GitHub link above)
+     function Eu(ii) {
+       Qu.g.load().then((() => {
+         if (ii()) return;
+         const ui = "undefined" === typeof document ? (0, mi.h)(1, 1, {
+           willReadFrequently: !0
+         }) : document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         });
+         var Ui;
+         ui && (Ui = ui.canvas, Hu.map((ii => xu(ii, Ui))))
+       }))
+     }
+     let fu = Qu.r;
+ 
+     function Nu() {
+       gu.clear(), ru.clear()
+ ... (30 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L846-L866` → after: `L1650-L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1650-L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1650-L1659) · [Before (L846-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L846-L866)

```diff
-           const kV = GV.textContent,
-             lV = FV ? gV(kV, {
-               language: FV,
-               ignoreIllegals: !0
-             }) : wV(kV);
-           VV.innerHTML = lV.value, VV.dataset.highlighted = "yes",
-             function(VV, GV, FV) {
-               const kV = GV && iV[GV] || FV;
-               VV.classList.add("hljs"), VV.classList.add(`language-${kV}`)
-             }(VV, FV, lV.language), VV.result = {
-               language: lV.language,
-               re: lV.relevance,
-               relevance: lV.relevance
-             }, lV.secondBest && (VV.secondBest = {
-               language: lV.secondBest.language,
-               relevance: lV.secondBest.relevance
- ... (5 more removed lines; see GitHub link above)
+         li || (Gi = (0, ei.r)(Gi, Si, Wi, mi), Di = (0, ei.v)(Wi, mi), Zi = Math.min(Su, Pu / Math.max(Di.width, Di.height)));
+         const Xi = Math.round(Zi * Di.width),
+           Qi = Math.round(Zi * Di.height),
+           zi = Zi / Su;
+         return {
+           width: Xi,
+           height: Qi,
+           draw: ii => {
+             vu.fontSize = Pi * zi, vu.fontWeight = "bold", vu.font = "'Jetbrains Mono', monospace", vu.drawText(ii, Gi, 0, (-10 - 7 * Si) * zi, Xi, Qi)
+           }
```

#### 77. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L868-L874` → after: `L1661-L1681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1661-L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1661-L1681) · [Before (L868-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L868-L874)

```diff
-         let OV = !1;
- 
-         function tV() {
-           if ("loading" === document.readyState) return OV || window.addEventListener("DOMContentLoaded", (function() {
-             tV()
-           }), !1), void(OV = !0);
-           document.querySelectorAll(dV.cssSelector).forEach(oV)
+       }(JSON.parse(ui), qu);
+       if (ii === zu.b.Leaderboard) return function(ii, ui, Ui) {
+         var ei;
+         const Ri = (0, Zu.n)(ii.opts, Xu),
+           Wi = (0, Zu.i)(Ri, Ui),
+           mi = {
+             top: (0, Zu.j)(Ri, (0, Zu.q)(ii.top)),
+             around: null !== (ei = ii.around) && void 0 !== ei ? ei : null,
+             showPlayerText: ui.canSeePlayerWrittenText,
+             localPlayerDbId: ui.localPlayerDbId
+           };
+         return {
+           width: Wi.pixelWidth,
+           height: Wi.pixelHeight,
+           draw: ii => {
+             const {
+ ... (5 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L877-L879` → after: `L1687-L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1687-L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1687-L1690) · [Before (L877-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L877-L879)

```diff
-         function qV(VV) {
-           return VV = (VV || "").toLowerCase(), kV[VV] || kV[iV[VV]]
-         }
+     function ou(ii, ui) {
+       ku < su && (ku++, console.warn(`[bloxd-wasm-client] ${ii}`, ui))
+     }
+     const Fu = 2 ** Math.floor(Math.log2(Yu));
```

#### 79. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L881-L887` → after: `L1692-L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1692-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1692-L1709) · [Before (L881-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L881-L887)

```diff
-         function AV(VV, GV) {
-           let {
-             languageName: FV
-           } = GV;
-           "string" === typeof VV && (VV = [VV]), VV.forEach((VV => {
-             iV[VV.toLowerCase()] = FV
-           }))
+     function xu(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (ii.length < 2) return [0, 0];
+         const Gi = (0, mi.e)(ui);
+         if (!Gi) return [0, 0];
+         const Ii = fu();
+         Ii !== hu && (hu = Ii, Nu());
+         const [vi] = ii, Si = Tu.decode(ii.subarray(1));
+         vi !== zu.b.Board && vi !== zu.b.Leaderboard || (qu.boardDrawn(Si, vi === zu.b.Leaderboard), qu.canSeePlayerWrittenText && qu.glyphsShown(Si));
+         const Pi = vi === zu.b.Leaderboard && (0, Wi.q)("boards") ? performance.now() : null;
+         let Di;
+         Gi.save();
+         try {
+           Di = cu(vi, Si, Gi)
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L889-L892` → after: `L1711-L1729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1711-L1729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1711-L1729) · [Before (L889-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L889-L892)

```diff
- 
-         function TV(VV) {
-           const GV = qV(VV);
-           return GV && !GV.disableAutodetect
+         if (null === Di || !(Di.width > 0 && Di.height > 0)) return [0, 0];
+         const Zi = Math.min(1, Yu / Di.width, Yu / Di.height),
+           Xi = ii => ei ? function(ii) {
+             const ui = 2 ** Math.ceil(Math.log2(ii));
+             return Math.min(Fu, ui - ii > ii - ui / 2 ? ui / 2 : ui)
+           }(ii) : Math.min(Yu, Math.ceil(ii * Zi)),
+           [Qi, zi] = [Xi(Di.width), Xi(Di.height)];
+         ! function(ii, ui, Ui, ei, Ri) {
+           const Wi = Math.max(ii.width, Ui),
+             mi = Math.max(ii.height, ei),
+             li = Ri || Wi * mi > Math.max(Ou * Ui * ei, tu),
+             [Gi, Ii] = li ? [Ui, ei] : [Wi, mi];
+           Gi === ii.width && Ii === ii.height ? ui.clearRect(0, 0, Gi, Ii) : (ii.width = Gi, ii.height = Ii)
+         }(ui, Gi, Qi, zi, Ui), Gi.save();
+         try {
+           const [ii, ui] = ei ? [Qi / Di.width, zi / Di.height] : [Zi, Zi];
+ ... (3 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L894-L899` → after: `L1731-L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1731-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1731-L1734) · [Before (L894-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L894-L899)

```diff
- 
-         function cV(VV, GV) {
-           const FV = VV;
-           lV.forEach((function(VV) {
-             VV[FV] && VV[FV](GV)
-           }))
+         if (null !== Pi) try {
+           (0, Ri.o)(Si, Qi, zi, performance.now() - Pi)
+         } catch (li) {
+           ou("could not count a leaderboard raster", li)
```

#### 82. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L901-L972` → after: `L1736-L1744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1736-L1744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1736-L1744) · [Before (L901-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L901-L972)

```diff
-         Object.assign(VV, {
-           highlight: gV,
-           highlightAuto: wV,
-           highlightAll: tV,
-           highlightElement: oV,
-           highlightBlock: function(VV) {
-             return VG("10.7.0", "highlightBlock will be removed entirely in v12.0"), VG("10.7.0", "Please use highlightElement now."), oV(VV)
-           },
-           configure: function(VV) {
-             dV = yG(dV, VV)
-           },
-           initHighlighting: () => {
-             tV(), VG("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             tV(), VG("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (56 more removed lines; see GitHub link above)
+         return [Qi, zi]
+       } catch (li) {
+         ou("could not raster a text plane", li);
+         try {
+           ui.width = 1
+         } catch {}
+         return [0, 0]
+       }
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L974` → after: `L1746-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1746-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1746-L1756) · [Before (L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L974)

```diff
-   7763: (VV, GV, FV) => {
+   9990: (ii, ui, Ui) => {
+     function ei(ii) {
+       let ui = Wi[ii];
+       const Ui = ii.split(" ");
+       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
+         const ii = Ui.join(" "),
+           ei = Ri[ii];
+         ei && (ui = ei)
+       }
+       return ui
+     }
```

#### 84. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L976` → after: `L1758-L1759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1758-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1758-L1759) · [Before (L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L976)

```diff
-       c: () => kV
+       d: () => Wi,
+       f: () => ei
```

#### 85. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L978` → after: `L1761-L1785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1761-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1761-L1785) · [Before (L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L978)

```diff
-     const kV = FV(7767)
+     const Ri = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L980` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1787) · [Before (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L980)

```diff
-   7769: (VV, GV, FV) => {
+   41708: (ii, ui, Ui) => {
```

#### 87. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L982` → after: `L1789-L1802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1789-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1789-L1802) · [Before (L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L982)

```diff
-       d: () => XV
+       B: () => zi,
+       F: () => Yi,
+       J: () => Oi,
+       c: () => Ri,
+       e: () => Zi,
+       i: () => mi,
+       k: () => Xi,
+       o: () => si,
+       r: () => Pi,
+       s: () => ti,
+       u: () => Wi,
+       v: () => vi,
+       w: () => Si,
+       x: () => di
```

#### 88. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L984-L991` → after: `L1804-L1820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1804-L1820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1804-L1820) · [Before (L984-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L984-L991)

```diff
-     const kV = "[A-Za-z$_][0-9A-Za-z$_]*",
-       iV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       lV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       fV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       KV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       yV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       IV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       dV = [].concat(yV, fV, KV);
+     var ei = Ui(2573);
+     const Ri = [{
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
+     }, {
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
+     }, {
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L994-L1217` → after: `L1823-L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1823-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1823-L1837) · [Before (L994-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L994-L1217)

```diff
-       const GV = VV.regex,
-         FV = kV,
-         XV = "<>",
-         MV = "</>",
-         LV = {
-           EX: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (VV, GV) => {
-             const FV = VV[0].length + VV.index,
-               kV = VV.input[FV];
-             if ("<" === kV || "," === kV) return void GV.ignoreMatch();
-             let iV;
-             ">" === kV && (((VV, GV) => {
-               let {
-                 after: FV
-               } = GV;
- ... (208 more removed lines; see GitHub link above)
+       return (0, ei.p)(ii.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function mi(ii, ui) {
+       const {
+         numLines: Ui,
+         charsPerLine: ei
+       } = Ri[ui];
+       return Ti(ii, Ui, ei, !1)
+     }
+     const li = 7 / 8,
+       Gi = .25,
+       Ii = 8;
+ 
+     function vi(ii, ui) {
```

#### 90. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1219-L1322` → after: `L1839-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1839-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1839-L1852) · [Before (L1219-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1219-L1322)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: jV,
-         exports: {
-           PARAMS_CONTAINS: pV,
-           CLASS_REFERENCE: mV
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [VV.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         width: Math.min(ii, Ii) - 2 * Gi,
+         height: Math.min(ui, Ii) - 2 * Gi
+       }
+     }
+ 
+     function Si(ii, ui, Ui) {
+       const ei = vi(ii, ui),
+         {
+           numLines: Wi,
+           charsPerLine: mi
+         } = Ri[Ui];
+       return {
+         numLines: Math.max(1, Math.floor(Wi / li * ei.height)),
+         charsPerLine: Math.max(1, Math.floor(mi * ei.width))
```

#### 91. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1326` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1924) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1326)

```diff
-   7775: (VV, GV, FV) => {
+   41650: (ii, ui, Ui) => {
```

#### 92. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1328` → after: `L1926-L1929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1926-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1926-L1929) · [Before (L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1328)

```diff
-       c: () => MV
+       b: () => Ri,
+       e: () => Xi,
+       i: () => Zi,
+       l: () => Si
```

#### 93. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1330-L1337` → after: `L1931-L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1931-L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1931-L1942) · [Before (L1330-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1330-L1337)

```diff
-     const kV = "[A-Za-z$_][0-9A-Za-z$_]*",
-       iV = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       lV = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       fV = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       KV = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       yV = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       IV = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       dV = [].concat(yV, fV, KV);
+     var ei = Ui(39455);
+     const Ri = !1,
+       Wi = 12e3,
+       mi = 101,
+       li = ei.d,
+       Gi = (() => {
+         const ii = (Wi / 1e3) ** (1 / (mi - 2)),
+           ui = 1e3 / li,
+           Ui = [0, 0];
+         for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
+         return Ui
+       })();
```

#### 94. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1340-L1563` → after: `L1945-L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1945-L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1945-L1956) · [Before (L1340-L1563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1340-L1563)

```diff
-       const GV = VV.regex,
-         FV = kV,
-         XV = "<>",
-         MV = "</>",
-         LV = {
-           EX: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (VV, GV) => {
-             const FV = VV[0].length + VV.index,
-               kV = VV.input[FV];
-             if ("<" === kV || "," === kV) return void GV.ignoreMatch();
-             let iV;
-             ">" === kV && (((VV, GV) => {
-               let {
-                 after: FV
-               } = GV;
- ... (208 more removed lines; see GitHub link above)
+       return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
+     }
+ 
+     function vi(ii) {
+       return ii <= mi ? Gi[Math.max(ii, 1)] : Gi[mi] + (ii - mi) * Wi
+     }
+ 
+     function Si(ii) {
+       let ui;
+       if (ii >= Gi[mi]) ui = mi + Math.floor((ii - Gi[mi]) / Wi);
+       else
+         for (ui = 1; Gi[ui + 1] <= ii;) ui++;
```

#### 95. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1565-L1668` → after: `L1958-L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1958-L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1958-L1960) · [Before (L1565-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1565-L1668)

```diff
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: jV,
-         exports: {
-           PARAMS_CONTAINS: pV,
-           CLASS_REFERENCE: mV
-         },
-         illegal: /#(?![$_A-z])/,
-         contains: [VV.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
- ... (88 more removed lines; see GitHub link above)
+         level: ui,
+         xpIntoLevel: ii - vi(ui),
+         xpForNextLevel: Ii(ui)
```

#### 96. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1673-L1723` → after: `L1985-L1991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1985-L1991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/112.js#L1985-L1991) · [Before (L1673-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/112.js#L1673-L1723)

```diff
-       const GV = VV.regex,
-         FV = XV(VV),
-         fV = kV,
-         KV = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         yV = {
-           EX: [/namespace/, /\s+/, VV.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
-           }
-         },
-         MV = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
- ... (35 more removed lines; see GitHub link above)
+       return Di[function(ii) {
+         var ui;
+         return (null !== (ui = Pi.findLast((ui => {
+           let [, Ui] = ui;
+           return ii >= Ui
+         }))) && void 0 !== ui ? ui : Pi[0])[0]
+       }(ii)]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/113.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/113.js#L4-L6)

```diff
-   7779: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => RV
+   8005: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       reportCarriedGlLossWait: () => Ri
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L8-L128` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/113.js#L8) · [Before (L8-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/113.js#L8-L128)

```diff
-     const kV = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       iV = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       lV = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       fV = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       KV = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       yV = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var IV = FV(7783),
-       dV = FV(7792);
-     const XV = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       MV = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function LV(VV) {
-       return VV.split("\n").filter((VV => VV.startsWith("## "))).map((VV => VV.replace(/^## (.+)$/gm, "$1").trim()))
-     }
- 
-     function jV(VV) {
- ... (105 more removed lines; see GitHub link above)
+     var ei = Ui(7166);
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L132-L348` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L12-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/113.js#L12-L14) · [Before (L132-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/113.js#L132-L348)

```diff
-         return decodeURIComponent(VV.slice(1))
-       } catch {
-         return VV.slice(1)
-       }
-     }
- 
-     function lV(VV) {
-       return VV.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
-     }
-     const fV = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${kV.source}`, "g");
- 
-     function KV(VV, GV) {
-       return 2 === VV.length ? GV.replace(/^ (.*) $/, "$1") : GV
-     }
- 
-     function yV(VV) {
- ... (201 more removed lines; see GitHub link above)
+         (0, ei.b)(ii.message, ii.code, void 0, {}, {})
+       } catch (ui) {
+         console.warn("Couldn't report the last page's WebGL context wait", ui)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/114.js#L4-L1724) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/114.js#L4-L5)

```diff
-   7783: VV => {
-     VV.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8025: ii => {
+     function ui(ii) {
+       return ii instanceof Map ? ii.clear = ii.delete = ii.set = function() {
+         throw new Error("map is read-only")
+       } : ii instanceof Set && (ii.add = ii.clear = ii.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(ii), Object.getOwnPropertyNames(ii).forEach((Ui => {
+         const ei = ii[Ui],
+           Ri = typeof ei;
+         "object" !== Ri && "function" !== Ri || Object.isFrozen(ei) || ui(ei)
+       })), ii
+     }
+     class Ui {
+       constructor(ii) {
+         void 0 === ii.data && (ii.data = {}), this.data = ii.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/115.js#L4-L350) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/115.js#L4-L5)

```diff
-   7792: VV => {
-     VV.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8037: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Xi
+     });
+     const ei = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Ri = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Wi = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       mi = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       li = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Gi = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var Ii = Ui(8040),
+       vi = Ui(8042);
+     const Si = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       Pi = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Di(ii) {
+ ... (331 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L32506` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/116.js#L4-L9) · [Before (L4-L32506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/116.js#L4-L32506)

```diff
-     9679: (VV, GV, FV) => {
-       FV.d(GV, {
-         e: () => wV
-       });
-       var kV = FV(76),
-         iV = FV(1979),
-         lV = FV(2019),
-         fV = FV(3024),
-         KV = FV(1472),
-         yV = FV(1988),
-         IV = FV(1878),
-         dV = FV(1897),
-         XV = FV(1414),
-         MV = FV.n(XV),
-         LV = FV(9675),
-         jV = FV(1444);
- ... (32487 more removed lines; see GitHub link above)
+   8040: ii => {
+     ii.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const ii in modules) Object.freeze(modules[ii]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L4694` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/117.js#L4-L5) · [Before (L4-L4694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/117.js#L4-L4694)

```diff
-   7818: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => kV
-     });
-     const kV = String.raw`export interface GameApi {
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
- ... (4675 more removed lines; see GitHub link above)
+   8042: ii => {
+     ii.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L196` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L4-L21) · [Before (L4-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L4-L196)

```diff
-   7918: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => eV,
-       e: () => gV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(1565),
-       KV = FV(7922),
-       yV = FV(2605),
-       IV = FV(4304),
-       dV = FV(7931),
-       XV = FV(1444);
-     const MV = new WeakMap;
-     let LV = 0;
- ... (177 more removed lines; see GitHub link above)
+     9879: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         c: () => di
+       });
+       var ei = Ui(80),
+         Ri = Ui(1939),
+         Wi = Ui(1996),
+         mi = Ui(3028),
+         li = Ui(1397),
+         Gi = Ui(1956),
+         Ii = Ui(1815),
+         vi = Ui(1845),
+         Si = Ui(1320),
+         Pi = Ui.n(Si),
+         Di = Ui(9876),
+         Zi = Ui(1366);
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L198` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L23-L24) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L198)

```diff
-           initialParameters: GV
+           info: ui,
+           className: Ui
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L200-L236` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L26-L31) · [Before (L200-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L200-L236)

```diff
-         const FV = (0, kV.useRef)(null),
-           iV = (0, kV.useRef)(null),
-           yV = (0, kV.useRef)(null),
-           IV = GV.label,
-           MV = GV.icon,
-           LV = GV.fl,
-           {
-             scale: jV,
-             rotation: RV,
-             Kl: eV
-           } = null !== GV && void 0 !== GV ? GV : {},
-           gV = (0, fV.g)();
-         return (0, kV.useEffect)((() => {
-           const VV = gV.onFrame((() => {
-             var VV, GV;
-             const kV = gV.getState();
- ... (21 more removed lines; see GitHub link above)
+         const {
+           statusText: ei,
+           rowText: Ri
+         } = (0, Di.d)();
+         return (0, Zi.jsxs)("div", {
+           className: Pi()("GameApprovalInfoDetails", Ui),
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L238-L278` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L33-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L33-L37) · [Before (L238-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L238-L278)

```diff
-             className: "QTETimedClickCircleContainer",
-             children: [(0, KV.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, KV.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, KV.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
- ... (25 more removed lines; see GitHub link above)
+             className: Pi()("GameApprovalInfoSummary", ui.overallPassed ? "Passed" : "Failed"),
+             children: [(0, Zi.jsx)(vi.e, {
+               name: ui.overallPassed ? "circle-check" : "circle-xmark"
+             }), (0, Zi.jsx)("span", {
+               children: ei(ui.status)
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L282-L283` → after: `L64-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L64-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L64-L80) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L282-L283)

```diff
-       })),
-       LV = (0, kV.memo)((function(VV) {
+       }
+       var Qi = Ui(1470),
+         zi = Ui(1803),
+         Yi = Ui(1590);
+ 
+       function di(ii) {
+         zi.NotificationProvider.showCustomPopup({
+           body: () => (0, Zi.jsx)(si, {
+             ...ii
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
+       }
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L285` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L82-L84) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L285)

```diff
-           initialParameters: GV
+           schematicId: ui,
+           canOverride: Ui,
+           onApprovalChanged: Si
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L287-L334` → after: `L86-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L86-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L86-L138) · [Before (L287-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L287-L334)

```diff
-         const FV = (0, kV.useRef)(null),
-           iV = (0, kV.useRef)(null),
-           yV = (0, kV.useRef)(null),
-           IV = (0, kV.useRef)(!1),
-           dV = GV.description,
-           XV = null === GV || void 0 === GV ? void 0 : GV.icon,
-           MV = (0, fV.g)();
-         return (0, kV.useEffect)((() => {
-           const VV = MV.onFrame((() => {
-             const VV = MV.getState();
-             if (!VV.isActive) return;
-             const GV = VV.state;
-             if (FV.current) {
-               const VV = 100 * (GV.catchZonePosition - GV.Il / 2);
-               FV.current.style.left = `${VV}%`, FV.current.style.width = 100 * GV.Il + "%", GV.isCatching !== IV.current && (IV.current = GV.isCatching, GV.isCatching ? FV.current.classList.add("catching") : FV.current.classList.remove("catching"))
-             }
- ... (32 more removed lines; see GitHub link above)
+         const {
+           t: Pi
+         } = (0, Qi.H)(), {
+           userContext: Di
+         } = (0, li.d)(), zi = (0, mi.d)(), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(null), [Ti, qi] = (0, ei.useState)(!1), gi = (0, ei.useCallback)((() => {
+           ti(null), Wi.d.getGameApprovalInfo(Di, ui).then((ii => {
+             zi.current && si(ii)
+           })).catch((ii => {
+             console.error("Failed to get game approval info", ii), zi.current && ti(Pi("studio:approvalLoadFailed"))
+           }))
+         }), [Di, ui, zi, Pi]);
+         (0, ei.useEffect)((() => {
+           gi()
+         }), [gi]);
+         const ri = ii => {
+           Ti || (qi(!0), Wi.d.setGameApproval(Di, ui, ii).then((() => {
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L336` → after: `L140-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L140-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L140-L168) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L336)

```diff
-               })
+               }), !1 !== di.manualOverride && (0, Zi.jsx)(Ii.i, {
+                 tooltipInner: (0, Zi.jsx)("div", {
+                   children: Pi("studio:approvalDenyTooltip")
+                 }),
+                 children: (0, Zi.jsxs)(Ri.N, {
+                   className: "ApprovalInfoPopupActionButton",
+                   onClick: () => {
+                     ri(!1)
+                   },
+                   disabled: Ti,
+                   children: [(0, Zi.jsx)(vi.e, {
+                     name: "xmark"
+                   }), " ", Pi("studio:approvalDeny")]
+                 })
+               }), null !== di.manualOverride && (0, Zi.jsx)(Ii.i, {
+                 tooltipInner: (0, Zi.jsx)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L340-L342` → after: `L172-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L172-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L172-L188) · [Before (L340-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L340-L342)

```diff
-       }));
-     var jV = FV(472);
-     const RV = (0, kV.memo)((function(VV) {
+       }
+     },
+     8251: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         b: () => Pi
+       });
+       var ei = Ui(1320),
+         Ri = Ui.n(ei),
+         Wi = Ui(1845),
+         mi = Ui(1956),
+         li = Ui(5526),
+         Gi = Ui(829),
+         Ii = Ui(5444),
+         vi = Ui(6831),
+         Si = Ui(1366);
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L344` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L190) · [Before (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L344)

```diff
-           initialParameters: GV
+           game: ui
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L346-L397` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L192-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L192-L211) · [Before (L346-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L346-L397)

```diff
-         const FV = (0, kV.useRef)(null),
-           iV = GV.label,
-           yV = GV.el,
-           {
-             icon: IV,
-             scale: dV,
-             rotation: XV
-           } = null !== GV && void 0 !== GV ? GV : {},
-           MV = 100 * (.5 - yV / 2),
-           LV = 100 * yV,
-           RV = (0, fV.g)();
-         return (0, kV.useEffect)((() => {
-           const VV = RV.onFrame((() => {
-             const VV = RV.getState();
-             if (!VV.isActive || !FV.current) return;
-             const GV = VV.state;
- ... (36 more removed lines; see GitHub link above)
+         const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
+           ei = (0, Ii.c)(ui, Ui),
+           Pi = (0, li.f)(ei),
+           Di = void 0 !== Pi.blurhash;
+         return (0, Si.jsxs)("div", {
+           className: "SchematicImageContainer",
+           children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
+             loaderType: "Secondary"
+           }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
+             className: Ri()("SchematicImage", vi.j, {
+               SchematicImageFadeIn: Pi.fadeIn && !Di
+             }),
+             style: (0, vi.g)(Pi),
+             children: (0, Si.jsx)(vi.d, {
+               image: Pi
+             })
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L401-L402` → after: `L215-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L215-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L215-L317) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L401-L402)

```diff
-       })),
-       eV = (0, kV.memo)((function(VV) {
+       }
+     },
+     9876: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         b: () => li,
+         d: () => mi
+       });
+       var ei = Ui(171),
+         Ri = Ui(1470);
+       const Wi = {
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
+ ... (87 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L404` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L319-L323) · [Before (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L404)

```diff
-           initialParameters: GV
+           folderName: ui,
+           onTexturePackUpdated: Ri,
+           disabled: Qi = !1,
+           maxFileSizeMb: zi,
+           packOwner: Yi
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L406-L439` → after: `L325-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L325-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L325-L341) · [Before (L406-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L406-L439)

```diff
-         const FV = (0, kV.useRef)(null),
-           [iV, yV] = (0, kV.useState)((() => new Array(GV.Yl).fill("pending"))),
-           [IV, dV] = (0, kV.useState)((() => {
-             const VV = GV.Ol;
-             return (0, jV.E)(VV) || VV <= 0 ? [] : new Array(VV).fill("pending")
-           })),
-           XV = GV.label,
-           {
-             icon: MV
-           } = GV,
-           LV = (0, kV.useRef)(0),
-           RV = (0, kV.useRef)(0),
-           eV = (0, kV.useRef)([]),
-           gV = (0, fV.g)();
-         return (0, kV.useEffect)((() => {
-           const VV = gV.onFrame((() => {
- ... (18 more removed lines; see GitHub link above)
+         const {
+           t: di
+         } = (0, Gi.H)(), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)([]), ri = (0, ei.useRef)(null);
+         async function ki(ii) {
+           Oi(!0), gi([]), ri.current = null;
+           try {
+             const {
+               texturePackJson: ui,
+               warnings: ei
+             } = await (0, Ii.l)(ii);
+             if ("customGame" === Yi && (0, vi.l)(ui)) return void Ti(di(vi.e));
+             if (void 0 !== zi) {
+               const ii = JSON.stringify(ui).length / 1048576;
+               if (ii > zi) return void Ti(di("customTexturePack:packTooBig", {
+                 size: ii.toFixed(1),
+                 max: zi
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L441-L455` → after: `L343-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L343-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L343-L375) · [Before (L441-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L441-L455)

```diff
-             GV.successes === LV.current && GV.misses === RV.current || (LV.current = GV.successes, RV.current = GV.misses, yV((VV => {
-               const FV = [...VV];
-               for (let kV = 0; kV < GV.Yl; kV++) FV[kV] = kV < GV.successes ? "success" : "pending";
-               return FV
-             })), dV((VV => {
-               if (0 === VV.length) return VV;
-               const FV = [...VV];
-               for (let kV = 0; kV < FV.length; kV++) FV[kV] = kV < GV.misses ? "miss" : "pending";
-               return FV
-             })))
-           }));
-           return () => {
-             VV();
-             for (const VV of eV.current) clearTimeout(VV);
-             eV.current = []
+             Ti(null);
+             const Wi = ei.map((ii => {
+               let {
+                 translationKey: ui,
+                 params: Ui
+               } = ii;
+               return (0, Di.i)(di, ui, Ui)
+             }));
+             gi(Wi), Ri(ui), ri.current = ui,
+               function(ii, ui) {
+                 const ei = ii.modelOverrides;
+                 ei && Ui.e(298).then((() => Ui(39548))).then((Ui => {
+                   let {
+                     packDisplayName: Ri,
+                     refusedPackModels: Wi,
+                     packModelSummary: mi
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L457-L463` → after: `L377-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L377-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L377-L409) · [Before (L457-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L457-L463)

```diff
-         }), [gV]), (0, KV.jsxs)("div", {
-           className: "QTERhythmClickWrapper",
-           children: [(0, KV.jsx)("div", {
-             className: "QTERhythmClickProgress",
-             children: iV.map(((VV, GV) => (0, KV.jsx)("div", {
-               className: "QTERhythmClickDot" + ("success" === VV ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
-             }, GV)))
+         }
+         const {
+           getRootProps: ji,
+           getInputProps: ni,
+           isDragActive: Vi,
+           open: Hi
+         } = (0, mi.b)({
+           onDrop: ki,
+           noClick: !0,
+           noKeyboard: !0,
+           useFsAccessApi: !1,
+           disabled: Qi
+         });
+         return (0, Xi.jsxs)("div", {
+           className: "CustomTexturePackContainer",
+           children: [(0, Xi.jsxs)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L465-L487` → after: `L411-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L411-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L411-L419) · [Before (L465-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L465-L487)

```diff
-             className: "QTERhythmClickCircleContainer",
-             children: [(0, KV.jsxs)("svg", {
-               className: "QTERhythmClickSvg",
-               viewBox: "0 0 200 200",
-               children: [(0, KV.jsx)("circle", {
-                 className: "QTERhythmClickInnerCircle",
-                 cx: "100",
-                 cy: "100",
-                 r: 30
-               }), (0, KV.jsx)("circle", {
-                 className: "QTERhythmClickOuterCircle",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 ref: FV
-               })]
- ... (7 more removed lines; see GitHub link above)
+             ...ji({
+               className: Wi()("CustomTextureFolderUpload", {
+                 ActiveDrag: Vi,
+                 Disabled: Qi
+               })
+             }),
+             children: [(0, Xi.jsx)("input", {
+               ...ni({
+                 webkitdirectory: "true"
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L532-L538` → after: `L454-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L454-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L454-L458) · [Before (L532-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L532-L538)

```diff
-     }
-     const YV = (0, kV.memo)((function() {
-       const [VV, GV] = (0, kV.useState)({
-         type: null,
-         parameters: null,
-         state: null,
-         isActive: !1
+     },
+     8386: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         e: () => vi,
+         h: () => Ii
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L540-L546` → after: `L460-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L460-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L460-L502) · [Before (L540-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L540-L546)

```diff
-       return (0, iV.d)("qteStateUpdated", (VV => {
-         GV(VV)
-       })), VV.isActive && VV.type ? (0, KV.jsx)("div", {
-         className: "QTE",
-         "data-camera-keeper": "",
-         children: (0, KV.jsx)(gV, {
-           qte: VV
+       var ei = Ui(80),
+         Ri = Ui(1939),
+         Wi = Ui(1470),
+         mi = Ui(121),
+         li = Ui(6413),
+         Gi = Ui(1366);
+ 
+       function Ii() {
+         return !(0, mi.isMobile)()
+       }
+ 
+       function vi(ii) {
+         let {
+           disabled: ui,
+           openFolderPicker: Ui,
+           onFiles: mi
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L613-L668` → after: `L505-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L505-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L505-L546) · [Before (L613-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L613-L668)

```diff
-       const KV = FV.replace(/[^\p{L}]/gu, ""),
-         yV = iV.length > 1 && "e" === iV.at(-1) && KV.endsWith("e") && !KV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
-       return Math.min(iV.length - (yV ? 1 : 0), LV)
-     }
- 
-     function TV(VV) {
-       return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
-     }
- 
-     function cV(VV) {
-       const GV = VV.replace(/[^\p{L}]/gu, "");
-       return GV.length >= 2 && GV === GV.toUpperCase() && GV !== GV.toLowerCase()
-     }
- 
-     function pV(VV, GV) {
-       var FV;
- ... (40 more removed lines; see GitHub link above)
+     },
+     8357: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         d: () => Xi,
+         h: () => Qi
+       });
+       var ei = Ui(6466),
+         Ri = Ui(3057),
+         Wi = Ui(80),
+         mi = Ui(1320),
+         li = Ui.n(mi),
+         Gi = Ui(1557),
+         Ii = Ui(1956),
+         vi = Ui(6464),
+         Si = Ui(1803),
+         Pi = Ui(8360),
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L670-L704` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L548-L550) · [Before (L670-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L670-L704)

```diff
-           return GV
-         }(VV),
-         tV = [];
-       let pV = [];
-       for (const kV of wV) "space" !== kV.kind && (pV.push(kV), RV.test(kV.text) && (tV.push(pV), pV = []));
-       tV.push(pV);
-       const aV = [];
-       let BV = 0;
-       for (const kV of tV) {
-         var mV, DV;
-         const VV = null !== (mV = null === (DV = kV.at(-1)) || void 0 === DV ? void 0 : DV.text) && void 0 !== mV ? mV : "",
-           GV = eV.test(VV),
-           FV = gV.test(VV),
-           iV = kV.map((VV => "word" === VV.kind ? AV(VV.text) : 1)),
-           wV = iV.findLastIndex((VV => VV > 0));
-         for (const [eV, gV] of kV.entries()) {
- ... (19 more removed lines; see GitHub link above)
+               if (!0 !== await ii.getResult()) return
+             }
+             Ui(ii)
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L709-L719` → after: `L575-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L575-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L575-L618) · [Before (L709-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L709-L719)

```diff
-       return {
-         pieces: wV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
-           kind: "icon",
-           icon: VV.text,
-           delayMs: VV.delayMs
-         } : {
-           kind: "word",
-           text: VV.text,
-           delayMs: VV.delayMs
-         })),
-         blips: aV
+ 
+       function Qi(ii) {
+         let {
+           id: ui,
+           isSelected: Ui,
+           setSelected: mi,
+           disabled: vi = !1
+         } = ii;
+         const [Si, Pi] = (0, Wi.useState)(!0), [Di, Xi] = (0, Wi.useState)(""), [Qi, zi] = (0, Wi.useState)(""), [Yi, di] = (0, Wi.useState)(""), si = (0, Wi.useRef)({});
+         return (0, Wi.useEffect)((() => {
+           (0, ei.j)(ui).then((ii => {
+             var ui;
+             ii && (si.current = ii, Pi(!1), Xi(si.current.metaData.name), zi(si.current.metaData.author), di(null !== (ui = si.current.metaData.previewImage) && void 0 !== ui ? ui : ""))
+           })).catch((ii => {
+             console.warn(`Failed to fetch texture pack ${ui}`, ii)
+           }))
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L721-L737` → after: `L620-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L620-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L620-L634) · [Before (L721-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L721-L737)

```diff
-     }
-     var aV = FV(1565),
-       BV = FV(1623),
-       mV = FV(2653);
- 
-     function DV(VV) {
-       if ("string" === typeof VV) return VV;
-       const GV = BV.f.get().getCurrentLanguageCode();
-       return (0, aV.w)(GV, VV.translationKey, (0, aV.s)(VV.params, mV.b.shown))
-     }
- 
-     function CV(VV) {
-       const GV = void 0 === VV.voice ? null : (0, kV.i)(VV.voice),
-         FV = GV && (0, kV.g)(GV);
-       return {
-         plan: pV(DV(VV.line), FV),
- ... (1 more removed lines; see GitHub link above)
+     },
+     8369: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         e: () => li,
+         g: () => mi,
+         i: () => Wi
+       });
+       var ei = Ui(8378);
+       const Ri = [ii => ii.strict ? "strict" : "nonStrict", ii => ii.program];
+ 
+       function Wi(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const ei = {};
+         for (const Ri in Ui) ei[Ri] = `\0${Ri}\0`;
+         return ii(ui, ei).replace(/\0(\w+)\0/g, ((ii, ui) => Ui[ui]))
```

#### 24. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L741-L746` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L637-L638) · [Before (L741-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L741-L746)

```diff
-     function UV(VV) {
-       const GV = [];
-       let FV = [];
-       for (const [iV, lV] of VV.entries()) {
-         var kV;
-         "space" === lV.kind && (" " !== lV.text || "icon" !== (null === (kV = VV[iV + 1]) || void 0 === kV ? void 0 : kV.kind)) ? (FV.length > 0 && GV.push(FV), GV.push([lV]), FV = []) : FV.push(lV)
+       function mi(ii) {
+         return null === ii.file ? null : ii.line > 0 ? `${ii.file}:${ii.line}` : ii.file
```

#### 25. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L748-L766` → after: `L640-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L640-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L640-L645) · [Before (L748-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L748-L766)

```diff
-       return FV.length > 0 && GV.push(FV), GV
-     }
-   },
-   7840: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => oV,
-       d: () => gV
-     });
-     var kV = FV(1821),
-       iV = FV(27);
-     var lV = FV(169);
-     var fV = FV(472);
-     var KV = FV(4268),
-       yV = FV(7847),
-       IV = FV(7876),
-       dV = FV(7735);
- ... (3 more removed lines; see GitHub link above)
+ 
+       function li(ii) {
+         const ui = new Map(ii.map((ii => [Gi(ii).join("."), ii])));
+         if (0 === ui.size) return [];
+         const Ui = vi([...ui.values()]);
+         return 0 === Ui[0].length ? [] : Ui
```

#### 26. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L768-L777` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L647-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L647-L649) · [Before (L768-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L768-L777)

```diff
-     }
-     const MV = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class LV {
-       constructor(VV, GV, FV, kV, iV, lV) {
-         this.id = VV, this.type = GV, this.parameters = FV, this.resolveRequest = kV, this.onDonePromise = iV, this.tearDownNotification = lV, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
-         const fV = gV[GV];
-         if (!fV) throw console.error(`No QTE implementation registered for type: ${GV}`), new Error(`No QTE implementation registered for type: ${GV}`);
-         this.implementation = new fV(FV, (VV => {
-           this.isCompleted = !0, this.resolveRequest(VV)
-         }), this.tearDownNotification), this.setupInputHandlers()
+ 
+       function Gi(ii) {
+         return Ri.map((ui => ui(ii)))
```

#### 27. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L779-L793` → after: `L651-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L651-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L651-L664) · [Before (L779-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L779-L793)

```diff
-       setupInputHandlers() {
-         this.mouseSub = iV.i.subscribe("QTEMouseState", (VV => {
-           let {
-             isDown: GV
-           } = VV;
-           this.isCompleted || this.implementation.handleMouseInput(GV)
-         })), this.stopInputActions = (0, IV.h)((VV => {
-           this.isCompleted || !MV.has(VV.action) && !(0, IV.f)(VV) || this.implementation.handleMouseInput(VV.down)
-         })), this.tickSub = iV.i.subscribe("noaTick", (VV => {
-           if (this.isCompleted) return;
-           const GV = VV / 1e3;
-           this.implementation.handleTick(GV)
-         })), this.stopShellTicks = (0, yV.t)((() => {
-           this.isCompleted || this.implementation.handleTick(KV.q / 1e3)
-         }))
+       const Ii = Ri.map((ii => new Set(ei.e.map(ii)).size));
+ 
+       function vi(ii) {
+         const ui = Ri.map((ui => new Set(ii.map(ui)))),
+           Ui = ui.reduce(((ii, ui) => ii * ui.size), 1),
+           ei = ui.every(((ii, ui) => 1 === ii.size || ii.size === Ii[ui]));
+         if (Ui === ii.length && ei) return [Ri.filter(((ii, Ui) => 1 === ui[Ui].size)).map((ui => ui(ii[0])))];
+         let Wi = null;
+         for (let mi = 0; mi < Ri.length; mi++) {
+           if (1 === ui[mi].size) continue;
+           const Ui = Si(ii, Ri[mi]).flatMap(vi);
+           (null === Wi || Ui.length < Wi.length) && (Wi = Ui)
+         }
+         return Wi
```

#### 28. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L795-L797` → after: `L666-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L666-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L666-L674) · [Before (L795-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L795-L797)

```diff
-       cleanup() {
-         var VV, GV;
-         this.mouseSub && (iV.i.unsubscribe(this.mouseSub), this.mouseSub = null), null === (VV = this.stopInputActions) || void 0 === VV || VV.call(this), this.stopInputActions = null, null === (GV = this.stopShellTicks) || void 0 === GV || GV.call(this), this.stopShellTicks = nu … [truncated]
+ 
+       function Si(ii, ui) {
+         const Ui = new Map;
+         for (const Ri of ii) {
+           var ei;
+           const ii = ui(Ri);
+           Ui.set(ii, [...null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : [], Ri])
+         }
+         return [...Ui.values()]
```

#### 29. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L799-L800` → after: `L676-L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L676-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L676-L690) · [Before (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L799-L800)

```diff
-       async waitUntilDone() {
-         await this.onDonePromise
+     },
+     9849: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         d: () => Si,
+         e: () => mi,
+         f: () => li
+       });
+       Ui(9840);
+       var ei = Ui(80),
+         Ri = Ui(8068),
+         Wi = Ui(1366);
+       const mi = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+       function li(ii, ui) {
+         return ii === ui ? ii : `${ii} (${ui})`
```

#### 30. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L802-L803` → after: `L692-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L692-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L692-L707) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L802-L803)

```diff
-       getState() {
-         return this.implementation.getState()
+ 
+       function Gi(ii) {
+         const ui = [];
+         let Ui = 0;
+         for (const ei of ii.matchAll(mi)) {
+           ei.index > Ui && ui.push(ii.slice(Ui, ei.index));
+           const [, Ri, mi, Gi, Ii, vi, Si] = ei;
+           void 0 !== Ri ? ui.push(li(Ri, mi)) : void 0 !== Gi || void 0 !== Ii ? ui.push((0, Wi.jsx)("strong", {
+             children: null !== Gi && void 0 !== Gi ? Gi : Ii
+           }, ei.index)) : void 0 !== vi ? ui.push((0, Wi.jsx)("em", {
+             children: vi
+           }, ei.index)) : ui.push((0, Wi.jsx)("code", {
+             children: Si
+           }, ei.index)), Ui = ei.index + ei[0].length
+         }
+         return Ui < ii.length && ui.push(ii.slice(Ui)), ui
```

#### 31. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L805-L806` → after: `L709-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L709-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L709-L720) · [Before (L805-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L805-L806)

```diff
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+ 
+       function Ii(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const ei = ii.map(((ii, ui) => (0, Wi.jsxs)("li", {
+           children: [Gi(ii.text), ii.children.length > 0 && Ii(ii.children, !1)]
+         }, ui)));
+         return ui ? (0, Wi.jsx)("ol", {
+           start: Ui,
+           children: ei
+         }) : (0, Wi.jsx)("ul", {
+           children: ei
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L808-L827` → after: `L722-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L722-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L722-L770) · [Before (L808-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L808-L827)

```diff
-     }
-     const jV = new kV.b,
-       RV = new Map;
-     let eV = null;
-     const gV = {
-       progressBar: class {
-         constructor(VV, GV, FV) {
-           var kV, iV, lV, fV;
-           this.resolveRequest = GV, this.tearDownNotification = FV, this.progress = 0, this.Qi = void 0, this.Vl = void 0, this.Gl = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const KV = VV;
-           this.Qi = null !== (kV = KV.Qi) && void 0 !== kV ? kV : .075, this.Vl = null !== (iV = KV.Vl) && void 0 !== iV ? iV : 1, this.progress = null !== (lV = KV.bi) && void 0 !== lV ? lV : 30, this.Gl = null !== (fV = KV.Gl) && void 0 !== fV && fV, this.parameters = KV
-         }
-         handleMouseInput(VV) {
-           VV && !this.isCompleted && (this.clickCount++, this.progress += this.Vl, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
- ... (4 more removed lines; see GitHub link above)
+ 
+       function vi(ii, ui) {
+         switch (ii.kind) {
+           case "heading":
+             return ii.level <= 2 ? (0, Wi.jsx)("h3", {
+               children: Gi(ii.text)
+             }, ui) : (0, Wi.jsx)("h4", {
+               children: Gi(ii.text)
+             }, ui);
+           case "paragraph":
+             return (0, Wi.jsx)("p", {
+               children: Gi(ii.text)
+             }, ui);
+           case "list":
+             return (0, Wi.jsx)(ei.Fragment, {
+               children: Ii(ii.items, ii.ordered)
+ ... (33 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L829-L830` → after: `L772-L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L772-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L772-L895) · [Before (L829-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L829-L830)

```diff
-         complete(VV) {
-           this.isCompleted = !0, this.resolveRequest(VV)
+       }
+ 
+       function Si(ii) {
+         let {
+           markdown: ui
+         } = ii, Ui = 0;
+         return (0, Wi.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, Ri.z)(ui).map(((ii, ui) => {
+             if ("list" !== ii.kind || !ii.ordered) return Ui = 0, vi(ii, ui);
+             const Ri = Ui + 1;
+             return Ui += ii.items.length, (0, Wi.jsx)(ei.Fragment, {
+               children: Ii(ii.items, !0, Ri)
+             }, ui)
+           }))
+         })
+ ... (108 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L832-L838` → after: `L897-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L897-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L897-L910) · [Before (L832-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L832-L838)

```diff
-         getState() {
-           return {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               progress: this.progress,
-               clickCount: this.clickCount
+         var Ei = Ui(2013),
+           fi = Ui(7320),
+           Ni = Ui(4753);
+         const yi = ["1h", "24h", "7d", "30d"];
+         const Ki = {
+             "1h": 60,
+             "24h": 1440,
+             "7d": 10080,
+             "30d": 43200
+           },
+           ci = {
+             minute: {
+               stepMinutes: 1,
+               untilMinutes: 20
```

#### 35. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L840-L865` → after: `L912-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L912-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L912-L919) · [Before (L840-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L840-L865)

```diff
-             isActive: !0
-           }
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       timedClick: class {
-         constructor(VV, GV, FV) {
-           var kV;
-           this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = VV, this.timeWindowMs = null !== (kV = this.parameters.il) && void … [truncated]
-         }
-         handleMouseInput(VV) {
-           if (!VV || this.isCompleted) return;
-           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
-         }
- ... (10 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
+             }
+           };
+ 
+         function oi(ii, ui) {
+           const Ui = Ui => ii.percentiles[ui.indexOf(Ui)];
```

#### 36. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L867-L873` → after: `L921-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L921-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L921-L929) · [Before (L867-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L867-L873)

```diff
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               timeRemaining: GV,
-               il: this.timeWindowMs
-             },
-             isActive: !0
+             count: ii.count,
+             playerCount: ii.playerCount,
+             sum: ii.sum,
+             min: ii.min,
+             max: ii.max,
+             p25: Ui(.25),
+             median: Ui(.5),
+             p75: Ui(.75),
+             p90: Ui(.9)
```

#### 37. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L876-L877` → after: `L932-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L932-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L932-L968) · [Before (L876-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L876-L877)

```diff
-         tearDown() {
-           this.tearDownNotification()
+         var Fi = Ui(6855),
+           xi = Ui(8404),
+           ai = Ui(1815),
+           Ai = Ui(8417),
+           Mi = Ui(8798),
+           bi = Ui(9728),
+           Ji = Ui(9710),
+           wi = Ui(9724),
+           Bi = Ui(9304),
+           Li = Ui(9698),
+           Ci = Ui(9705),
+           iu = Ui(9655),
+           uu = Ui(5583),
+           Uu = Ui(9736),
+           eu = Ui(9604),
+           Ru = Ui(9611);
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L879-L937` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L970-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L970-L973) · [Before (L879-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L879-L937)

```diff
-       },
-       gravityBar: class {
-         constructor(VV, GV, FV) {
-           var kV;
-           this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
-           const iV = VV;
-           this.parameters = {
-             ...iV,
-             Il: lV.b.clamp(iV.Il, .05, 1)
-           }, this.progress = null !== (kV = iV.bi) && void 0 !== kV ? kV : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
-         }
-         handleMouseInput(VV) {
-           this.isMouseDown = VV
-         }
-         handleTick(VV) {
-           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(VV))
- ... (43 more removed lines; see GitHub link above)
+ 
+         function vu(ii, ui) {
+           const Ui = new Date(ii).toISOString();
+           return "1d" === ui ? Ui.slice(0, 10) : Ui.replace(/\.\d{3}Z$/, "Z")
```

#### 39. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L939-L940` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L975-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L975-L978) · [Before (L939-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L939-L940)

```diff
-         tearDown() {
-           this.tearDownNotification()
+         const Su = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+         function Pu(ii) {
+           return ii.replace(Su, "").replace(/ {2,}/g, " ").trim()
```

#### 40. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L942-L958` → after: `L980-L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L980-L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L980-L1007) · [Before (L942-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L942-L958)

```diff
-       },
-       precisionBar: class {
-         constructor(VV, GV, FV) {
-           var kV, iV, fV, KV, yV;
-           this.resolveRequest = GV, this.tearDownNotification = FV, this.startTime = void 0, this.speed = void 0, this.el = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
-           const IV = VV;
-           this.parameters = {
-             ...IV,
-             speed: null !== (kV = IV.speed) && void 0 !== kV ? kV : .5,
-             el: lV.b.clamp(IV.el, .05, 1),
-             label: null !== (iV = IV.label) && void 0 !== iV ? iV : [{
-               str: "Click when the marker is within the green zone."
-             }],
-             icon: null !== (fV = IV.icon) && void 0 !== fV ? fV : null,
-             scale: null !== (KV = IV.scale) && void 0 !== KV ? KV : 1,
-             rotation: null !== (yV = IV.rotation) && void 0 !== yV ? yV : 0
- ... (1 more removed lines; see GitHub link above)
+         var Du = Ui(2365);
+ 
+         function Zu(ii) {
+           let {
+             icon: ui,
+             label: Ui,
+             onClick: ei,
+             disabled: Ri = !1,
+             active: Wi = !1,
+             small: mi = !1
+           } = ii;
+           return (0, Vi.jsx)(ai.i, {
+             tooltipInner: Ui,
+             placement: "top",
+             delayShow: 0,
+             children: (0, Vi.jsxs)(si.U, {
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L960-L965` → after: `L1009-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1009-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1009-L1034) · [Before (L960-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L960-L965)

```diff
-         handleMouseInput(VV) {
-           if (VV) {
-             this.updateMarkerPosition();
-             const VV = Math.abs(this.markerPosition - .5) <= this.el / 2;
-             this.complete(VV)
-           }
+         const Xu = String.fromCharCode(65279);
+ 
+         function Qu(ii) {
+           let {
+             fileNameParts: ui,
+             getTable: Ui,
+             disabled: ei = !1
+           } = ii;
+           const {
+             t: Ri
+           } = (0, Xi.H)();
+           return (0, Vi.jsx)(Zu, {
+             small: !0,
+             icon: "download",
+             label: Ri("Export Data"),
+             disabled: ei,
+ ... (10 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L967-L968` → after: `L1036-L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1036-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1036-L1048) · [Before (L967-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L967-L968)

```diff
-         handleTick() {
-           this.isCompleted || this.updateMarkerPosition()
+         const zu = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
+         };
+ 
+         function Yu(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return new Date(ii).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: ui ? "UTC" : void 0
+           })
```

#### 43. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L970-L972` → after: `L1050-L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1050-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1050-L1052) · [Before (L970-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L970-L972)

```diff
-         updateMarkerPosition() {
-           const VV = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
-           this.markerPosition = VV <= .5 ? 2 * VV : 2 - 2 * VV
+ 
+         function du(ii) {
+           return new Date(ii).toLocaleTimeString(void 0, zu)
```

#### 44. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L974-L975` → after: `L1054-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1054-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1054-L1058) · [Before (L974-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L974-L975)

```diff
-         complete(VV) {
-           this.isCompleted = !0, this.resolveRequest(VV)
+         var su = Ui(1557);
+         const Ou = 864e5;
+ 
+         function tu(ii, ui) {
+           return "1d" === ui ? Yu(ii, !0) : `${Yu(ii)}, ${du(ii)}`
```

#### 45. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L977-L985` → after: `L1060-L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1060-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1060-L1088) · [Before (L977-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L977-L985)

```diff
-         getState() {
-           return this.updateMarkerPosition(), {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               markerPosition: this.markerPosition
-             },
-             isActive: !0
-           }
+ 
+         function Tu(ii) {
+           let {
+             point: ui,
+             label: Ui,
+             formatValue: ei,
+             noDataLabel: Ri
+           } = ii;
+           const {
+             t: Wi
+           } = (0, Xi.H)(), mi = ii => null === ii || void 0 === ii ? Ri : ei(ii), li = ui.comparisonBand;
+           return li ? (0, Vi.jsxs)(Vi.Fragment, {
+             children: [(0, Vi.jsx)("div", {
+               className: "StudioStatsChartTooltipSub SmallTextLight",
+               children: Ui
+             }), (0, Vi.jsxs)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L987-L988` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1090-L1092) · [Before (L987-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L987-L988)

```diff
-         tearDown() {
-           this.tearDownNotification()
+ 
+         function qu(ii, ui, Ui) {
+           return Ui ? [`${ui}: ${ii("studio:comparisonPercentile20")}`, `${ui}: ${ii("studio:comparisonPercentile50")}`, `${ui}: ${ii("studio:comparisonPercentile80")}`] : [ui]
```

#### 47. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L990-L993` → after: `L1094-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1094-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1094-L1213) · [Before (L990-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L990-L993)

```diff
-       },
-       rhythmClick: class {
-         constructor(VV, GV, FV) {
-           this.resolveRequest = GV, this.tearDownNotification = FV, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = VV, this.shrinkStartT … [truncated]
+ 
+         function hu(ii, ui) {
+           var Ui, ei, Ri, Wi, mi, li;
+           return ui ? [null !== (Ui = null === (ei = ii.comparisonBand) || void 0 === ei ? void 0 : ei[0]) && void 0 !== Ui ? Ui : null, null !== (Ri = ii.comparisonValue) && void 0 !== Ri ? Ri : null, null !== (Wi = null === (mi = ii.comparisonBand) || void 0 === mi ? void 0 : m … [truncated]
+         }
+ 
+         function gu(ii) {
+           let {
+             active: ui,
+             payload: Ui,
+             label: ei,
+             interval: Ri,
+             formatValue: Wi,
+             noDataLabel: mi,
+             comparisonLabel: li,
+             showValue: Gi = !0,
+ ... (104 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L995-L1001` → after: `L1215-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1215-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1215-L1258) · [Before (L995-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L995-L1001)

```diff
-         handleMouseInput(VV) {
-           if (!VV || this.isCompleted) return;
-           const GV = this.getOuterCircleProgress();
-           if (GV <= this.parameters.ol && GV >= -this.parameters.ol) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yl) return void this.complete(!0)
-           } else this.handleMiss();
-           this.shrinkStartTime = Date.now()
+ 
+         function Hu(ii) {
+           let {
+             seriesLabel: ui,
+             seriesColour: Ui,
+             comparisonLabel: ei,
+             comparisonIsBand: Ri,
+             lines: Wi
+           } = ii;
+           const {
+             t: mi
+           } = (0, Xi.H)();
+           return (0, Vi.jsxs)("div", {
+             className: "StudioStatsChartLegend SmallTextLight",
+             children: [void 0 !== ui && void 0 !== Ui && (0, Vi.jsx)(Vu, {
+               colour: Ui,
+ ... (28 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1003-L1004` → after: `L1260-L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1260-L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1260-L1322) · [Before (L1003-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1003-L1004)

```diff
-         handleMiss() {
-           this.misses++, this.lastClickResult = !1, !(0, fV.E)(this.parameters.Ol) && this.misses > this.parameters.Ol ? this.complete(!1) : this.shrinkStartTime = Date.now()
+ 
+         function Eu(ii) {
+           let {
+             title: ui,
+             hoverInfo: Ui,
+             anchorId: ei,
+             status: Ri,
+             hasData: Wi,
+             headerActions: li,
+             filters: Gi,
+             legend: Ii,
+             csvExport: vi,
+             footerActions: Si,
+             className: Pi,
+             cardRef: Di,
+             children: Zi
+ ... (47 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1006-L1008` → after: `L1324-L1545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1324-L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1324-L1545) · [Before (L1006-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1006-L1008)

```diff
-         handleTick() {
-           if (this.isCompleted) return;
-           this.getOuterCircleProgress() < -this.parameters.ol && this.handleMiss()
+ 
+         function fu(ii) {
+           let {
+             title: ui,
+             hoverInfo: Ui,
+             anchorId: ei,
+             status: Ri,
+             points: Wi,
+             interval: mi,
+             colour: li,
+             formatValue: Gi,
+             headerActions: Ii,
+             markers: vi,
+             comparisonLabel: Si,
+             seriesLabel: Pi,
+             allowDecimals: Di = !1,
+ ... (206 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1010-L1011` → after: `L1547-L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1547-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1547-L1549) · [Before (L1010-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1010-L1011)

```diff
-         getOuterCircleProgress() {
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.wl
+ 
+         function Nu(ii) {
+           return Array.isArray(ii.labels) && Array.isArray(ii.values)
```

#### 52. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1013-L1014` → after: `L1551-L1572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1551-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1551-L1572) · [Before (L1013-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1013-L1014)

```diff
-         complete(VV) {
-           this.isCompleted = !0, this.resolveRequest(VV)
+         const yu = 11,
+           Ku = 6,
+           cu = 2,
+           ou = 30,
+           Fu = 6,
+           xu = 18,
+           au = 140,
+           Au = 4,
+           Mu = {
+             top: 8,
+             right: 8,
+             bottom: 0,
+             left: 0
+           };
+         let bu;
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1016` → after: `L1574-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1574-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1574-L1592) · [Before (L1016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1016)

```diff
-         getState() {
+ 
+         function wu(ii, ui, Ui) {
+           const ei = ui / ii.length;
+           if (Math.max(0, ...Ju(ii, Ui)) + Fu <= ei) return {
+             rotated: !1,
+             texts: ii,
+             xAxisHeight: ou
+           };
+           const Ri = ii.map((ii => function(ii, ui, Ui) {
+               if (Ju([ii], Ui)[0] <= ui) return ii;
+               let ei = 0,
+                 Ri = ii.length;
+               for (; Ri - ei > 1;) {
+                 const Wi = Math.floor((ei + Ri) / 2);
+                 Ju([`${ii.slice(0,Wi)}\u2026`], Ui)[0] <= ui ? ei = Wi : Ri = Wi
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1018-L1027` → after: `L1594-L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1594-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1594-L1596) · [Before (L1018-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1018-L1027)

```diff
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               outerCircleProgress: this.getOuterCircleProgress(),
-               successes: this.successes,
-               Yl: this.parameters.Yl,
-               misses: this.misses,
-               lastClickResult: this.lastClickResult
-             },
-             isActive: !0
+             rotated: !0,
+             texts: Ri,
+             xAxisHeight: Math.max(ou, Ku + cu + Wi + Au)
```

#### 55. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1030-L1031` → after: `L1599-L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1599-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1599-L1637) · [Before (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1030-L1031)

```diff
-         tearDown() {
-           this.tearDownNotification()
+ 
+         function Bu(ii) {
+           var ui, Ui;
+           let {
+             x: ei = 0,
+             y: Ri = 0,
+             index: Wi = 0,
+             fill: mi,
+             layout: li,
+             labels: Gi,
+             openedIndex: Ii
+           } = ii;
+           const vi = null !== (ui = li.texts[Wi]) && void 0 !== ui ? ui : "",
+             Si = null !== (Ui = Gi[Wi]) && void 0 !== Ui ? Ui : "",
+             Pi = Wi === Ii ? "bold" : void 0,
+             Di = vi !== Si ? (0, Vi.jsx)("title", {
+ ... (23 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1033-L1094` → after: `L1639-L1740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1639-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1639-L1740) · [Before (L1033-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1033-L1094)

```diff
-       }
-     };
- 
-     function YV() {
-       (0, dV.l)(KV.w.Qte, eV ? KV.w.Qte : 0), eV ? iV.i.wX("qteStateUpdated", eV.getState()) : iV.i.wX("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
-     }
-     class wV {
-       constructor(VV, GV) {
-         this.resultPromise = VV, this.tearDownQTE = GV
-       }
-       static create(VV, GV, FV) {
-         const kV = Promise.race([VV, GV]);
- ... (46 more removed lines; see GitHub link above)
+ 
+         function pu(ii) {
+           var ui, Ui;
+           let {
+             points: Ri,
+             colour: Wi,
+             formatValue: mi,
+             allowDecimals: li,
+             yAxisWidth: Gi,
+             yAxisTicks: Ii,
+             openedLabel: vi,
+             openedId: Si
+           } = ii;
+           const Pi = (0, ei.useRef)(null),
+             [Di, Zi] = (0, ei.useState)(null),
+             Xi = (0, ei.useCallback)((() => {
+ ... (86 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1096-L1230` → after: `L1742-L2302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1742-L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L1742-L2302) · [Before (L1096-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1096-L1230)

```diff
-       }
-       static reset() {
-         eV && (eV.tearDown(), eV = null), RV.forEach(((VV, GV) => {
-           this.cancelQTE(GV)
-         })), jV.emptyQueue(), RV.clear(), YV()
-       }
-     }
-   },
-   7934: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => iV,
-       d: () => kV,
-       e: () => lV,
-       g: () => yV,
-       i: () => fV
-     });
- ... (119 more removed lines; see GitHub link above)
+ 
+         function Lu(ii) {
+           let {
+             active: ui,
+             payload: Ui,
+             formatValue: ei
+           } = ii;
+           if (!ui || !Ui || 0 === Ui.length) return null;
+           const Ri = Ui[0].payload;
+           return (0, Vi.jsxs)(su.e, {
+             level: 3,
+             surface: "raised",
+             className: "StudioStatsChartTooltip",
+             children: [(0, Vi.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: Ri.label
+ ... (545 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1232-L1247` → after: `L2304-L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2304-L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2304-L2450) · [Before (L1232-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1232-L1247)

```diff
-           syllableMs: 60
-         },
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
+           PU = 864e5;
+ 
+         function DU(ii) {
+           const ui = (0, lu.N)(ii.rankingWindow),
+             Ui = ii.sessionDurationHistogram ? (0, lu.R)(ii.sessionDurationHistogram.sessionCounts, ii.sessionDurationHistogram.maxBucketMinute) : null;
+           return {
+             endDay: ii.endDay,
+             kind: "game",
+             points: (0, lu.U)(ii).map(ZU),
+             ranking: {
+               avgDailyPlays: vU(ui.avgDailyPlays),
+               avgSessionMs: vU(ui.avgSessionMs),
+               sessionsPerPlayer: vU(ui.sessionsPerPlayer)
+             },
+             dropoffCurve: null === Ui ? null : {
+               maxBucketMinute: Ui.maxBucketMinute,
+ ... (131 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1249` → after: `L2452-L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2452-L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2452-L2591) · [Before (L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1249)

```diff
-           syllableMs: 62
+           hU = [{
+             key: "currentPlayers",
+             tab: "metrics",
+             anchorId: qU.currentPlayers,
+             label: "Current Players",
+             labelKey: "studio:sectionCurrentPlayers",
+             icon: "user-group",
+             shows: "players on at once on the last day listed, on average and at the busiest",
+             needs: "daily"
+           }, {
+             key: "playersOverTime",
+             tab: "metrics",
+             anchorId: qU.playersOverTime,
+             label: "Players Over Time",
+             labelKey: "studio:chartCcu",
+             icon: "user-friends",
+ ... (124 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1251` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2593) · [Before (L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1251)

```diff
-       };
+         const kU = new Map(hU.map((ii => [rU(ii.label), ii])));
```

#### 61. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1253-L1255` → after: `L2595-L2598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2595-L2598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2595-L2598) · [Before (L1253-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1253-L1255)

```diff
-     function fV(VV) {
-       return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
-     }
+         function jU(ii) {
+           var ui;
+           return null !== (ui = hU.find((ui => ui.key === ii))) && void 0 !== ui ? ui : null
+         }
```

#### 62. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1257-L1259` → after: `L2600-L2603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2600-L2603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2600-L2603) · [Before (L1257-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1257-L1259)

```diff
-     function KV(VV, GV, FV) {
-       return Math.min(FV, Math.max(GV, VV))
-     }
+         function nU(ii) {
+           var ui;
+           return null !== (ui = kU.get(rU(ii))) && void 0 !== ui ? ui : null
+         }
```

#### 63. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1261-L1288` → after: `L2605-L32827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2605-L32827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/118.js#L2605-L32827) · [Before (L1261-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/118.js#L1261-L1288)

```diff
-     function yV(VV) {
-       const GV = KV(VV.durationMs, 10, 500),
-         FV = KV(VV.attackMs, 0, GV),
-         {
-           intonation: iV
-         } = VV;
-       return {
-         waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
-         pitchHz: KV(VV.pitchHz, 20, 4e3),
-         glideSemitones: KV(VV.glideSemitones, -24, 24),
-         durationMs: GV,
-         attackMs: FV,
-         releaseMs: KV(VV.releaseMs, 0, GV - FV),
-         lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
-         volume: KV(VV.volume, 0, 2),
-         intonation: {
- ... (12 more removed lines; see GitHub link above)
+         function VU(ii, ui) {
+           return ii.label.replace("{{days}}", String(ui))
+         }
+         const HU = /^[.,;:!?]+/,
+           EU = /(?:^|\s)(?:and|or|with|to|for|of|in|on|by|at|from|than|the|a|an|your)$/i;
+ 
+         function fU(ii) {
+           return "game" === ii.type ? ii.gameAnalyticsId : null
+         }
+         const NU = (0, ei.createContext)(null);
+         var yU = Ui(9739),
+           KU = Ui(899);
+         const cU = {
+           all: "studio:deviceAll",
+           mobile: "studio:deviceMobile",
+           tablet: "studio:deviceTablet",
+ ... (30207 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119, 120];
+ export const ids = [119];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L60` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/119.js#L4-L6) · [Before (L4-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/119.js#L4-L60)

```diff
-   7867: (VV, GV, FV) => {
-     FV.d(GV, {
-       $b: () => HV,
-       B: () => jV,
-       Bb: () => QV,
-       E: () => DV,
-       Eb: () => bV,
-       F: () => GG,
-       Fb: () => sV,
-       Gb: () => SV,
-       I: () => mV,
-       Jb: () => nV,
-       K: () => BV,
-       L: () => fV,
-       Nb: () => PV,
-       O: () => KV,
- ... (41 more removed lines; see GitHub link above)
+   8074: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => ei
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L62-L1045` → after: `L8-L4695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L8-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/119.js#L8-L4695) · [Before (L62-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/119.js#L62-L1045)

```diff
-     const kV = 38,
-       iV = 33.333333333333336,
-       lV = {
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
- ... (968 more removed lines; see GitHub link above)
+     const ei = String.raw`export interface GameApi {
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
+ ... (4672 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L4)

```diff
-   7867: (VV, GV, FV) => {
+   8162: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6-L60` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L6-L7) · [Before (L6-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L6-L60)

```diff
-       $b: () => HV,
-       B: () => jV,
-       Bb: () => QV,
-       E: () => DV,
-       Eb: () => bV,
-       F: () => GG,
-       Fb: () => sV,
-       Gb: () => SV,
-       I: () => mV,
-       Jb: () => nV,
-       K: () => BV,
-       L: () => fV,
-       Nb: () => PV,
-       O: () => KV,
-       Q: () => kV,
-       Qb: () => tV,
- ... (39 more removed lines; see GitHub link above)
+       c: () => Qi,
+       d: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L62-L399` → after: `L9-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L9-L561) · [Before (L62-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L62-L399)

```diff
-     const kV = 38,
-       iV = 33.333333333333336,
-       lV = {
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
- ... (322 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(1470),
+       li = Ui(8168),
+       Gi = Ui(2579),
+       Ii = Ui(4538),
+       vi = Ui(8176),
+       Si = Ui(1366);
+     const Pi = new WeakMap;
+     let Di = 0;
+ 
+     function Zi(ii) {
+       let ui = Pi.get(ii);
+       return void 0 === ui && (ui = Di++, Pi.set(ii, ui)), ui
+     }
+ ... (537 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L402-L406` → after: `L581-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L581-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L581-L845) · [Before (L402-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L402-L406)

```diff
-       hV = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
+       vi = 1.08,
+       Si = .8,
+       Pi = .95,
+       Di = 8,
+       Zi = "[\"')\\]\u300d\u300f\uff09]*",
+       Xi = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zi}$`),
+       Qi = new RegExp(`[?\uff1f]${Zi}$`),
+       zi = new RegExp(`[!\uff01]${Zi}$`),
+       Yi = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       di = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       si = new RegExp(`[${di}]`),
+       Oi = new RegExp(`[${di}]|[^${di}]+`, "g"),
+       ti = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
+ 
+     function Ti(ii) {
+       let ui = 2166136261;
+ ... (249 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L408-L421` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L847-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L847-L878) · [Before (L408-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L408-L421)

```diff
-       QV = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       VG = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
-         AddedId: 65534,
-         MaxAdded: 32,
-         CubeFaces: 6,
-         Failed: 0
+       timedClick: class {
+         constructor(ii, ui, Ui) {
+           var ei;
+           this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ii, this.timeWindowMs = null !== (ei = this.parameters.FW) && void … [truncated]
+         }
+         handleMouseInput(ii) {
+           if (!ii || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(ii) {
+           this.isCompleted = !0, this.resolveRequest(ii)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L423-L448` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L880-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L880-L941) · [Before (L423-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L423-L448)

```diff
-       GG = {
-         Bytes: 88,
-         Inclination: 0,
-         Turbidity: 1,
-         Luminance: 2,
-         Rayleigh: 3,
-         MieCoefficient: 4,
-         MieDirectionalG: 5,
-         Distance: 6,
-         Azimuth: 7,
-         Params: 8,
-         SunPosition: 256,
-         CameraOffsetX: 512,
-         CameraOffsetY: 1024,
-         CameraOffsetZ: 2048,
-         Up: 4096,
- ... (10 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(ii, ui, Ui) {
+           var ei;
+           this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Ri = ii;
+           this.parameters = {
+             ...Ri,
+             MW: Wi.c.clamp(Ri.MW, .05, 1)
+           }, this.progress = null !== (ei = Ri.fW) && void 0 !== ei ? ei : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(ii) {
+           this.isMouseDown = ii
+         }
+         handleTick(ii) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(ii))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L450-L606` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L943-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L943-L989) · [Before (L450-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L450-L606)

```diff
-       FG = {
-         None: 0,
-         InputOverCapacity: 1,
-         InputTruncated: 2,
-         InputUnknownKind: 3,
-         InputNonFinite: 4,
-         NetOverCapacity: 16,
-         NetTruncated: 17,
-         NetOversize: 18,
-         NetBadKind: 19,
-         NetConnUnknown: 20,
-         NetConnBackwards: 21,
-         WorkerOverCapacity: 32,
-         WorkerTruncated: 33,
-         WorkerUnknownKind: 34,
-         TimeNonFinite: 48,
- ... (141 more removed lines; see GitHub link above)
+       precisionBar: class {
+         constructor(ii, ui, Ui) {
+           var ei, Ri, mi, li, Gi;
+           this.resolveRequest = ui, this.tearDownNotification = Ui, this.startTime = void 0, this.speed = void 0, this.im = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const Ii = ii;
+           this.parameters = {
+             ...Ii,
+             speed: null !== (ei = Ii.speed) && void 0 !== ei ? ei : .5,
+             im: Wi.c.clamp(Ii.im, .05, 1),
+             label: null !== (Ri = Ii.label) && void 0 !== Ri ? Ri : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (mi = Ii.icon) && void 0 !== mi ? mi : null,
+             scale: null !== (li = Ii.scale) && void 0 !== li ? li : 1,
+             rotation: null !== (Gi = Ii.rotation) && void 0 !== Gi ? Gi : 0
+           }, this.speed = this.parameters.speed, this.im = this.parameters.im, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L608` → after: `L991-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L991-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L991-L1113) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L608)

```diff
-       kG = 8,
+       rhythmClick: class {
+         constructor(ii, ui, Ui) {
+           this.resolveRequest = ui, this.tearDownNotification = Ui, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = ii, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(ii) {
+           if (!ii || this.isCompleted) return;
+           const ui = this.getOuterCircleProgress();
+           if (ui <= this.parameters.Wm && ui >= -this.parameters.Wm) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Um) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, mi.C)(this.parameters.lm) && this.misses > this.parameters.lm ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (107 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L610-L635` → after: `L1115-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L1115-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/120.js#L1115-L1284) · [Before (L610-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/120.js#L610-L635)

```diff
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
-         CustomAnalyticsEvent: 31,
- ... (10 more removed lines; see GitHub link above)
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
+             exclaimLiftSemitones: 1.5
+           },
+           syllableMs: 60
+ ... (154 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   44102: (VV, GV, FV) => {
+   8120: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L7` → after: `L6-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L6-L108) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L6-L7)

```diff
-       e: () => lV,
-       f: () => fV
+       $: () => Ii,
+       $d: () => zi,
+       Ab: () => ei.W,
+       Ad: () => ei.hc,
+       B: () => ri,
+       Bc: () => ti,
+       Bd: () => ei.kc,
+       Be: () => Su,
+       Dc: () => vu,
+       Eb: () => ei._,
+       Ed: () => ei.nc,
+       F: () => qi,
+       Fb: () => xi,
+       Fe: () => su,
+       Gc: () => si,
+       Gd: () => ei.pc,
+ ... (87 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L9-L10` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L110-L114) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L9-L10)

```diff
-     var kV = FV(27);
-     let iV = !1;
+     var ei = Ui(8128),
+       Ri = Ui(4500);
+     const Wi = Math.round(1e3 / ei.Bc),
+       mi = 4,
+       li = 2;
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L13-L17` → after: `L117-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L117-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L117-L383) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L13-L17)

```diff
-       return iV
-     }
- 
-     function fV(VV) {
-       iV !== VV && (iV = VV, kV.i.wX("replayViewer|videoExportChanged"))
+       return crypto.getRandomValues(new Uint32Array(li))
+     }
+     const Ii = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       vi = 16,
+       Si = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       Pi = 3,
+       Di = {
+         ShowFog: 1,
+ ... (251 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L20-L116` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L386) · [Before (L20-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L20-L116)

```diff
-   10234: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => KV,
-       f: () => lV,
-       h: () => iV
-     });
-     let kV = "/";
- 
-     function iV(VV) {
-       kV = VV
-     }
- 
-     function lV() {
-       return kV
-     }
-     let fV = !1;
- ... (81 more removed lines; see GitHub link above)
+   8113: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L119-L123` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L389-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L389-L390) · [Before (L119-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L119-L123)

```diff
-       e: () => KV,
-       i: () => dV,
-       j: () => fV,
-       m: () => yV,
-       o: () => XV
+       h: () => Wi,
+       k: () => Ri
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L125-L127` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L392-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L392-L396) · [Before (L125-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L125-L127)

```diff
-     var kV = FV(5913);
-     let iV = null,
-       lV = null;
+     var ei = Ui(8120);
+ 
+     function Ri(ii) {
+       return "none" !== ii
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L130-L131` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L399-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L399-L406) · [Before (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L130-L131)

```diff
-       return iV = VV, lV = null, yV(GV), () => {
-         iV === VV && (iV = null, lV = null)
+       if (!ii) return "none";
+       switch (ui) {
+         case ei.rb.Drawn:
+           return "drawn";
+         case ei.rb.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L135-L275` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/121.js#L410-L411) · [Before (L135-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/121.js#L135-L275)

```diff
-     function KV() {
-       return null === lV ? null : {
-         ...lV
-       }
-     }
- 
-     function yV(VV) {
-       var GV;
-       null !== (GV = iV) && void 0 !== GV && GV(VV) && (lV = {
-         ...VV
-       })
-     }
-     const IV = 1;
- 
-     function dV() {
-       return function(VV, GV) {
- ... (125 more removed lines; see GitHub link above)
+     function mi(ii) {
+       return "drawn" === ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L93` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L4-L93)

```diff
-   39330: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => IV,
-       g: () => yV,
-       h: () => KV
-     });
-     var kV = FV(162);
-     const iV = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let lV = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       fV = iV;
-     new Map, new Map, new Map;
- 
-     function KV(VV) {
-       var GV;
-       return null !== (GV = (0, kV.d)(lV, VV)) && void 0 !== GV ? GV : null
-     }
- ... (74 more removed lines; see GitHub link above)
+   8128: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L97-L277` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L37) · [Before (L97-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L97-L277)

```diff
-       j: () => yV,
-       n: () => IV,
-       p: () => KV
-     });
-     var kV = FV(116),
-       iV = FV(2435);
-     const lV = ".bloxdreplay",
-       fV = "application/octet-stream";
- 
-     function KV() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${lV}`
-     }
- 
-     function yV() {
-       return !(0, kV.isMobileApp)()
-     }
- ... (165 more removed lines; see GitHub link above)
+       fb: () => Pi,
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L279-L397` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L39-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L39-L43) · [Before (L279-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L279-L397)

```diff
-       h: () => iV,
-       j: () => KV,
-       l: () => IV,
-       o: () => MV
-     });
-     var kV = FV(42234);
-     const iV = "data-camera-fade",
-       lV = "data-catches-game-presses",
-       fV = "data-camera-fade-layer";
- 
-     function KV(VV) {
-       return VV instanceof Element && VV.hasAttribute(lV)
-     }
-     let yV = null;
- 
-     function IV(VV) {
- ... (103 more removed lines; see GitHub link above)
+       gb: () => Di,
+       hc: () => oi,
+       i: () => si,
+       kb: () => Si,
+       kc: () => Bi,
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L399-L400` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L45-L47) · [Before (L399-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L399-L400)

```diff
-       m: () => jV,
-       n: () => RV,
+       mb: () => vi,
+       mc: () => Ru,
+       nc: () => Ci,
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L403-L456` → after: `L57-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L57-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L57-L64) · [Before (L403-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L403-L456)

```diff
-       x: () => dV
-     });
-     const kV = Math.PI / 2 - .001,
-       iV = .0066 * Math.PI / 180,
-       lV = 2 * Math.PI,
-       fV = 1e-9;
- 
-     function KV(VV, GV) {
-       GV.heading = VV.heading, GV.pitch = VV.pitch
-     }
- 
-     function yV(VV, GV) {
-       const FV = GV - VV;
-       return FV - lV * Math.floor((FV + Math.PI) / lV)
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       tb: () => Ii,
+       w: () => zi,
+       wb: () => gi,
+       wc: () => ci,
+       x: () => Vi,
+       yc: () => mu,
+       z: () => Gu,
+       zb: () => qi
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L458-L832` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L66-L67) · [Before (L458-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L458-L832)

```diff
-     var kV = FV(42383);
-     const iV = -10 * Math.PI / 180,
-       lV = 80 * Math.PI / 180,
-       fV = 10 * Math.PI / 180;
-     let KV = 0,
-       yV = 0;
- 
-     function IV(VV, GV, FV) {
-       const iV = FV * kV.f;
-       KV += VV * iV, yV += GV * iV
-     }
- 
-     function dV(VV) {
-       VV.dragHeading = KV, VV.dragPitch = yV, KV = 0, yV = 0
-     }
- 
- ... (359 more removed lines; see GitHub link above)
+     const ei = 38,
+       Ri = 33.333333333333336,
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L834-L1048` → after: `L69-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L69-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/122.js#L69-L671) · [Before (L834-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/122.js#L834-L1048)

```diff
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
-           translationKey: "enchantments:healthDescription"
-         },
-         "Health Regen": {
- ... (199 more removed lines; see GitHub link above)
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
+         EventsLen: 13,
+         ScenePtr: 14,
+         SceneLen: 15,
+ ... (587 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2)

```diff
- export const ids = [123];
+ export const ids = [122, 123];
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L865` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L4-L865)

```diff
-   9727: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV
-     });
-     var kV = FV(76),
-       iV = FV(1565),
-       lV = FV(1988),
-       fV = FV(1870),
-       KV = FV(1979),
-       yV = FV(8051),
-       IV = FV(1472),
-       dV = FV(7969),
-       XV = FV(1444);
- 
-     function MV(VV) {
-       let {
- ... (846 more removed lines; see GitHub link above)
+   8128: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L868-L970` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L32) · [Before (L868-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L868-L970)

```diff
-       f: () => MV
-     });
-     var kV = FV(1565),
-       iV = FV(1870),
-       lV = FV(1979),
-       fV = FV(1472),
-       KV = FV(10005),
-       yV = FV(9964),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       let {
-         product: GV,
-         disabled: FV,
-         act: iV
-       } = VV;
- ... (87 more removed lines; see GitHub link above)
+       bb: () => Hi,
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L973-L1200` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L37) · [Before (L973-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L973-L1200)

```diff
-       h: () => MV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1565),
-       fV = FV(9964),
-       KV = FV(9998),
-       yV = FV(9738),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       let {
-         product: GV,
-         inReviewQueue: FV
-       } = VV;
-       const {
- ... (212 more removed lines; see GitHub link above)
+       fb: () => Pi,
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1202-L1459` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L39-L40) · [Before (L1202-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1202-L1459)

```diff
-       k: () => eV,
-       o: () => RV,
-       s: () => wV,
-       t: () => IV,
-       w: () => LV
-     });
-     var kV = FV(9755),
-       iV = FV(9775),
-       lV = FV(9767),
-       fV = FV(9964);
-     const KV = {
-         nameMax: kV.o,
-         descriptionMax: kV.g,
-         productMin: kV.r.product.min.toLocaleString(),
-         productMax: kV.r.product.max.toLocaleString(),
-         membershipMin: kV.r.membership.min,
- ... (242 more removed lines; see GitHub link above)
+       gb: () => Di,
+       hc: () => oi,
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1466-L1523` → after: `L57-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L57-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L57-L64) · [Before (L1466-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1466-L1523)

```diff
-       v: () => fV,
-       x: () => yV
-     });
-     var kV = FV(9755);
- 
-     function iV(VV, GV) {
-       const FV = [];
-       return "disabled" === VV.status ? FV.push(VV.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === VV.status || "pendingReview" === VV.status && !GV) && FV.push(VV.status), null === VV.draft || null === VV.live || GV ? lV(VV) && FV.push("changeRejected … [truncated]
-     }
- 
-     function lV(VV) {
-       return ("approved" === VV.status || "disabled" === VV.status) && null !== VV.rejectionReason
-     }
- 
-     function fV(VV) {
-       return null !== VV.rejectionReason
- ... (42 more removed lines; see GitHub link above)
+       tb: () => Ii,
+       w: () => zi,
+       wb: () => gi,
+       wc: () => ci,
+       x: () => Vi,
+       yc: () => mu,
+       z: () => Gu,
+       zb: () => qi
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1525-L1785` → after: `L66-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L66-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L66-L106) · [Before (L1525-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1525-L1785)

```diff
- 
-     function RV(VV, GV) {
-       return jV.filter((FV => VV[FV] !== GV[FV]))
-     }
-   },
-   9741: (VV, GV, FV) => {
-     FV.d(GV, {
-       A: () => gV,
-       E: () => YV,
-       I: () => eV,
-       L: () => LV,
-       c: () => dV,
-       g: () => jV,
-       j: () => MV,
-       n: () => RV,
-       r: () => XV,
- ... (245 more removed lines; see GitHub link above)
+     const ei = 38,
+       Ri = 33.333333333333336,
+       Wi = {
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
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1788-L1805` → after: `L109-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L109-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L109-L112) · [Before (L1788-L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1788-L1805)

```diff
-         "Wood Helmet": [163, 120, 69],
-         "Wood Chestplate": [163, 120, 69],
-         "Wood Leggings": [163, 120, 69],
-         "Wood Boots": [163, 120, 69],
-         "Wood Gauntlets": [163, 120, 69]
-       }
-   },
-   9951: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV
-     });
-     const kV = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
- ... (2 more removed lines; see GitHub link above)
+         NotYet: 0,
+         Drawn: 1,
+         Backstop: 2,
+         HeldBackstop: 3
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1807-L1812` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L114-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L114-L117) · [Before (L1807-L1812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1807-L1812)

```diff
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
+       li = {
+         NotDrawn: 0,
+         Drawn: 1,
+         Paced: 2
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1814-L1819` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L119-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L119-L123) · [Before (L1814-L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1814-L1819)

```diff
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
-         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "starfall"
+       Gi = {
+         Refused: 0,
+         Drawn: 1,
+         Paced: 2,
+         NotDrawn: 3
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1821-L1826` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L125-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L125-L129) · [Before (L1821-L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1821-L1826)

```diff
-       "skyblock:forged:astral-sanguine-magmasteel": {
-         name: "Triune Flame",
-         lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "magmaWave"
+       Ii = {
+         AheadMask: 15,
+         Defaulted: 128,
+         LagsShift: 8,
+         CountMask: 4095
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1828-L1833` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L131-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L131-L141) · [Before (L1828-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1828-L1833)

```diff
-       "skyblock:forged:magmasteel-magmasteel-magmasteel": {
-         name: "Vulcan's Bane",
-         lore: "Forged in the heat of his own rift. It remembers the way down.",
-         damageMultiplier: 1.56,
-         cooldownMultiplier: .83,
-         ability: "magmaWave"
+       vi = {
+         TerrainDrawn: 1,
+         ChunkRequested: 2,
+         ChunkStored: 4,
+         MeshLanded: 8,
+         PlayerChunk: 16,
+         WorldgenQueued: 128,
+         WorldgenGenerated: 256,
+         PlaceWaitOut: 512,
+         PlacedLateNear: 1024,
+         PlacedLateFar: 2048
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1835-L1840` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L143-L145) · [Before (L1835-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1835-L1840)

```diff
-       "skyblock:forged:magmasteel-astral-sanguine": {
-         name: "Comet's Wake",
-         lore: "It leaves a trail of fire through the air, like something falling from very far up.",
-         damageMultiplier: 1.56,
-         cooldownMultiplier: .83,
-         ability: "starfall"
+       Si = {
+         PlayerBound: 32,
+         JoinPreload: 64
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1842-L1847` → after: `L147-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L147-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L147-L166) · [Before (L1842-L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1842-L1847)

```diff
-       "skyblock:forged:magmasteel-sanguine-astral": {
-         name: "Vulcan's Ruin",
-         lore: "The Forge Mother made only one, then sat down for a long while.",
-         damageMultiplier: 1.6,
-         cooldownMultiplier: .83,
-         ability: "warcry"
+       Pi = 18,
+       Di = {
+         ChunksReceived: 0,
+         ChunksStored: 1,
+         JobsSent: 2,
+         JobsDone: 3,
+         JobsInFlight: 4,
+         WorkersLive: 5,
+         WorkersRetired: 6,
+         ViewQueuedPrograms: 7,
+         FirstViewLinkMs: 8,
+         FirstViewTerrainMs: 9,
+         FirstViewHeldMs: 10,
+         FirstViewOtherMs: 11,
+         FirstViewGaps: 12,
+         FirstViewGapMs: 13,
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1849-L1854` → after: `L168-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L168-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L168-L172) · [Before (L1849-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1849-L1854)

```diff
-       "skyblock:forged:magmasteel-iron-stone": {
-         name: "Forgehand",
-         lore: "A smith's sword: plain to look at, and it hits like a hammer.",
-         damageMultiplier: 1.4,
-         cooldownMultiplier: .9,
-         ability: "quake"
+       Zi = {
+         Look: 0,
+         Remesh: 1,
+         CameraSet: 2,
+         Break: 3
```

#### 16. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1856-L1861` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L174-L183) · [Before (L1856-L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1856-L1861)

```diff
-       "skyblock:forged:sanguine-sanguine-sanguine": {
-         name: "Crimson Covenant",
-         lore: "It drinks, and so do you.",
-         damageMultiplier: 1.53,
-         cooldownMultiplier: .83,
-         ability: "bloodPact"
+       Xi = {
+         Block: 0,
+         CanChange: 1,
+         Rule: 2,
+         Area: 3,
+         Refused: 6,
+         Capture: 12,
+         Undos: 13,
+         UndoAgeMs: 14,
+         Words: 15
```

#### 17. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1863-L1868` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L185-L189) · [Before (L1863-L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1863-L1868)

```diff
-       "skyblock:forged:sanguine-astral-moonstone": {
-         name: "Nightbloom",
-         lore: "A red flower that only opens after dark.",
-         damageMultiplier: 1.56,
-         cooldownMultiplier: .83,
-         ability: "eclipseField"
+       Qi = {
+         Default: 0,
+         Cell: 1,
+         Area: 2,
+         Type: 3
```

#### 18. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1870-L1875` → after: `L191-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L191-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L191-L196) · [Before (L1870-L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1870-L1875)

```diff
-       "skyblock:forged:sanguine-iron-wood": {
-         name: "Butcher's Oath",
-         lore: "Heavy, honest and always hungry.",
-         damageMultiplier: 1.35,
-         cooldownMultiplier: .95,
-         ability: "bloodPact"
+       zi = {
+         Length: 1,
+         NotFinite: 2,
+         ZeroDirection: 3,
+         OutOfRange: 4,
+         UnknownKind: 5
```

#### 19. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1877-L1882` → after: `L198-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L198-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L198-L203) · [Before (L1877-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1877-L1882)

```diff
-       "skyblock:forged:moonstone-moonstone-moonstone": {
-         name: "Lunar Requiem",
-         lore: "Swung, it leaves a pale arc that lingers like a second moon.",
-         damageMultiplier: 1.35,
-         cooldownMultiplier: .85,
-         ability: "moonDash"
+       Yi = {
+         SetCamDir: 1,
+         SetCameraZoom: 2,
+         PlayerZoom: 3,
+         ForcedDirection: 4,
+         ScriptedPose: 449
```

#### 20. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1884-L1889` → after: `L205-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L205-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L205-L214) · [Before (L1884-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1884-L1889)

```diff
-       "skyblock:forged:moonstone-astral-moonstone": {
-         name: "Silver Tide",
-         lore: "Pulled by the same moon that pulls the sea.",
-         damageMultiplier: 1.4,
-         cooldownMultiplier: .84,
-         ability: "moonDash"
+       di = {
+         Leaves: 1,
+         SnowDrop: 2,
+         SnowFlurry: 4,
+         Ice: 8,
+         Fireflies: 16,
+         Water: 32,
+         WaterDrip: 64,
+         CrystalGlint: 128,
+         OreGlint: 256
```

#### 21. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1891-L1899` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L216-L219) · [Before (L1891-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1891-L1899)

```diff
-       "skyblock:forged:diamond-diamond-diamond": {
-         name: "Prism Fang",
-         lore: "Every facet catches a different light, and every strike finds a different weakness.",
-         damageMultiplier: 1.29,
-         cooldownMultiplier: .88,
-         ability: "gildedEdge",
-         traits: {
-           crit: 1.8
-         }
+       si = {
+         Low: 0,
+         Default: 1,
+         High: 2
```

#### 22. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1901-L1906` → after: `L221-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L221-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L221-L235) · [Before (L1901-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1901-L1906)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
+       Oi = 16,
+       ti = 262144,
+       Ti = 524288,
+       qi = 8,
+       gi = 1,
+       ri = {
+         Edit: 0,
+         Sent: 1,
+         Done: 2,
+         Failed: 3,
+         Shown: 4,
+         Replaced: 5,
+         Emptied: 6,
+         Stale: 7,
+         Audit: 8
```

#### 23. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1908-L1916` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L237-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L237-L241) · [Before (L1908-L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1908-L1916)

```diff
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
-         }
+       ki = {
+         Empty: 1,
+         OldGeneration: 2,
+         Waiting: 4,
+         KeptLast: 8
```

#### 24. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1918-L1927` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L243-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L243-L250) · [Before (L1918-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1918-L1927)

```diff
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
-         }
+       ji = 6,
+       ni = 1,
+       Vi = {
+         SetCamDir: 0,
+         Forced: 1,
+         ScriptedTake: 2,
+         ScriptedPose: 3,
+         ScriptedRelease: 4
```

#### 25. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1929-L1934` → after: `L252-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L252-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L252-L278) · [Before (L1929-L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1929-L1934)

```diff
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
+       Hi = {
+         KeyDown: 1,
+         KeyUp: 2,
+         MouseMove: 3,
+         MouseDown: 4,
+         MouseUp: 5,
+         Wheel: 6,
+         TouchStart: 7,
+         TouchMove: 8,
+         TouchEnd: 9,
+         TouchCancel: 10,
+         PointerLock: 11,
+         Resize: 12,
+         Focus: 13,
+         Blur: 14,
+         UiPrefs: 15,
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1936-L1941` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L280-L283) · [Before (L1936-L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1936-L1941)

```diff
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
+       Ei = {
+         Frame: 1,
+         Open: 2,
+         Close: 3
```

#### 27. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1943-L1948` → after: `L285-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L285-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L285-L337) · [Before (L1943-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1943-L1948)

```diff
-       "skyblock:forged:stone-stone-stone": {
-         name: "Quarryman's Cleaver",
-         lore: "Chipped from one block of stone, handle and all.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "quake"
+       fi = {
+         RawMessage: 1,
+         CoreErrors: 2,
+         LocalHurt: 16,
+         AttackHit: 17,
+         HealthChanged: 18,
+         LocalPlayerBound: 19,
+         ConnectionState: 20,
+         ReconnectGrace: 5,
+         GameCalls: 96,
+         JoinPreloadEnded: 6,
+         LocalTeleported: 21,
+         PhysicsType: 22,
+         VehicleEffect: 23,
+         InputAction: 24,
+         ZoomChanged: 25,
+ ... (37 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1950-L1957` → after: `L339-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L339-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L339-L671) · [Before (L1950-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1950-L1957)

```diff
-       "skyblock:forged:wood-wood-wood": {
-         name: "Lorenzo's Lesson",
-         lore: "Courage matters more than the blade. This one is mostly courage.",
-         damageMultiplier: 1.06,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       }
-     }
+       Ni = {
+         EntityInfo: 1,
+         EntityTable: 2,
+         CoreErrors: 4,
+         Other: 8,
+         NetSession: 16,
+         ItemsUi: 32,
+         PlayerHud: 64,
+         GameCalls: 128
+       },
+       yi = 4,
+       Ki = 4,
+       ci = 65535,
+       oi = {
+         Open: 1,
+         TooLarge: 2,
+ ... (317 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1959` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L673) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1959)

```diff
-   9775: (VV, GV, FV) => {
+   39216: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1962-L1965` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L677) · [Before (L1962-L1965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1962-L1965)

```diff
-       g: () => gV,
-       i: () => jV,
-       m: () => XV,
-       p: () => MV
+       g: () => Wi
```

#### 31. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1967-L1973` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L679-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L679-L680) · [Before (L1967-L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1967-L1973)

```diff
-     var kV = FV(9778),
-       iV = FV(9791),
-       lV = FV(9784),
-       fV = FV(162);
-     const KV = new Set(["Air", "Unloaded", "temp"]),
-       yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       IV = new Set(kV.f);
+     var ei = Ui(121),
+       Ri = Ui(806);
```

#### 32. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1975-L1985` → after: `L682-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L682-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L682-L701) · [Before (L1975-L1985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1975-L1985)

```diff
-     function dV(VV) {
-       var GV;
-       return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
-     }
- 
-     function XV(VV) {
-       return IV.has(VV)
-     }
- 
-     function MV(VV) {
-       return dV(VV) || XV(VV)
+     function Wi(ii, ui, Ui) {
+       if ("webgpu" === ii) return Ui ? ((0, ei.seedGpuVendor)(Ui), {
+         vendor: Ui,
+         renderer: ""
+       }) : null;
+       try {
+         const Ui = vi(ii, ui);
+         "webgl" === ii && Ui && (0, Ri.A)(Ui);
+         const Wi = null === Ui || void 0 === Ui ? void 0 : Ui.getExtension("WEBGL_debug_renderer_info");
+         if (Ui && Wi) {
+           const ii = String(Ui.getParameter(Wi.UNMASKED_VENDOR_WEBGL)),
+             ui = String(Ui.getParameter(Wi.UNMASKED_RENDERER_WEBGL));
+           return (0, ei.seedGpuVendor)(ii), (0, Ri.E)(ii, ui), {
+             vendor: ii,
+             renderer: ui
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1987` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L703-L704) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1987)

```diff
-     const LV = ["SuperGem", "MemberCore"];
+     const mi = !0;
+     let li = !1;
```

#### 34. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1990` → after: `L707-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L707-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L707-L717) · [Before (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1990)

```diff
-       return LV.includes(VV)
+       const ui = [];
+       try {
+         const Ui = vi("webgl", ii);
+         if (Ui) {
+           const ii = Ui.getExtension("WEBGL_debug_renderer_info"),
+             ei = [Ui.VENDOR, Ui.RENDERER, ...ii ? [ii.UNMASKED_VENDOR_WEBGL, ii.UNMASKED_RENDERER_WEBGL] : []];
+           ui.push(...ei.map((ii => String(Ui.getParameter(ii)))))
+         }
+       } catch {}
+       const Ui = ui.join(" ");
+       li = mi && /PowerVR|Imagination/.test(Ui) && Ui.includes("ANGLE"), li && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 35. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1995` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L721) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1995)

```diff
-       return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
+       return li
```

#### 36. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1998-L2000` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L724-L725) · [Before (L1998-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L1998-L2000)

```diff
-     function gV(VV) {
-       var GV, FV;
-       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
+     function vi(ii, ui) {
+       return "transferControlToOffscreen" in ui ? "webgl" === ii ? ui.getContext("webgl2") : ui.getContext("webgl") : ui.getContext("webgl2")
```

#### 37. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2003` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L728) · [Before (L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2003)

```diff
-   9755: (VV, GV, FV) => {
+   39229: (ii, ui, Ui) => {
```

#### 38. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2005` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L730) · [Before (L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2005)

```diff
-       b: () => LV,
+       c: () => Ii,
```

#### 39. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2007-L2015` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L732) · [Before (L2007-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2007-L2015)

```diff
-       g: () => KV,
-       h: () => XV,
-       l: () => IV,
-       m: () => dV,
-       o: () => fV,
-       r: () => yV,
-       s: () => kV,
-       u: () => jV,
-       w: () => lV
+       h: () => Si
```

#### 40. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2017-L2018` → after: `L734-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L734-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L734-L739) · [Before (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2017-L2018)

```diff
-     const kV = 32,
-       iV = new RegExp(`^[a-z0-9_]{1,${kV}}$`);
+     var ei = Ui(966),
+       Ri = Ui(6235),
+       Wi = Ui(121),
+       mi = Ui(799),
+       li = Ui(1047);
+     const Gi = new Set;
```

#### 41. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2020-L2032` → after: `L741-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L741-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L741-L760) · [Before (L2020-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2020-L2032)

```diff
-     function lV(VV) {
-       return "string" === typeof VV && iV.test(VV)
-     }
-     const fV = 40,
-       KV = 200,
-       yV = {
-         product: {
-           min: 250,
-           max: 1e4
-         },
-         membership: {
-           min: 1,
-           max: 10
+     function Ii() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gi;
+       if (li.f) return;
+       const ui = (0, Wi.pageOperatingSystem)();
+       if ("android" !== ui && "windows" !== ui) return;
+       if ("windows" === ui) {
+         if ((0, li.d)("webgl_default")) return;
+         return ii => "qualcomm" === (0, Wi.normaliseGpuVendor)((0, mi.e)(ii).vendor)
+       }
+       const Ui = (0, ei.n)();
+       return null !== Ui && ii.has(Ui) ? ii => (0, ei.l)((0, mi.e)(ii).vendor, Ui) : "compat" === (0, Ri.f)() ? function(ii) {
+         if (null !== ii && Ri.d.has(ii)) return;
+         return ui => {
+           const {
+             vendor: Ui,
+             architecture: li
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2034-L2043` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L762) · [Before (L2034-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2034-L2043)

```diff
-       },
-       IV = {
-         product: 30,
-         membership: 5
-       },
-       dV = 100,
-       XV = 20;
- 
-     function MV(VV) {
-       return void 0 !== VV.draft && null !== VV.draft && "rejected" !== VV.status
+       }(Ui) : void 0
```

#### 43. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2046-L2047` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L766-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L766-L767) · [Before (L2046-L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2046-L2047)

```diff
-     function LV(VV) {
-       return "pendingReview" === VV.status && (void 0 === VV.reviewedAt || null === VV.reviewedAt)
+     function Si(ii, ui) {
+       return "override" === ii ? () => !0 : ui()
```

#### 44. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L2049-L2068` → after: `L769-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L769-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/123.js#L769-L783) · [Before (L2049-L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/123.js#L2049-L2068)

```diff
-     const jV = 50
-   },
-   9778: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV,
-       f: () => iV
-     });
-     const kV = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       iV = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   9924: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV,
-       e: () => lV
-     });
-     var kV = FV(9845);
- ... (4 more removed lines; see GitHub link above)
+     async function Pi() {
+       try {
+         const ii = Ii(),
+           ui = navigator.gpu;
+         if (void 0 === ii || void 0 === ui) return !1;
+         const Ui = await (0, mi.n)(ui, {
+           seed: !1,
+           compatibility: ii
+         });
+         return "string" !== typeof Ui && Ui.compatibility && !(0, mi.j)(Ui.adapter)
+       } catch (ii) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", ii), !1
+       }
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [124, 706];
+ export const ids = [122, 124];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   54771: (VV, GV, FV) => {
+   43984: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L359` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L6-L7) · [Before (L6-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L6-L359)

```diff
-       b: () => LV,
-       f: () => MV,
-       h: () => XV,
-       i: () => IV,
-       l: () => fV,
-       m: () => dV,
-       o: () => KV
-     });
-     var kV = FV(76),
-       iV = FV(54746),
-       lV = FV(54752);
-     const fV = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new iV.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (VV => {
-           this.setStatus(VV)
-         }), (() => {
- ... (338 more removed lines; see GitHub link above)
+       d: () => ei,
+       h: () => Ri
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L361-L397` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L9-L10) · [Before (L361-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L361-L397)

```diff
-     var kV = FV(27);
-     async function iV(VV, GV, kV) {
-       const [{
-         clientSideServerUrls: iV
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: lV
-       }, {
-         gameBridge: fV
-       }] = await Promise.all([Promise.resolve().then((() => FV(1572))), Promise.resolve().then((() => FV(1475))), Promise.resolve().then((() => FV(2645)))]), KV = fV.latest("connectedGame").websocketUrl;
-       if (!KV) throw new Error("AI Helper: not connected to a game server");
-       const yV = `${iV.getHttpUrlFromWebSocketUrl(KV)}${VV}`;
-       return await lV(yV, GV, {
-         retries: 0,
-         signal: kV
-       })
-     }
- ... (21 more removed lines; see GitHub link above)
+     const ei = "The world isn't loaded, so no blocks can be seen.",
+       Ri = "The world isn't loaded, so nothing in it can be seen."
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L399` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L12) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L399)

```diff
-   54752: (VV, GV, FV) => {
+   8128: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L401` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L14-L15) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L401)

```diff
-       A: () => TV,
+       $b: () => ri,
+       Ab: () => xi,
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L403-L404` → after: `L17-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L17-L23) · [Before (L403-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L403-L404)

```diff
-       C: () => OV,
-       F: () => mV,
+       Bb: () => Ai,
+       Bc: () => Ri,
+       Cb: () => Mi,
+       Dc: () => vu,
+       E: () => yi,
+       G: () => lu,
+       Gb: () => ai,
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L407` → after: `L26-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L26-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L26-L43) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L407)

```diff
-       c: () => jV,
+       Jb: () => bi,
+       M: () => fi,
+       Mb: () => Wu,
+       O: () => mi,
+       Pb: () => eu,
+       Rb: () => iu,
+       S: () => li,
+       Ub: () => Ji,
+       W: () => ei,
+       Yb: () => Li,
+       Zb: () => wi,
+       _: () => Wi,
+       ac: () => ki,
+       b: () => Ti,
+       bb: () => Hi,
+       d: () => ti,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L410-L411` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L50-L51) · [Before (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L410-L411)

```diff
-       j: () => EV,
-       k: () => rV,
+       kb: () => Si,
+       kc: () => Bi,
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L413-L414` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L53-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L53-L58) · [Before (L413-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L413-L414)

```diff
-       n: () => aV,
-       o: () => BV,
+       mb: () => vi,
+       mc: () => Ru,
+       nc: () => Ci,
+       p: () => ni,
+       pb: () => Gi,
+       pc: () => uu,
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L416` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L60-L63) · [Before (L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L416)

```diff
-       s: () => dV,
+       qc: () => Uu,
+       r: () => Iu,
+       sb: () => Ei,
+       sc: () => Ki,
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L419` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L67-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L67-L72) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L419)

```diff
-       y: () => uV
+       wb: () => gi,
+       wc: () => ci,
+       x: () => Vi,
+       yc: () => mu,
+       z: () => Gu,
+       zb: () => qi
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L421-L426` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L74-L75) · [Before (L421-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L421-L426)

```diff
-     var kV = FV(76),
-       iV = FV(169),
-       lV = FV(54754),
-       fV = FV(5171),
-       KV = FV(54746);
-     const yV = "Super Bot.xd",
+     const ei = 38,
+       Ri = 33.333333333333336,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L428-L16327` → after: `L77-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L77-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L77-L114) · [Before (L428-L16327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L428-L16327)

```diff
-         ovh: {
-           name: yV,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: yV,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         },
-         openai: {
-           name: yV,
-           temperature: 1,
-           nativeTools: !0,
- ... (15884 more removed lines; see GitHub link above)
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
+         EventsLen: 13,
+         ScenePtr: 14,
+         SceneLen: 15,
+ ... (22 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16329-L16356` → after: `L116-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L116-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L116-L120) · [Before (L16329-L16356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16329-L16356)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
- ... (12 more removed lines; see GitHub link above)
+       mi = {
+         NotYet: 0,
+         Drawn: 1,
+         Backstop: 2,
+         HeldBackstop: 3
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16358-L16385` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L122-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L122-L125) · [Before (L16358-L16385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16358-L16385)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
- ... (12 more removed lines; see GitHub link above)
+       li = {
+         NotDrawn: 0,
+         Drawn: 1,
+         Paced: 2
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16387-L16414` → after: `L127-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L127-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L127-L131) · [Before (L16387-L16414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16387-L16414)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. index.js"
- ... (12 more removed lines; see GitHub link above)
+       Gi = {
+         Refused: 0,
+         Drawn: 1,
+         Paced: 2,
+         NotDrawn: 3
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16416-L16443` → after: `L133-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L133-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L133-L204) · [Before (L16416-L16443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16416-L16443)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
- ... (12 more removed lines; see GitHub link above)
+       Ii = {
+         AheadMask: 15,
+         Defaulted: 128,
+         LagsShift: 8,
+         CountMask: 4095
+       },
+       vi = {
+         TerrainDrawn: 1,
+         ChunkRequested: 2,
+         ChunkStored: 4,
+         MeshLanded: 8,
+         PlayerChunk: 16,
+         WorldgenQueued: 128,
+         WorldgenGenerated: 256,
+         PlaceWaitOut: 512,
+         PlacedLateNear: 1024,
+ ... (56 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16445-L16463` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L206-L211) · [Before (L16445-L16463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16445-L16463)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
-             type: "string",
-             description: "Only the World Code to add"
- ... (3 more removed lines; see GitHub link above)
+       Yi = {
+         SetCamDir: 1,
+         SetCameraZoom: 2,
+         PlayerZoom: 3,
+         ForcedDirection: 4,
+         ScriptedPose: 449
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16465-L16488` → after: `L213-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L213-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L213-L222) · [Before (L16465-L16488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16465-L16488)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: fV,
-           search: {
-             type: "string",
- ... (8 more removed lines; see GitHub link above)
+       di = {
+         Leaves: 1,
+         SnowDrop: 2,
+         SnowFlurry: 4,
+         Ice: 8,
+         Fireflies: 16,
+         Water: 32,
+         WaterDrip: 64,
+         CrystalGlint: 128,
+         OreGlint: 256
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16490-L16494` → after: `L224-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L224-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L224-L243) · [Before (L16490-L16494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16490-L16494)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
+       si = {
+         Low: 0,
+         Default: 1,
+         High: 2
+       },
+       Oi = 16,
+       ti = 262144,
+       Ti = 524288,
+       qi = 8,
+       gi = 1,
+       ri = {
+         Edit: 0,
+         Sent: 1,
+         Done: 2,
+         Failed: 3,
+         Shown: 4,
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16496-L16506` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L245-L249) · [Before (L16496-L16506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16496-L16506)

```diff
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+       ki = {
+         Empty: 1,
+         OldGeneration: 2,
+         Waiting: 4,
+         KeptLast: 8
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16508-L16526` → after: `L251-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L251-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L251-L258) · [Before (L16508-L16526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16508-L16526)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "switch_to_world_code",
-       title: "Go to World Code",
-       description: "For a code block: closes it and opens World Code, with a request waiting in World Code's AI Helper",
-       inputSchema: {
-         type: "object",
-         properties: {
-           request: {
-             type: "string",
-             description: "What to ask there; left out, it asks to add the answer's World Code part"
- ... (3 more removed lines; see GitHub link above)
+       ji = 6,
+       ni = 1,
+       Vi = {
+         SetCamDir: 0,
+         Forced: 1,
+         ScriptedTake: 2,
+         ScriptedPose: 3,
+         ScriptedRelease: 4
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16528-L16554` → after: `L260-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L260-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L260-L286) · [Before (L16528-L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16528-L16554)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
-             type: "string",
-             description: "One short question"
- ... (11 more removed lines; see GitHub link above)
+       Hi = {
+         KeyDown: 1,
+         KeyUp: 2,
+         MouseMove: 3,
+         MouseDown: 4,
+         MouseUp: 5,
+         Wheel: 6,
+         TouchStart: 7,
+         TouchMove: 8,
+         TouchEnd: 9,
+         TouchCancel: 10,
+         PointerLock: 11,
+         Resize: 12,
+         Focus: 13,
+         Blur: 14,
+         UiPrefs: 15,
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16556-L16574` → after: `L288-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L288-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L288-L291) · [Before (L16556-L16574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16556-L16574)

```diff
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
-             type: "string",
-             description: "2 to 5 short steps, one per line, each small enough to build and try on its own"
- ... (3 more removed lines; see GitHub link above)
+       Ei = {
+         Frame: 1,
+         Open: 2,
+         Close: 3
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16576-L16594` → after: `L293-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L293-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L293-L345) · [Before (L16576-L16594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16576-L16594)

```diff
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
-             type: "string",
-             description: "One short sentence about the game, under 120 characters"
- ... (3 more removed lines; see GitHub link above)
+       fi = {
+         RawMessage: 1,
+         CoreErrors: 2,
+         LocalHurt: 16,
+         AttackHit: 17,
+         HealthChanged: 18,
+         LocalPlayerBound: 19,
+         ConnectionState: 20,
+         ReconnectGrace: 5,
+         GameCalls: 96,
+         JoinPreloadEnded: 6,
+         LocalTeleported: 21,
+         PhysicsType: 22,
+         VehicleEffect: 23,
+         InputAction: 24,
+         ZoomChanged: 25,
+ ... (37 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16596-L16614` → after: `L347-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L347-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L347-L355) · [Before (L16596-L16614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16596-L16614)

```diff
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
-             type: "string",
-             description: "The file's path, e.g. shop.js"
- ... (3 more removed lines; see GitHub link above)
+       Ni = {
+         EntityInfo: 1,
+         EntityTable: 2,
+         CoreErrors: 4,
+         Other: 8,
+         NetSession: 16,
+         ItemsUi: 32,
+         PlayerHud: 64,
+         GameCalls: 128
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16616-L16627` → after: `L357-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L357-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L357-L371) · [Before (L16616-L16627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16616-L16627)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_world_code",
-       title: "Look at World Code",
-       description: "For a code block: shows every World Code file, so the answer can change World Code itself",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+       yi = 4,
+       Ki = 4,
+       ci = 65535,
+       oi = {
+         Open: 1,
+         TooLarge: 2,
+         NothingStaged: 3,
+         NotPlayback: 4,
+         NotOpen: 5,
+         BadValue: 6,
+         Crop: 7,
+         NotLive: 8,
+         ModuleLoad: 9,
+         ModuleTrap: 10,
+         Port: 11
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16629-L16645` → after: `L373-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L373-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L373-L395) · [Before (L16629-L16645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16629-L16645)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_chunk",
-       title: "Look at blocks in the world",
-       description: "Shows the blocks in one 32 by 32 by 32 chunk of the world, layer by layer, and where the player is. Only chunks near the player can be seen",
-       inputSchema: {
-         type: "object",
-         properties: {
-           position: {
-             type: "string",
-             description: 'Any "x y z" in the chunk; left out, the chunk the player is in'
-           }
-         },
- ... (1 more removed lines; see GitHub link above)
+       Fi = {
+         Busy: 0,
+         Range: 1,
+         OtherBody: 2,
+         TooLarge: 3,
+         Corrupt: 4,
+         Ended: 5
+       },
+       xi = 88,
+       ai = 0,
+       Ai = 24,
+       Mi = 48,
+       bi = 80,
+       Ji = {
+         FilePartDone: 526,
+         FileDone: 527,
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16647-L16658` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L397-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L397-L401) · [Before (L16647-L16658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16647-L16658)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_game_state",
-       title: "Look at the game",
-       description: "Shows what the creator sees in their world now: where they stand, their health, creative mode, what they hold and their inventory, and the players and mobs near them",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+       wi = {
+         ToggleRecording: 0,
+         SaveClip: 1,
+         ViewerOpened: 2,
+         ViewerClosed: 3
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16660-L16676` → after: `L403-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L403-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L403-L406) · [Before (L16660-L16676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16660-L16676)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "fetch_url",
-       title: "Read a docs page",
-       description: `Reads a page of Bloxd's docs as Markdown. ${kV.l} lists every page with its link; then read the page, or the part of a long page, you need`,
-       inputSchema: {
-         type: "object",
-         properties: {
-           url: {
-             type: "string",
-             description: `${kV.l}, or a page it links to`
-           }
-         },
- ... (1 more removed lines; see GitHub link above)
+       Bi = {
+         Clip: 0,
+         Recording: 1,
+         Edited: 2
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16678-L16698` → after: `L408-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L408-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L408-L424) · [Before (L16678-L16698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16678-L16698)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "get_docs",
-       title: "Read the docs",
-       description: "Lists every api method, callback or client option, a line each, or shows the full docs of one of them: its arguments, what it returns and an example",
-       inputSchema: {
-         type: "object",
-         properties: {
-           list: {
-             type: "string",
-             description: `${lV}, to list every one of them`
-           },
-           name: {
- ... (5 more removed lines; see GitHub link above)
+       Li = {
+         RecordingStarted: 0,
+         RecordingStopped: 1,
+         RecordingDiscarded: 2,
+         ClipSaved: 3,
+         ClipEmpty: 4,
+         ClippingNotOn: 5,
+         Disallowed: 6,
+         ClippingOn: 7,
+         ClippingOff: 8,
+         LimitReached: 9,
+         ClipSettingsChanged: 10,
+         SaveBusy: 11,
+         CloseViewerFirst: 12,
+         FileDiscarded: 13,
+         SaveFailed: 14,
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16700-L16716` → after: `L426-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L426-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L426-L430) · [Before (L16700-L16716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16700-L16716)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
-           }
-         },
- ... (1 more removed lines; see GitHub link above)
+       Ci = {
+         Cleared: 0,
+         Text: 1,
+         Int: 2,
+         Double: 3
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16718-L16734` → after: `L432-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L432-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L432-L436) · [Before (L16718-L16734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16718-L16734)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
-           }
-         },
- ... (1 more removed lines; see GitHub link above)
+       iu = 65535,
+       uu = {
+         FlyingText: 1,
+         PlayerKilled: 2,
+         Killfeed: 3
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16736-L16752` → after: `L438-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L438-L443) · [Before (L16736-L16752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16736-L16752)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
-           }
-         },
- ... (1 more removed lines; see GitHub link above)
+       Uu = {
+         None: 0,
+         Paused: 1,
+         Playing: 2,
+         Cropping: 3,
+         Loading: 4
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16754-L16765` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L445-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L445-L450) · [Before (L16754-L16765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16754-L16765)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+       eu = 2,
+       Ru = {
+         UiText: 0,
+         Environment: 6,
+         Hud: 12,
+         Count: 19
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16767-L16780` → after: `L452-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L452-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L452-L694) · [Before (L16767-L16780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16767-L16780)

```diff
-       annotations: KV,
-       _meta: {
-         isLookup: !0
-       }
-     }];
- 
-   function IV(VV) {
-     return yV.some((GV => GV.name === VV))
-   }
- 
-   function dV(VV) {
-     var GV;
-     return !0 === (null === (GV = XV(VV)._meta) || void 0 === GV ? void 0 : GV.isLookup)
-   }
+       Wu = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
+       mu = {
+         SkyTable: 600,
+         SkyImagesReady: 601,
+         SkyTableHeaderBytes: 8,
+         SkyTableEntryBytes: 92,
+         SkyImagesReadyBytes: 32,
+         KindNone: 0,
+         KindCustom: 1,
+         KindEarth: 2,
+         AddedId: 65534,
+         MaxAdded: 32,
+         CubeFaces: 6,
+         Failed: 0
+       },
+       lu = {
+ ... (227 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16782-L16807` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L696-L699) · [Before (L16782-L16807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16782-L16807)

```diff
-   function XV(VV) {
-     const GV = yV.find((GV => GV.name === VV));
-     if (!GV) throw new Error(`No AI Helper tool ${VV}`);
-     return GV
-   }
- }, 54762: (VV, GV, FV) => {
-   FV.d(GV, {
-     A: () => yV,
-     d: () => KV,
-     e: () => LV,
-     f: () => OV,
-     h: () => tV,
-     l: () => eV,
-     m: () => RV,
-     p: () => YV,
-     r: () => gV,
- ... (10 more removed lines; see GitHub link above)
+     function vi(ii) {
+       var ui, Ui;
+       const ei = (0, Wi.k)();
+       return ei ? null === (ui = (0, Ri.e)(ei.api, ii[0], ii[1], ii[2])) || void 0 === ui || null === (Ui = ui.persisted) || void 0 === Ui ? void 0 : Ui.shared : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16815-L16833` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L702-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L702-L703) · [Before (L16815-L16833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16815-L16833)

```diff
-   function IV(VV, GV) {
-     const FV = "custom" === GV ? "That server" : lV.t[GV].shortName;
-     switch (VV) {
-       case "badKey":
-         return `${FV} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${FV} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === GV ? "Claude didn't accept your key: check it, or make a new one." : "custom" === GV ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === GV ? "That server stopped your key for now: it has used all it can." : `${FV} stopped your key for now: it has used all it can. Check it on ${FV}'s website.`;
-       case "blocked":
-         return `${FV} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Si(ii) {
+       return `${ii[0]},${ii[1]},${ii[2]}`
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16835-L16842` → after: `L705-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L705-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L705-L707) · [Before (L16835-L16842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16835-L16842)

```diff
-   }
-   const dV = 16,
-     XV = 48,
-     MV = 240;
- 
-   function LV(VV) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${VV?` Your ${VV.name} call${VV.path?` for ${VV.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     const Pi = new Map;
+     let Di = null,
+       Zi = 0;
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16844-L16908` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L709-L710) · [Before (L16844-L16908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16844-L16908)

```diff
-   function jV(VV) {
-     var GV;
-     const FV = VV.at(-1);
-     if (!FV || null !== (0, fV.l)(FV.name, FV.args) || function(VV) {
-         try {
-           return JSON.parse(VV), !0
-         } catch {
-           return !1
-         }
-       }(FV.args)) return;
-     const kV = null === (GV = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(FV.args)) || void 0 === GV ? void 0 : GV[1];
-     return {
-       name: FV.name || "write_file",
-       path: kV
-     }
-   }
- ... (49 more removed lines; see GitHub link above)
+     function Xi() {
+       return Zi
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16912-L16923` → after: `L713-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L713-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L713-L725) · [Before (L16912-L16923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16912-L16923)

```diff
-   function oV(VV) {
-     let GV = VV.length;
-     const FV = VV.lastIndexOf("<tool_call"); - 1 === FV || VV.includes("</tool_call>", FV) || (GV = FV);
-     const kV = [...VV.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((GV => null === function(VV, GV) {
-       let FV = 0,
-         kV = !1;
-       for (let iV = GV; iV < VV.length; iV++) {
-         const GV = VV[iV];
-         if (kV) "\\" === GV ? iV++ : '"' === GV && (kV = !1);
-         else if ('"' === GV) kV = !0;
-         else if ("{" === GV) FV++;
-         else if ("}" === GV && (FV--, 0 === FV)) return iV + 1
+     function Qi(ii) {
+       const ui = null !== Di && Di.key === Si(ii.pos) ? Di.type : null;
+       if (null === ui) return ii;
+       let Ui = null;
+       if ("Iron" === ui) {
+         const {
+           cachedPasskey: ui,
+           ...ei
+         } = zi(ii.pos);
+         Ui = {
+           iI: null !== ui && void 0 !== ui ? ui : [0, 0, 0, 0],
+           ...ei
+         }
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16925-L17081` → after: `L727-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L727-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L727-L730) · [Before (L16925-L17081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L16925-L17081)

```diff
-       return null
-     }(VV, GV.index)));
-     return kV && kV.index < GV && (GV = kV.index), VV.slice(0, GV).replace(/```[\w-]*\s*$/, "").trim()
-   }
- 
-   function OV(VV, GV) {
-     let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: lV,
-       reasoning: fV,
-       KFV: yV,
-       isCutShort: IV,
-       nativeCalls: LV = []
-     } = GV, RV = lV.replace(/<think>[\s\S]*?<\/think>/g, ""), eV = "" === kV ? RV.trim() : function(VV, GV) {
-       var FV, kV;
- ... (141 more removed lines; see GitHub link above)
+       return {
+         ...ii,
+         type: ui,
+         ironChest: Ui
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17121-L17163` → after: `L734-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L734-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L734-L791) · [Before (L17121-L17163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17121-L17163)

```diff
-   function dV(VV) {
-     var GV;
-     return null !== (GV = VV.find((VV => "smart" === VV.tier))) && void 0 !== GV ? GV : VV[0]
-   }
- }, 54764: (VV, GV, FV) => {
-   FV.d(GV, {
-     b: () => KV,
-     f: () => yV,
-     i: () => fV,
-     j: () => XV,
-     n: () => IV,
-     o: () => dV,
-     q: () => iV,
-     t: () => kV
-   });
-   const kV = {
- ... (27 more removed lines; see GitHub link above)
+     function zi(ii) {
+       const ui = vi(ii),
+         Ui = null === ui || void 0 === ui ? void 0 : ui.ownerDbId,
+         ei = function(ii) {
+           var ui;
+           let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vi(ii);
+           const ei = Si(ii),
+             Ri = Pi.get(ei);
+           return Ri ? Ri.lastOpened < (null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.passkeyLastUpdated) && void 0 !== ui ? ui : 0) ? (Pi.delete(ei), null) : [...Ri.iI] : null
+         }(ii, ui);
+       return void 0 === Ui ? {
+         cachedPasskey: ei
+       } : {
+         ownerDbId: Ui,
+         cachedPasskey: ei
+       }
+ ... (42 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17165-L17170` → after: `L793-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L793-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L793-L837) · [Before (L17165-L17170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17165-L17170)

```diff
-       custom: {
-         id: "custom",
-         name: "Other AI server",
-         shortName: "your AI",
-         baseUrl: "",
-         keyPage: ""
+       di = {
+         writeOnBoard(ii) {
+           var ui;
+           let {
+             pos: Ui,
+             text: ei,
+             Rv: Ri,
+             textSize: mi
+           } = ii;
+           null === (ui = (0, Wi.k)()) || void 0 === ui || ui.send(li.e.UpdateBoard, (0, li.lb)({
+             Uv: Ui,
+             ev: ei,
+             Rv: Ri,
+             Wv: mi
+           }))
+         },
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17172-L17194` → after: `L839-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L839-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L839-L848) · [Before (L17172-L17194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17172-L17194)

```diff
-     },
-     iV = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     lV = new Set(Object.values(kV).flatMap((VV => "" === VV.baseUrl ? [] : [new URL(VV.baseUrl).host])));
- 
-   function fV(VV) {
-     return lV.has(new URL(VV).host)
-   }
- 
-   function KV(VV) {
-     return VV.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
- 
-   function yV(VV) {
-     return VV.startsWith("sk-or-") ? "openrouter" : VV.startsWith("sk-ant-") ? "anthropic" : VV.startsWith("AIza") ? "gemini" : VV.startsWith("sk-") ? "openai" : null
-   }
- 
- ... (7 more removed lines; see GitHub link above)
+   },
+   43975: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Si,
+       f: () => mi,
+       j: () => vi
+     });
+     var ei = Ui(43919),
+       Ri = Ui(8104),
+       Wi = Ui(41913);
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17196-L17201` → after: `L850-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L850-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L850-L853) · [Before (L17196-L17201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17196-L17201)

```diff
-   function dV(VV) {
-     let GV;
-     try {
-       GV = new URL(VV.trim())
-     } catch {
-       return null
+     function mi() {
+       var ii;
+       const ui = null === (ii = (0, Wi.k)()) || void 0 === ii ? void 0 : ii.api.localId;
+       return void 0 === ui || ui === ei.Sc ? null : String(ui)
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17203-L17223` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L855-L856) · [Before (L17203-L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17203-L17223)

```diff
-     const FV = "localhost" === GV.hostname || "127.0.0.1" === GV.hostname;
-     return "https:" !== GV.protocol && ("http:" !== GV.protocol || !FV) || GV.username || GV.password || GV.search ? null : `${GV.origin}${GV.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
- 
-   function XV(VV, GV) {
-     let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === VV && GV ? new URL(GV).host : FV ? kV[VV].shortName : kV[VV].name
-   }
- }, 54754: (VV, GV, FV) => {
-   FV.d(GV, {
-     b: () => TV,
-     c: () => jV,
-     f: () => RV,
-     j: () => qV,
-     n: () => tV,
-     r: () => OV
- ... (5 more removed lines; see GitHub link above)
+     const li = new Set;
+     let Gi = null;
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17225-L17281` → after: `L858-L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L858-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L858-L866) · [Before (L17225-L17281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17225-L17281)

```diff
-   function KV(VV, GV) {
-     var FV;
-     const kV = null !== (FV = GV.tools) && void 0 !== FV ? FV : [];
-     if (0 === kV.length) return {};
-     switch (VV) {
-       case "openai":
-         return {
-           tools: (0, iV.p)(kV)
-         };
-       case "anthropic":
-         return {
-           tools: kV.map((VV => ({
-             name: VV.name,
-             description: VV.description,
-             input_schema: VV.inputSchema
-           })))
- ... (41 more removed lines; see GitHub link above)
+     function Ii() {
+       const ii = (0, Wi.k)();
+       if (null === ii) return;
+       let ui = null;
+       for (const ei of li) try {
+         ei.follow(ii)
+       } catch (Ui) {
+         ui ??= {
+           error: Ui
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17337-L17367` → after: `L871-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L871-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L871-L882) · [Before (L17337-L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17337-L17367)

```diff
-   }
-   class IV {
-     constructor(VV) {
-       this.key = VV, this.chat = void 0, this.chat = new yV("openrouter", fV.t.openrouter.baseUrl, VV)
-     }
-     async check(VV) {
-       return await (0, lV.y)(lV.m, VV, (async VV => (0, lV.p)("openrouter", `${fV.t.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, VV))), this.chat.check(VV)
-     }
-     ask(VV, GV, FV) {
-       return this.chat.ask(VV, GV, FV)
-     }
-   }
- ... (15 more removed lines; see GitHub link above)
+ 
+     function vi(ii) {
+       let ui = null,
+         Ui = null,
+         ei = !1;
+       const mi = {
+         follow(Ri) {
+           if (ei || Ri === ui) return;
+           const Wi = Ui;
+           if (ui = Ri, Ui = null, null === Wi || void 0 === Wi || Wi(), ei) return;
+           const mi = ii(Ri);
+           ei ? mi() : Ui = mi
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17369-L17398` → after: `L884-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L884-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L884-L888) · [Before (L17369-L17398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17369-L17398)

```diff
-       }))
-     }
-     async ask(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kV = GV.filter((VV => "system" === VV.role)).map((VV => VV.content)).join("\n\n"),
-         fV = (0, lV.h)(GV).map((VV => ({
-           role: VV.role,
-           content: VV.content
-         })));
-       return (0, lV.y)(lV.l, FV.signal, (async GV => {
-         var yV;
-         const IV = await (0, lV.p)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: VV,
- ... (14 more removed lines; see GitHub link above)
+       };
+       li.add(mi), Gi ??= (0, Ri.w)(Ii);
+       const vi = () => {
+           var ii;
+           (ei = !0, li.delete(mi), 0 === li.size) && (null === (ii = Gi) || void 0 === ii || ii(), Gi = null);
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17400-L17430` → after: `L890-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L890-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L890-L898) · [Before (L17400-L17430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17400-L17430)

```diff
-           var KV, yV, IV, RV;
-           if ("error" === fV.type) throw new lV.d("overloaded_error" === (null === (KV = fV.error) || void 0 === KV ? void 0 : KV.type) || "rate_limit_error" === (null === (yV = fV.error) || void 0 === yV ? void 0 : yV.type) ? "busy" : "failed");
-           if ("content_block_start" === fV.type && "tool_use" === (null === (kV = fV.content_block) || void 0 === kV ? void 0 : kV.type)) jV.set(null !== (IV = fV.index) && void 0 !== IV ? IV : jV.size, {
-             name: null !== (RV = fV.content_block.name) && void 0 !== RV ? RV : "",
-             args: ""
-           });
-           else if ("content_block_delta" === fV.type) {
-             var eV, gV, YV, wV, oV, OV;
-             dV += null !== (eV = null === (gV = fV.delta) || void 0 === gV ? void 0 : gV.text) && void 0 !== eV ? eV : "", XV += null !== (YV = null === (wV = fV.delta) || void 0 === wV ? void 0 : wV.thinking) && void 0 !== YV ? YV : "";
-             const VV = jV.get(null !== (oV = fV.index) && void 0 !== oV ? oV : -1);
-             var tV;
-             if (VV && "input_json_delta" === (null === (OV = fV.delta) || void 0 === OV ? void 0 : OV.type)) VV.args += null !== (tV = fV.delta.partial_json) && void 0 !== tV ? tV : ""
-           } else if ("message_delta" === fV.type) {
-             var qV, AV;
-             MV ||= "refusal" === (null === (qV = fV.delta) || void 0 === qV ? void 0 : qV.stop_reason), LV ||= "max_tokens" === (null === (AV = fV.delta) || void 0 === AV ? void 0 : AV.stop_reason)
-           }
- ... (15 more removed lines; see GitHub link above)
+           ui = null, Ui = null, null === Ri || void 0 === Ri || Ri()
+         },
+         Si = (0, Wi.k)();
+       if (null !== Si) try {
+         mi.follow(Si)
+       } catch (Pi) {
+         throw vi(), Pi
+       }
+       return vi
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17432` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L900-L901) · [Before (L17432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17432)

```diff
-     headers() {
+ 
+     function Si(ii, ui, Ui) {
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17434-L17437` → after: `L903-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L903-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L903-L914) · [Before (L17434-L17437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17434-L17437)

```diff
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
+         current: () => {
+           const Ui = (0, Wi.k)();
+           return null === Ui ? ui : ii(Ui)()
+         },
+         watch: ui => vi((ei => {
+           const Ri = ii(ei);
+           let Wi = Ri();
+           return ui(Wi), Ui((() => {
+             const ii = Ri();
+             ii !== Wi && (Wi = ii, ui(ii))
+           }))
+         }))
```

#### 55. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17440-L17524` → after: `L917-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L917-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L917-L928) · [Before (L17440-L17524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17440-L17524)

```diff
-   }
-   class XV {
-     constructor(VV) {
-       this.key = VV, this.baseUrl = fV.t.gemini.baseUrl
-     }
-     async check(VV) {
-       return (0, lV.y)(lV.m, VV, (async VV => {
-         var GV;
-         const FV = await (0, lV.p)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, VV);
-         return {
-           models: (null !== (GV = (await FV.json()).models) && void 0 !== GV ? GV : []).filter((VV => {
-             var GV, FV;
-             return null === (GV = null === (FV = VV.supportedGenerationMethods) || void 0 === FV ? void 0 : FV.includes("generateContent")) || void 0 === GV || GV
-           })).map((VV => ({
- ... (69 more removed lines; see GitHub link above)
+   },
+   43973: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ii
+     });
+     var ei = Ui(41913),
+       Ri = Ui(43975),
+       Wi = Ui(43981);
+ 
+     function mi() {
+       var ii, ui;
+       return null !== (ii = null === (ui = (0, ei.k)()) || void 0 === ui ? void 0 : ui.itemBridgeSources) && void 0 !== ii ? ii : Wi.b
```

#### 56. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17526` → after: `L930-L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L930-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L930-L931) · [Before (L17526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17526)

```diff
-     headers() {
+ 
+     function li(ii) {
```

#### 57. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17528-L17529` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L933-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L933-L937) · [Before (L17528-L17529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17528-L17529)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         current: () => mi().states[ii].current(),
+         watch: ui => (0, Ri.j)((Ui => {
+           const ei = Ui.itemBridgeSources.states[ii];
+           return ui(ei.current()), ei.watch(ui)
+         }))
```

#### 58. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17534-L17545` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L941-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L941-L944) · [Before (L17534-L17545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17534-L17545)

```diff
-   function MV(VV, GV, FV) {
-     switch (VV) {
-       case "openrouter":
-         return new IV(GV);
-       case "anthropic":
-         return new dV(GV);
-       case "gemini":
-         return new XV(GV);
-       case "openai":
-         return new yV("openai", fV.t.openai.baseUrl, GV);
-       case "custom":
-         return new yV("custom", null !== FV && void 0 !== FV ? FV : "", GV)
+     function Gi(ii) {
+       return {
+         watch: ui => (0, Ri.j)((Ui => Ui.itemBridgeSources.events[ii].watch(ui)))
+       }
```

#### 59. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17547-L17549` → after: `L946-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L946-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L946-L985) · [Before (L17547-L17549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17547-L17549)

```diff
-   }
-   var LV = FV(54767);
-   const jV = 30;
+     const Ii = {
+       states: {
+         inventory: li("inventory"),
+         hotbar: li("hotbar"),
+         crafting: li("crafting"),
+         heldItemAim: li("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: Gi("hotbarSlotRequested"),
+         hotbarScrolled: Gi("hotbarScrolled"),
+         numberKeyPressed: Gi("numberKeyPressed"),
+         inventoryDropRequested: Gi("inventoryDropRequested"),
+         chestToggled: Gi("chestToggled"),
+         chestRefreshed: Gi("chestRefreshed"),
+         inventorySynced: Gi("inventorySynced"),
+         enchantingTableOpened: Gi("enchantingTableOpened")
+ ... (24 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17551-L17561` → after: `L987-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L987-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L987-L992) · [Before (L17551-L17561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17551-L17561)

```diff
-   function RV(VV) {
-     var GV;
-     let FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     return null !== (GV = VV.name) && void 0 !== GV ? GV : (0, fV.j)(VV.provider, VV.baseUrl, FV)
-   }
-   const eV = "bloxdAiHelperKeys",
-     gV = {
-       keys: [],
-       selected: null,
-       remember: !1
-     };
+     function Wi(ii) {
+       return {
+         current: () => ii,
+         watch: () => () => {}
+       }
+     }
```

#### 61. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17563-L17565` → after: `L994-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L994-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L994-L1253) · [Before (L17563-L17565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17563-L17565)

```diff
-   function YV(VV, GV) {
-     return VV.id === GV.id || "custom" === VV.provider && "custom" === GV.provider && VV.baseUrl === GV.baseUrl
-   }
+     function mi() {}
+     const li = Object.freeze([0, 0, 0]),
+       Gi = {
+         states: {
+           health: Wi({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: Wi({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (244 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17567-L17573` → after: `L1255-L1265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1255-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1255-L1265) · [Before (L17567-L17573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17567-L17573)

```diff
-   function wV(VV) {
-     if ("custom" !== VV.provider) return !0;
-     try {
-       var GV;
-       return new URL(null !== (GV = VV.baseUrl) && void 0 !== GV ? GV : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function zi(ii) {
+       const ui = new Map,
+         Ui = Ui => {
+           if ("string" !== typeof Ui) return;
+           let ei = ui.get(Ui);
+           return void 0 === ei && (ei = ii(Ui), void 0 !== ei && ui.set(Ui, ei)), ei
+         };
+       return new Proxy({}, {
+         get: (ii, ui) => Ui(ui),
+         has: (ii, ui) => void 0 !== Ui(ui)
+       })
```

#### 63. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17577-L17581` → after: `L1268-L1270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1268-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1268-L1270) · [Before (L17577-L17581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17577-L17581)

```diff
-   function oV(VV) {
-     try {
-       return "undefined" === typeof window ? null : window[VV]
-     } catch (GV) {
-       return console.warn(`AI Helper: no ${VV}`, GV), null
+     function Yi(ii) {
+       const ui = (0, li.c)(ii);
+       return void 0 !== ui && (0, li.d)(ui) === ii
```

#### 64. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17583-L17585` → after: `L1272-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1272-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1272-L1273) · [Before (L17583-L17585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17583-L17585)

```diff
-   }
-   const OV = new class {
-     constructor(VV, GV) {
+ 
+     function di(ii) {
```

#### 65. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17587-L17625` → after: `L1275-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1275-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1275-L1278) · [Before (L17587-L17625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17587-L17625)

```diff
-       this.session = VV, this.local = GV, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = VV => (this.listeners.add(VV), () => {
-         this.listeners.delete(VV)
-       });
-       for (const lV of [VV, GV]) null !== lV && void 0 !== lV && lV.getItem(eV) && !this.read(lV) && lV.removeItem(eV);
-       const kV = this.read(VV),
-         iV = this.read(GV);
-       this.state = null !== kV && void 0 !== kV && kV.remember ? null !== iV && void 0 !== iV && iV.remember ? iV : {
-         ...kV,
-         remember: !1
-       } : null !== (FV = null !== kV && void 0 !== kV ? kV : iV) && void 0 !== FV ? FV : gV, this.ownsRemembered = this.state.remember && null !== iV
-     }
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
-     }
-     activeKey() {
-       const VV = this.state.selected,
- ... (23 more removed lines; see GitHub link above)
+       const Ui = null === (ui = (0, vi.k)()) || void 0 === ui ? void 0 : ui.tables;
+       if (void 0 === Ui || !Yi(ii)) return;
+       const ei = {
+           displayName: Ui.getDisplayName(ii)
```

#### 66. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17627-L17637` → after: `L1280-L1294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1280-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1280-L1294) · [Before (L17627-L17637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17627-L17637)

```diff
-         XV = this.state.keys.every((VV => VV.id !== KV)),
-         MV = void 0 !== FV && FV !== KV && this.state.keys.some((VV => VV.id === FV)),
-         jV = MV ? this.state.keys.filter((VV => VV.id !== KV)).map((VV => VV.id === FV ? dV : VV)) : XV ? [...this.state.keys, dV] : this.state.keys.map((VV => VV.id === KV ? dV : VV)),
-         RV = yV ? {
-           keyId: KV,
-           modelId: yV.id
-         } : (null === (lV = this.state.selected) || void 0 === lV ? void 0 : lV.keyId) === FV && MV ? null : this.state.selected;
-       return this.update({
-         keys: jV,
-         selected: RV
-       }), KV
+         Ri = Ui.getItemStat(ii, "description");
+       void 0 !== Ri && null !== Ri && (ei.description = Ri);
+       const {
+         rootName: Wi
+       } = Ui.getMetaInfo(ii);
+       Wi !== ii && (ei.rootName = Wi);
+       const mi = Ui.getItemStat(ii, "armourReduction");
+       return void 0 !== mi && null !== mi && (ei.armourReduction = mi), ei
+     }(0, vi.r)((ii => {
+       Qi = ii
+     }));
+     const si = (0, mi.g)("DisplayName", "Description");
+ 
+     function Oi() {
+       return Boolean(Wi.e.get("useInventory") && Wi.e.get("useFullInventory"))
```

#### 67. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17639-L17650` → after: `L1296-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1296-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1296-L1316) · [Before (L17639-L17650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17639-L17650)

```diff
-     renameKey(VV, GV) {
-       const FV = GV.replace(/\s+/g, " ").trim().slice(0, jV);
-       this.update({
-         keys: this.state.keys.map((GV => {
-           if (GV.id !== VV) return GV;
-           const {
-             name: kV,
-             ...iV
-           } = GV;
-           return "" === FV ? iV : {
-             ...iV,
-             name: FV
+     let ti = null;
+     const Ti = {
+         inventory: function() {
+           const ii = Xi.b.states.inventory;
+           let ui = null;
+           const Ui = ii => {
+             var Ui;
+             return null === ii.chest ? ii : ((null === (Ui = ui) || void 0 === Ui ? void 0 : Ui.from) === ii && ui.chestVersion === (0, Zi.d)() || (ui = {
+               from: ii,
+               chestVersion: (0, Zi.d)(),
+               view: {
+                 ...ii,
+                 chest: (0, Zi.m)(ii.chest)
+               }
+             }), ui.view)
+           };
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17652-L17671` → after: `L1318-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1318-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1318-L1344) · [Before (L17652-L17671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17652-L17671)

```diff
-         }))
-       })
-     }
-     select(VV) {
-       const GV = this.nextUsedAt(),
-         FV = null === VV ? this.state.keys : this.state.keys.map((FV => FV.id === VV.keyId ? {
-           ...FV,
-           usedAt: GV,
-           usedModelId: VV.modelId
-         } : FV));
-       this.update({
-         keys: FV,
-         selected: VV
-       })
-     }
-     refreshModels(VV, GV, FV) {
- ... (4 more removed lines; see GitHub link above)
+         }(),
+         crafting: Xi.b.states.crafting,
+         stationItems: {
+           current() {
+             var ii;
+             return (null === (ii = ti) || void 0 === ii ? void 0 : ii.namesVersion) !== (0, li.h)() && (ti = {
+               namesVersion: (0, li.h)(),
+               items: {
+                 enchantable: zi((ii => {
+                   const ui = (0, li.c)(ii);
+                   return void 0 !== ui && null !== Qi && Qi.enchantmentPerksOf(ui).length > 0 || void 0
+                 })),
+                 salvageable: zi((ii => !(!Yi(ii) || null === (0, Gi.e)(ii)) || void 0))
+               }
+             }), ti.items
+           },
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17673-L17679` → after: `L1346-L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1346-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1346-L1359) · [Before (L17673-L17679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17673-L17679)

```diff
-             ...VV,
-             ...!1 === (null === GV || void 0 === GV ? void 0 : GV.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== GV && void 0 !== GV && GV.typed ? {
-               typed: !0
-             } : {}
+             current: ui,
+             watch: Ui => (0, mi.t)((ei => {
+               ei.some(si) && (ii = null, Ui(ui()))
+             }))
+           }
+         }(),
+         creativeVisibility: (0, mi.m)((function() {
+           const ii = {};
+           for (const Ri of null !== (ui = null === (Ui = Qi) || void 0 === Ui ? void 0 : Ui.creativeItemIds()) && void 0 !== ui ? ui : []) {
+             var ui, Ui, mi, Gi;
+             const Ii = (0, li.d)(Ri);
+             if (void 0 === Ii) continue;
+             const vi = null !== (mi = Wi.e.get((0, ei.f)(Ii, "showInCreativeInven"))) && void 0 !== mi ? mi : null === (Gi = Qi) || void 0 === Gi ? void 0 : Gi.showInCreativeInvenOf(Ri);
+             "boolean" === typeof vi && (ii[Ii] = vi)
```

#### 70. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17705-L17706` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1362-L1363) · [Before (L17705-L17706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17705-L17706)

```diff
-             ...FV,
-             models: kV
+             publicLobby: (0, Ri.G)((0, Ii.b)().lobbyName),
+             shownInGame: ii
```

#### 71. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17708-L17709` → after: `L1365-L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1365-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1365-L1433) · [Before (L17708-L17709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17708-L17709)

```diff
-         }))
-       })
+         }), ["connectedGameChanged"], (0, mi.g)("ShowInCreativeInven")),
+         fullInventory: (0, mi.m)(Oi, [], (0, mi.k)("useInventory", "useFullInventory"))
+       },
+       qi = {
+         inventoryDropRequested: Xi.b.events.inventoryDropRequested,
+         chestToggled: Xi.b.events.chestToggled,
+         chestRefreshed: Xi.b.events.chestRefreshed,
+         inventorySynced: Xi.b.events.inventorySynced,
+         enchantingTableOpened: Xi.b.events.enchantingTableOpened
+       },
+       gi = {
+         removeInventoryItem: Xi.b.commands.removeInventoryItem,
+         swapInventorySlots: Xi.b.commands.swapInventorySlots,
+         moveInventoryItem: Xi.b.commands.moveInventoryItem,
+         quickMoveInventoryItem: Xi.b.commands.quickMoveInventoryItem,
+         closeChest: Xi.b.commands.closeChest,
+ ... (53 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17711-L17733` → after: `L1435-L1461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1435-L1461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1435-L1461) · [Before (L17711-L17733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17711-L17733)

```diff
-     removeKey(VV) {
-       var GV;
-       const FV = this.state,
-         kV = FV.keys.findIndex((GV => GV.id === VV)),
-         iV = FV.keys[kV];
-       if (!iV) return () => {};
-       const lV = FV.keys.filter((GV => GV.id !== VV)),
-         fV = (null === (GV = FV.selected) || void 0 === GV ? void 0 : GV.keyId) === VV ? null : FV.selected;
-       return this.update({
-         keys: lV,
-         selected: fV,
-         remember: lV.length > 0 && FV.remember
-       }), () => {
-         var GV;
-         if (this.state.keys.some((VV => YV(VV, iV)))) return;
-         const lV = [...this.state.keys];
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Gi(ii, ui, Ui) {
+       const ei = mi.encode(Ui);
+       if (ei.length > Ri.Eb) return !1;
+       const Wi = ii.memoryView(Uint8Array, ii.scratch(), ei.length, "has_effect's name");
+       return !!Wi && (Wi.set(ei), 1 === ii.queries.hasEffect(ui, ei.length))
+     }
+ 
+     function Ii(ii, ui, Ui, ei) {
+       const mi = ii.queries.blockData(ui, Ui, ei);
+       if (mi === Ri.Fc) return;
+       const li = ii.memoryView(Uint8Array, ii.scratch(), mi, "block_data's answer");
+       return li ? JSON.parse(Wi.decode(li)) : void 0
+     }
+   },
+   41884: (ii, ui, Ui) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17736-L17737` → after: `L1464-L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1464-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1464-L1466) · [Before (L17736-L17737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17736-L17737)

```diff
-     removeAll() {
-       this.update(gV), this.local && null !== this.local.getItem(eV) && (this.local.setItem(eV, JSON.stringify(gV)), this.local.removeItem(eV))
+ 
+     function Ri(ii) {
+       return ii instanceof RangeError && /call stack/i.test(ii.message) || ii instanceof Error && "InternalError" === ii.name && /recursion/i.test(ii.message)
```

#### 74. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17739` → after: `L1468-L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1468-L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1468-L1470) · [Before (L17739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17739)

```diff
-     setRemember(VV) {
+     const Wi = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function mi(ii) {
```

#### 75. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17741-L17746` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1472) · [Before (L17741-L17746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17741-L17746)

```diff
-       const FV = VV && !this.ownsRemembered ? this.read(this.local) : null,
-         kV = (null !== (GV = null === FV || void 0 === FV ? void 0 : FV.keys) && void 0 !== GV ? GV : []).filter((VV => this.state.keys.every((GV => !YV(GV, VV)))));
-       this.update({
-         remember: VV,
-         keys: [...kV, ...this.state.keys]
-       })
+       return ii instanceof WebAssembly.RuntimeError || ii instanceof ei || Ri(ii) && Wi.test(null !== (ui = ii.stack) && void 0 !== ui ? ui : "")
```

#### 76. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17748-L17755` → after: `L1474-L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1474-L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1474-L1477) · [Before (L17748-L17755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17748-L17755)

```diff
-     otherTabChanged(VV) {
-       var GV;
-       if (!this.state.remember) return;
-       const FV = VV ? this.parse(VV) : null;
-       FV ? (this.state = FV, this.ownsRemembered = FV.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (GV = this.session) || void 0 === GV || GV.setItem(eV, JSON.stringify(this.state)), this.notify()
+ 
+     function li(ii, ui) {
+       if (mi(ii)) throw ii;
+       console.error(ui, ii)
```

#### 77. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17757-L17758` → after: `L1479-L1481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1479-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1479-L1481) · [Before (L17757-L17758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17757-L17758)

```diff
-     notify() {
-       for (const VV of this.listeners) VV()
+ 
+     function Gi(ii, ui, Ui, Ri, Wi) {
+       if (ui % Ri !== 0 || ui + Ui > ii.byteLength) throw new ei(`${Wi}: ${Ui} bytes at ${ui}, ${Ri}-aligned, outside ${ii.byteLength} bytes of memory`)
```

#### 78. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17760-L17774` → after: `L1483-L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1483-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1483-L1489) · [Before (L17760-L17774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17760-L17774)

```diff
-     update(VV) {
-       var GV;
-       this.state = {
-         ...this.state,
-         ...VV
-       };
-       const FV = JSON.stringify(this.state);
-       var kV;
-       if (null === (GV = this.session) || void 0 === GV || GV.setItem(eV, FV), this.state.remember && this.state.keys.length > 0) null === (kV = this.local) || void 0 === kV || kV.setItem(eV, FV), this.ownsRemembered = !0;
-       else if (this.ownsRemembered) {
-         var iV, lV;
-         if (0 === this.state.keys.length) null === (lV = this.local) || void 0 === lV || lV.setItem(eV, JSON.stringify(gV));
-         null === (iV = this.local) || void 0 === iV || iV.removeItem(eV), this.ownsRemembered = !1
-       }
-       this.notify()
+ 
+     function Ii(ii, ui, Ui, ei, Ri) {
+       return 0 === Ui ? null : (Gi(ui, Ui, ei * ii.BYTES_PER_ELEMENT, ii.BYTES_PER_ELEMENT, Ri), new ii(ui, Ui, ei))
+     }
+ 
+     function vi(ii, ui, Ui, ei, Ri) {
+       return 0 === ui ? null : (Gi(ii, ui, Ui, ei, Ri), new DataView(ii, ui, Ui))
```

#### 79. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17776-L17778` → after: `L1491-L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1491-L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1491-L1509) · [Before (L17776-L17778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17776-L17778)

```diff
-     read(VV) {
-       const GV = null === VV || void 0 === VV ? void 0 : VV.getItem(eV);
-       return GV ? this.parse(GV) : null
+   },
+   41913: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => ei,
+       h: () => zi,
+       k: () => Xi,
+       l: () => Qi,
+       m: () => Pi,
+       n: () => Di,
+       p: () => vi,
+       r: () => Si,
+       u: () => Zi
+     });
+     class ei extends Error {
+       constructor(ii) {
+         super(`the join's code did not load: ${ii instanceof Error?ii.message:String(ii)}`, {
+ ... (3 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17780` → after: `L1511-L1517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1511-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1511-L1517) · [Before (L17780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17780)

```diff
-     parse(VV) {
+     let Ri = null,
+       Wi = null,
+       mi = null;
+     const li = [];
+     let Gi = null;
+ 
+     function Ii(ii, ui) {
```

#### 81. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17782-L17786` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1519) · [Before (L17782-L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17782-L17786)

```diff
-         const GV = {
-           ...gV,
-           ...JSON.parse(VV)
-         };
-         return Array.isArray(GV.keys) && GV.keys.every(wV) ? GV : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         ii(ui)
```

#### 82. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17788` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1521) · [Before (L17788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17788)

```diff
-         return console.warn("AI Helper: saved keys couldn't be read", GV instanceof Error ? GV.name : "error"), null
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Ui)
```

#### 83. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17793-L17817` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1525-L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1525-L1526) · [Before (L17793-L17817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17793-L17817)

```diff
-   function tV() {
-     const VV = function() {
-         const [VV, GV] = (0, kV.useState)(OV.getState);
-         return (0, kV.useEffect)((() => (GV(OV.getState()), OV.subscribe((() => {
-           GV(OV.getState())
-         })))), []), VV
-       }(),
-       GV = OV.activeKey();
-     return {
-       ...VV,
-       active: GV,
-       isSelected: FV => {
-         return (kV = GV ? VV.selected : null) === (iV = FV) || null !== kV && null !== iV && kV.keyId === iV.keyId && kV.modelId === iV.modelId;
-         var kV, iV
-       },
-       select: VV => {
- ... (9 more removed lines; see GitHub link above)
+     function vi() {
+       return Gi
```

#### 84. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17819-L17833` → after: `L1528-L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1528-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1528-L1530) · [Before (L17819-L17833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17819-L17833)

```diff
-   }
-   async function qV(VV, GV) {
-     var FV;
-     let {
-       provider: kV,
-       key: iV,
-       baseUrl: fV,
-       modelName: KV
-     } = VV;
-     const yV = null !== (FV = null === KV || void 0 === KV ? void 0 : KV.trim()) && void 0 !== FV ? FV : "";
-     let IV = [];
-     try {
-       IV = (await MV(kV, iV, fV).check(GV)).models
-     } catch (dV) {
-       if (!("custom" === kV && dV instanceof lV.d && ("failed" === dV.problem || "noModel" === dV.problem))) throw dV
+ 
+     function Si(ii) {
+       null === Gi ? li.push(ii) : Ii(ii, Gi)
```

#### 85. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17835-L17853` → after: `L1532-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1532-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1532-L1542) · [Before (L17835-L17853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17835-L17853)

```diff
-     if (null !== GV && void 0 !== GV && GV.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
-     return "" !== yV ? [{
-       ...(0, LV.g)(kV, yV, IV),
-       typed: !0
-     }] : (0, LV.i)(kV, IV)
-   }
-   "undefined" !== typeof window && window.addEventListener("storage", (VV => {
-     VV.storageArea === oV("localStorage") && VV.key === eV && OV.otherTabChanged(VV.newValue)
-   }));
-   const AV = 2e4;
-   async function TV(VV, GV) {
-     let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-     const kV = MV(VV.provider, VV.key, VV.baseUrl);
-     let iV = {
-       ...FV,
-       callFormat: VV.model.callFormat,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Pi(ii) {
+       return Ri ??= Promise.all([Ui.e(101), Ui.e(138), Ui.e(224), Ui.e(105), Ui.e(262), Ui.e(166), Ui.e(303), Ui.e(288), Ui.e(136), Ui.e(344), Ui.e(345), Ui.e(307), Ui.e(110), Ui.e(112), Ui.e(287), Ui.e(170), Ui.e(266), Ui.e(59), Ui.e(126), Ui.e(346), Ui.e(332), Ui.e(302), Ui.e(3 … [truncated]
+         ui.loadAudio(ii), Gi = ui;
+         for (const ii of li.splice(0)) Ii(ii, ui);
+         return ui
+       })).catch((ii => {
+         throw Ri = null, ii
+       })), Ri
+     }
+     async function Di(ii, ui) {
```

#### 86. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17855` → after: `L1544-L1545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1544-L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1544-L1545) · [Before (L17855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17855)

```diff
-         return await kV.ask(VV.model.id, GV, iV)
+         const Ui = await Pi(ii);
+         await Ui.loadClientGame(ui)
```

#### 87. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17857-L17866` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1547) · [Before (L17857-L17866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17857-L17866)

```diff
-         if (! function(VV, GV) {
-             var FV, kV, iV;
-             return 0 !== (null !== (FV = null === (kV = GV.tools) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) && VV instanceof lV.d && "failed" === VV.problem && (400 === VV.status || 404 === VV.status && /\btool/i.test(null !== (iV = VV.detail) && void 0 != … [truncated]
-           }(FV, iV)) throw FV;
-         const fV = {
-             ...iV,
-             tools: void 0
-           },
-           KV = await kV.ask(VV.model.id, GV, fV);
-         return OV.stopNativeTools(VV.id, VV.model.id), iV = fV, KV
+         throw new ei(Ui)
```

#### 88. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17898-L17914` → after: `L1551-L1555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1551-L1555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1551-L1555) · [Before (L17898-L17914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17898-L17914)

```diff
-   function KV(VV, GV) {
-     return VV === GV ? VV : `${VV} (${GV})`
-   }
- 
-   function yV(VV) {
-     const GV = [];
-     let FV = 0;
-     for (const kV of VV.matchAll(fV)) {
-       kV.index > FV && GV.push(VV.slice(FV, kV.index));
-       const [, iV, fV, yV, IV, dV, XV] = kV;
-       void 0 !== iV ? GV.push(KV(iV, fV)) : void 0 !== yV || void 0 !== IV ? GV.push((0, lV.jsx)("strong", {
-         children: null !== yV && void 0 !== yV ? yV : IV
-       }, kV.index)) : void 0 !== dV ? GV.push((0, lV.jsx)("em", {
-         children: dV
-       }, kV.index)) : GV.push((0, lV.jsx)("code", {
-         children: XV
- ... (1 more removed lines; see GitHub link above)
+     function Zi(ii, ui) {
+       Wi = {
+         running: ii,
+         shell: ui
+       }
```

#### 89. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17932-L17979` → after: `L1558-L1570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1558-L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1558-L1570) · [Before (L17932-L17979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L17932-L17979)

```diff
-   function dV(VV, GV) {
-     switch (VV.kind) {
-       case "heading":
-         return VV.level <= 2 ? (0, lV.jsx)("h3", {
-           children: yV(VV.text)
-         }, GV) : (0, lV.jsx)("h4", {
-           children: yV(VV.text)
-         }, GV);
-       case "paragraph":
-         return (0, lV.jsx)("p", {
-           children: yV(VV.text)
-         }, GV);
-       case "list":
-         return (0, lV.jsx)(kV.Fragment, {
-           children: IV(VV.items, VV.ordered)
-         }, GV);
- ... (32 more removed lines; see GitHub link above)
+     function Xi() {
+       return mi
+     }
+     async function Qi(ii) {
+       const ui = Wi;
+       if ((null === ui || void 0 === ui ? void 0 : ui.running) !== ii) throw new Error("the core's session has ended");
+       const Ui = await Pi(ui.shell.audio).catch((ii => {
+         throw new ei(ii)
+       }));
+       if (null !== mi) return mi;
+       if (Wi !== ui || ii.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (mi = Ui.startGameHost(ii, ui.shell), null === mi) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return mi
```

#### 90. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18021-L18028` → after: `L1573-L1574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1573-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1573-L1574) · [Before (L18021-L18028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L18021-L18028)

```diff
-   function yV(VV) {
-     const GV = KV(iV, VV);
-     return GV.length <= 3e4 ? {
-       url: GV,
-       sendsPrompt: !0
-     } : {
-       url: new URL(iV.url).origin,
-       sendsPrompt: !1
+     function zi() {
+       null !== mi && (null !== Gi ? Gi.endGameHost(mi) : mi.closeGame()), mi = null, Wi = null
```

#### 91. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18030-L18044` → after: `L1576-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1576-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1576-L1585) · [Before (L18030-L18044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L18030-L18044)

```diff
-   }
- }, 54750: (VV, GV, FV) => {
-   FV.d(GV, {
-     d: () => dV,
-     e: () => KV,
-     g: () => iV,
-     j: () => kV,
-     n: () => IV
-   });
-   const kV = 10,
-     iV = 20,
-     lV = 1e5,
-     fV = 12,
-     KV = 4e5,
-     yV = 1e5;
+   },
+   43987: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi,
+       f: () => li
+     });
+     var ei = Ui(171),
+       Ri = Ui(10086);
+     const Wi = new Set(Ri.f),
+       mi = new Map;
```
