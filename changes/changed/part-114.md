# Changed — Bundle Modifications Report (Part 114 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `114 / 210` (**221** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 113](part-113.md) · [Part 115 →](part-115.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (1994 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1408. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21533-L21536` → after: `L22986-L22989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22986-L22989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22986-L22989) · [Before (L21533-L21536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21533-L21536)

```diff
-                     function yU(mm, xm) {
-                       const [Qm, am] = mm.event.split(": "), Xm = (0, lO.F)(Qm).every((mm => "death" === jV(mm))) ? void 0 === am || "" === am ? "deaths" : "fall" === jV(am) ? "falls" : `${am} deaths` : `\`${mm.event}\` events`;
-                       return xm || "" === mm.category ? Xm : `${Xm} in ${mm.category}`
-                     }
+                       function aj(UU, pU) {
+                         const aU = UU.exec(pU);
+                         return null !== aU && !wi.test(pU.slice(0, aU.index))
+                       }
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21538-L21547` → after: `L22991-L23004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR22991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L22991-L23004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L22991-L23004) · [Before (L21538-L21547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21538-L21547)

```diff
-                     function eU(mm, xm, Qm, am) {
-                       const Xm = am.filter((Qm => {
-                           const am = Qm.spots[0];
-                           return Qm.isDeath && null !== Qm.event && void 0 !== am && am.share >= QU && aD(mm, xm, am)
-                         })),
-                         Om = Xm.filter((mm => mm.words.some((mm => mm.length >= 3 && !gU.has(mm) && Qm.has(mm)))));
-                       if (Om.length > 0) return 1 === Om.length ? Om[0] : null;
-                       const nm = Xm.filter((mm => mm.words.every((mm => gU.has(mm)))));
-                       return 1 === Xm.length && 1 === nm.length && Qm.has("death") ? nm[0] : null
-                     }
+                       function Ej(UU, pU) {
+                         const aU = Gv(UU, pU);
+                         return aU.flatMap(((pU, EU) => {
+                           var cU, XU;
+                           if (pU.to <= pU.from) return [];
+                           const dU = null !== (cU = null === (XU = aU[EU + 1]) || void 0 === XU ? void 0 : XU.start) && void 0 !== cU ? cU : UU.length,
+                             HU = pj(UU, pU.end, dU, pU.constant);
+                           return !aj(gi, HU.text) || mi.test(HU.text) ? [] : [{
+                             change: pU,
+                             goalEnd: HU.end
+                           }]
+                         }))
+                       }
+                       const cj = /\b([Ll])onger(?= (?:respawns?|waits?|countdowns?|cooldowns?|delays?)\b)/g;
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21549-L21556` → after: `L23006-L23009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23006-L23009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23006-L23009) · [Before (L21549-L21556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21549-L21556)

```diff
-                     function FU(mm, xm) {
-                       const Qm = xm.layers.some((mm => mm.isDeath));
-                       if (0 === xm.eventNotes.length && 0 === xm.swaps.length && 0 === xm.codePlaces.length && !Qm) return mm;
-                       const am = new Set,
-                         Xm = {
-                           notedEvents: new Set,
-                           notedHotspots: new Set,
-                           isOneCategory: new Set(xm.layers.map((mm => mm.category))).size <= 1
+                       function Xj(UU, pU) {
+                         if (null === pU) return {
+                           markdown: UU,
+                           turned: 0
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21558-L21590` → after: `L23011-L23136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23011-L23136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23011-L23136) · [Before (L21558-L21590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21558-L21590)

```diff
-                       let Om = !1;
-                       const nm = mm.sections.map((mm => {
-                         if ("trackNext" === mm.key) return mm;
-                         let Qm = !1;
-                         const nm = mm.markdown.split("\n").map((mm => eY.test(mm) ? (Qm = !Qm, mm) : Qm ? KU(mm, xm, am) : /^\s*#/.test(mm) ? mm : function(mm, xm, Qm) {
-                           const am = [...mm.matchAll(/`[^`\n]*`/g)].map((mm => [mm.index, mm.index + mm[0].length])),
-                             Xm = mm => am.some((xm => {
-                               let [Qm, am] = xm;
-                               return mm > Qm && mm < am
-                             })),
-                             Om = [],
-                             nm = cD(mm),
-                             gm = xm => {
-                               for (let Xm = mm.indexOf(xm); - 1 !== Xm; Xm = mm.indexOf(xm, Xm + 1)) {
-                                 var Qm, am;
-                                 const Om = Xm + xm.length,
- ... (17 more removed lines; see GitHub link above)
+                         const aU = new Map([...pU].filter((UU => {
+                           let [, pU] = UU;
+                           return oi(pU)
+                         })));
+                         if (0 === aU.size) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const EU = UU.split("\n").map((UU => Ej(UU, aU)));
+                         if (EU.every((UU => 0 === UU.length)) || EU.some((UU => UU.length > 1))) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const cU = PA(UU.split("\n").map(((UU, pU) => {
+                           const aU = EU[pU][0];
+                           if (void 0 === aU) return UU;
+ ... (110 more added lines; see GitHub link above)
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21593-L21610` → after: `L23142-L23144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23142-L23144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23142-L23144) · [Before (L21593-L21610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21593-L21610)

```diff
-                               sentence: Ym,
-                               start: cm
-                             }
-                             of nm) {
-                             if (OU.test(Ym)) continue;
-                             const mm = new Set(Ym.toLowerCase().split(/[^a-z\d]+/).map(jV));
-                             for (const {
-                                 x: am,
-                                 z: nm,
-                                 end: gm
-                               }
-                               of QD(Ym)) {
-                               const Km = cm + gm,
-                                 ym = Xm(Km) || YU(Ym.slice(gm)) || Om.some((mm => mm.at === Km)) ? null : eU(am, nm, mm, xm.layers);
-                               null === ym || Qm.notedHotspots.has(ym) || (Qm.notedHotspots.add(ym), Om.push({
-                                 at: Km,
- ... (2 more removed lines; see GitHub link above)
+                               x: EU,
+                               z: dU,
+                               end: HU
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21625-L21652` → after: `L23155-L23156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23155-L23156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23155-L23156) · [Before (L21625-L21652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21625-L21652)

```diff
-                       }));
-                       return Om ? {
-                         ...mm,
-                         sections: nm
-                       } : mm
-                     }
-                     const bU = 30,
-                       VU = 50,
-                       DU = new Set(["event", "events", "player", "players", "the", "type", "value", "area", "zone", "spot", "place", "game", "map"]),
-                       uU = String.raw`(?:near|by|next\s+to|beside|around|at|in\s+front\s+of|close\s+to|outside)`,
-                       PU = new RegExp(String.raw`^\s*,?\s*${uU}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       tU = new RegExp(String.raw`\b${uU}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
-                       JU = /\b(?:place|put|build|set\s+up|add)\s+(?:more\s+|their\s+|your\s+|some\s+)?([a-z]+)(?:\s+towers?)?\s+(?:there|here)\b/i,
-                       AU = String.raw`\b(?:direct|point|lead|guid|send|show|bring|take)\w*\s+(?:(?:new\s+|lost\s+)?players\s+|them\s+|people\s+)?(?:the\s+way\s+)?(?:back\s+)?(?:to|towards)\s+`,
-                       ZU = new RegExp(String.raw`${AU}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       kU = new RegExp(String.raw`${AU}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
- ... (12 more removed lines; see GitHub link above)
+                         return XU.sort(((UU, pU) => UU.at - pU.at))
+                       }
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21654-L21656` → after: `L23158-L23213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23158-L23213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23158-L23213) · [Before (L21654-L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21654-L21656)

```diff
-                     function dU(mm) {
-                       return mm.split(": ")[0]
-                     }
+                       function Tj(UU, pU) {
+                         const aU = pU.layers.some((UU => UU.isDeath));
+                         if (0 === pU.eventNotes.length && 0 === pU.swaps.length && 0 === pU.codePlaces.length && !aU) return UU;
+                         const EU = new Set,
+                           cU = {
+                             notedEvents: new Set,
+                             notedHotspots: new Set,
+                             isOneCategory: new Set(pU.layers.map((UU => UU.category))).size <= 1
+                           };
+                         let XU = !1;
+                         const dU = UU.sections.map((UU => {
+                           if ("trackNext" === UU.key) return UU;
+                           let aU = !1;
+                           const dU = UU.markdown.split("\n").map((UU => ED.test(UU) ? (aU = !aU, UU) : aU ? Vj(UU, pU, EU) : /^\s*#/.test(UU) ? UU : rj(UU, pU, cU).reduceRight(((UU, pU) => {
+                             let {
+                               at: aU,
+ ... (40 more added lines; see GitHub link above)
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21658-L21670` → after: `L23215-L23230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23215-L23230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23215-L23230) · [Before (L21658-L21670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21658-L21670)

```diff
-                     function sU(mm, xm) {
-                       var Qm;
-                       const am = rU(mm);
-                       if (null === am) return null;
-                       const Xm = xm.filter((mm => null !== mm.event && mm.words.includes(am)));
-                       if (1 !== new Set(Xm.map((mm => `${mm.category}\n${dU(mm.event)}`))).size) return null;
-                       const Om = dU(Xm[0].event),
-                         nm = (0, lO.F)(Om).map(jV).includes(am),
-                         gm = nm ? xm.filter((mm => null !== mm.event && mm.category === Xm[0].category && dU(mm.event) === Om)) : Xm,
-                         Ym = gm.every((mm => !mm.isDeath && !mm.isLoggingOnly && mm.spots.length > 0)),
-                         cm = null === (Qm = gm[0]) || void 0 === Qm ? void 0 : Qm.spots[0],
-                         Km = gm.every((mm => mm.spots[0].x === (null === cm || void 0 === cm ? void 0 : cm.x) && mm.spots[0].z === cm.z));
-                       return 0 !== gm.length && (nm || 1 === gm.length) && Ym && Km ? function(mm, xm) {
+                       function Lj(UU, pU) {
+                         var aU;
+                         const EU = Yj(UU);
+                         if (null === EU) return null;
+                         const cU = pU.filter((UU => null !== UU.event && UU.words.includes(EU)));
+                         if (1 !== new Set(cU.map((UU => `${UU.category}\n${Nj(UU.event)}`))).size) return null;
+                         const XU = Nj(cU[0].event),
+                           dU = (0, kd.D)(XU).map(Jr).includes(EU),
+                           HU = dU ? pU.filter((UU => null !== UU.event && UU.category === cU[0].category && Nj(UU.event) === XU)) : cU,
+                           sU = HU.every((UU => !UU.isDeath && !UU.isLoggingOnly && UU.spots.length > 0)),
+                           hU = null === (aU = HU[0]) || void 0 === aU ? void 0 : aU.spots[0],
+                           DU = HU.every((UU => UU.spots[0].x === (null === hU || void 0 === hU ? void 0 : hU.x) && UU.spots[0].z === hU.z));
+                         return 0 !== HU.length && (dU || 1 === HU.length) && sU && DU ? Gj(1 === HU.length ? HU[0].event : XU, HU) : null
+                       }
+ 
+                       function Gj(UU, pU) {
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21678-L21679` → after: `L23238-L23239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23238-L23239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23238-L23239) · [Before (L21678-L21679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21678-L21679)

```diff
-                               Qm = `${mm.x},${mm.z}`,
-                               Km = null !== (Om = am.get(Qm)) && void 0 !== Om ? Om : {
+                               aU = `${UU.x},${UU.z}`,
+                               DU = null !== (XU = EU.get(aU)) && void 0 !== XU ? XU : {
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21685` → after: `L23245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23245) · [Before (L21685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21685)

```diff
-                                 y: null !== (nm = mm.y) && void 0 !== nm ? nm : 0,
+                                 y: null !== (dU = UU.y) && void 0 !== dU ? dU : 0,
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21689` → after: `L23249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23249) · [Before (L21689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21689)

```diff
-                             if (Km.count += xm, Km.sumX += (null !== (gm = mm.centreX) && void 0 !== gm ? gm : mm.x + Xm) * xm, Km.sumZ += (null !== (Ym = mm.centreZ) && void 0 !== Ym ? Ym : mm.z + Xm) * xm, xm > Km.yCount) Km.y = null !== (cm = mm.y) && void 0 !== cm ? cm : 0, K … [truncated]
+                             if (DU.count += pU, DU.sumX += (null !== (HU = UU.centreX) && void 0 !== HU ? HU : UU.x + cU) * pU, DU.sumZ += (null !== (sU = UU.centreZ) && void 0 !== sU ? sU : UU.z + cU) * pU, pU > DU.yCount) DU.y = null !== (hU = UU.y) && void 0 !== hU ? hU : 0, D … [truncated]
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21716-L21717` → after: `L23276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23276) · [Before (L21716-L21717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21716-L21717)

```diff
-                       }(1 === gm.length ? gm[0].event : Om, gm) : null
-                     }
+                       }
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21719-L21721` → after: `L23278-L23280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23278-L23280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23278-L23280) · [Before (L21719-L21721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21719-L21721)

```diff
-                     function GU(mm, xm, Qm) {
-                       return Qm.squares.some((Qm => aD(mm, xm, Qm)))
-                     }
+                       function Sj(UU, pU, aU) {
+                         return aU.squares.some((aU => aT(UU, pU, aU)))
+                       }
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21723-L21737` → after: `L23282-L23296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23282-L23296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23282-L23296) · [Before (L21723-L21737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21723-L21737)

```diff
-                     function fU(mm, xm) {
-                       const {
-                         cluster: Qm
-                       } = mm;
-                       if (1 === Qm.length) {
-                         const mm = Qm[0];
-                         return xm ? YD(mm) : `x ${Math.round(mm.centreX)}, z ${Math.round(mm.centreZ)}`
-                       }
-                       const am = mm => {
-                         const xm = Math.min(...mm),
-                           Qm = Math.max(...mm);
-                         return xm === Qm ? `${xm}` : `${xm} to ${Qm}`
-                       };
-                       return `x ${am(Qm.map((mm=>Math.round(mm.centreX))))}, z ${am(Qm.map((mm=>Math.round(mm.centreZ))))}`
-                     }
+                       function ij(UU, pU) {
+                         const {
+                           cluster: aU
+                         } = UU;
+                         if (1 === aU.length) {
+                           const UU = aU[0];
+                           return pU ? sT(UU) : `x ${Math.round(UU.centreX)}, z ${Math.round(UU.centreZ)}`
+                         }
+                         const EU = UU => {
+                           const pU = Math.min(...UU),
+                             aU = Math.max(...UU);
+                           return pU === aU ? `${pU}` : `${pU} to ${aU}`
+                         };
+                         return `x ${EU(aU.map((UU=>Math.round(UU.centreX))))}, z ${EU(aU.map((UU=>Math.round(UU.centreZ))))}`
+                       }
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21739-L21748` → after: `L23298-L23308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23298-L23308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23298-L23308) · [Before (L21739-L21748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21739-L21748)

```diff
-                     function hU(mm) {
-                       const {
-                         cluster: xm
-                       } = mm, Qm = Math.min(...xm.map((mm => Math.round(mm.centreX)))), am = Math.min(...xm.map((mm => Math.round(mm.centreZ)))), Xm = mm => {
-                         const xm = se - 1;
-                         return Math.max(mm.x - Qm, Qm - mm.x - xm, mm.z - am, am - mm.z - xm, 0)
-                       }, Om = xm.reduce(((mm, xm) => Xm(xm) < Xm(mm) ? xm : mm));
-                       return {
-                         x: Om.x,
-                         z: Om.z
+                       function jj(UU) {
+                         const {
+                           cluster: pU
+                         } = UU, aU = Math.min(...pU.map((UU => Math.round(UU.centreX)))), EU = Math.min(...pU.map((UU => Math.round(UU.centreZ)))), cU = UU => {
+                           const pU = wK - 1;
+                           return Math.max(UU.x - aU, aU - UU.x - pU, UU.z - EU, EU - UU.z - pU, 0)
+                         }, XU = pU.reduce(((UU, pU) => cU(pU) < cU(UU) ? pU : UU));
+                         return {
+                           x: XU.x,
+                           z: XU.z
+                         }
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21752-L21757` → after: `L23311-L23318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23311-L23318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23311-L23318) · [Before (L21752-L21757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21752-L21757)

```diff
-                     function UU(mm, xm) {
-                       const Qm = new Map;
-                       for (const am of mm.replace(/`[^`\n]*`|\[\[[^\]\n]*\]\]/g, " ").split(/[^A-Za-z\d]+/)) {
-                         const mm = rU(am);
-                         if (null !== mm)
-                           for (const am of xm) null !== am.event && am.words.includes(mm) && Qm.set(`${am.category}\n${dU(am.event)}`, mm)
+                       function ej(UU, pU) {
+                         const aU = new Map;
+                         for (const EU of UU.replace(/`[^`\n]*`|\[\[[^\]\n]*\]\]/g, " ").split(/[^A-Za-z\d]+/)) {
+                           const UU = Yj(EU);
+                           if (null !== UU)
+                             for (const EU of pU) null !== EU.event && EU.words.includes(UU) && aU.set(`${EU.category}\n${Nj(EU.event)}`, UU)
+                         }
+                         return 1 === aU.size ? Lj([...aU.values()][0], pU) : null
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21759-L21761` → after: `L23320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23320) · [Before (L21759-L21761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21759-L21761)

```diff
-                       return 1 === Qm.size ? sU([...Qm.values()][0], xm) : null
-                     }
-                     const NU = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
+                       const Qj = /^\s*,?\s*\(?\s*where\s+([^.;!?()\n]*)/i;
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21763-L21770` → after: `L23322-L23329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23322-L23329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23322-L23329) · [Before (L21763-L21770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21763-L21770)

```diff
-                     function wU(mm, xm, Qm) {
-                       const am = mm => mm === xm.event || dU(mm) === xm.event,
-                         Xm = new Set(Qm.flatMap((mm => null !== mm.event && am(mm.event) ? mm.words : [])));
-                       return mm.split(/[^A-Za-z\d]+/).some((mm => {
-                         const xm = rU(mm);
-                         return null !== xm && !Xm.has(xm) && Qm.some((mm => null !== mm.event && !am(mm.event) && mm.words.includes(xm)))
-                       }))
-                     }
+                       function tj(UU, pU, aU) {
+                         const EU = UU => UU === pU.event || Nj(UU) === pU.event,
+                           cU = new Set(aU.flatMap((UU => null !== UU.event && EU(UU.event) ? UU.words : [])));
+                         return UU.split(/[^A-Za-z\d]+/).some((UU => {
+                           const pU = Yj(UU);
+                           return null !== pU && !cU.has(pU) && aU.some((UU => null !== UU.event && !EU(UU.event) && UU.words.includes(pU)))
+                         }))
+                       }
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21772-L21780` → after: `L23331-L23339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23331-L23339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23331-L23339) · [Before (L21772-L21780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21772-L21780)

```diff
-                     function IU(mm, xm, Qm, am, Xm) {
-                       return Xm.noted.has(am.event) || Xm.isInCode(Qm) || YU(mm.slice(Qm)) ? [] : (Xm.noted.add(am.event), [{
-                         start: Qm,
-                         end: Qm,
-                         to: vU(am),
-                         spot: hU(am),
-                         anchorStart: xm
-                       }])
-                     }
+                       function Jj(UU, pU, aU, EU, cU) {
+                         return cU.noted.has(EU.event) || cU.isInCode(aU) || Aj(UU.slice(aU)) ? [] : (cU.noted.add(EU.event), [{
+                           start: aU,
+                           end: aU,
+                           to: nj(EU),
+                           spot: jj(EU),
+                           anchorStart: pU
+                         }])
+                       }
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21782-L21805` → after: `L23341-L23405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23341-L23405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23341-L23405) · [Before (L21782-L21805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21782-L21805)

```diff
-                     function EU(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const am = [],
-                         Xm = [],
-                         Om = new Set;
-                       let nm = !1,
-                         gm = !1;
-                       const Ym = mm.split("\n").map((mm => {
-                         if (eY.test(mm)) return nm = !nm, mm;
-                         if (nm || /^\s*#/.test(mm)) return mm;
-                         const Ym = (cm = mm, TU.reduce(((mm, xm) => {
-                           let [Qm, am] = xm;
-                           return mm.replace(Qm, am)
-                         }), cm));
-                         var cm;
-                         const Km = 0 === xm.length ? Ym : function(mm, xm, Qm, am) {
- ... (8 more removed lines; see GitHub link above)
+                       function yj(UU, pU, aU, EU) {
+                         const {
+                           isYoung: cU
+                         } = EU, XU = [], dU = /\d%/.test(UU);
+                         for (const VU of pU) {
+                           var HU, sU, hU, DU, vU, AU;
+                           const {
+                             x: bU,
+                             z: CU,
+                             start: rU,
+                             end: TU,
+                             isRange: fU
+                           } = VU, WU = UU.slice(0, rU), qU = UU.slice(TU);
+                           if (Zj.test(WU)) {
+                             var nU;
+                             const pU = ej(UU, aU),
+ ... (49 more added lines; see GitHub link above)
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21807-L21808` → after: `L23407-L23408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23407-L23408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23407-L23408) · [Before (L21807-L21808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21807-L21808)

```diff
-                                 sentence: Xm,
-                                 start: nm
+                                 x: pU,
+                                 z: aU
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21810-L21921` → after: `L23410-L23440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23410-L23440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23410-L23440) · [Before (L21810-L21921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21810-L21921)

```diff
-                               const Ym = QD(Xm).filter((mm => !Om(nm + mm.start))),
-                                 cm = {
-                                   isYoung: Qm,
-                                   noted: am.noted,
-                                   isInCode: mm => Om(nm + mm),
-                                   isInQuote: mm => gm.some((xm => {
-                                     let [Qm, am] = xm;
-                                     return nm + mm >= Qm && nm + mm < am
-                                   }))
-                                 };
-                               return function(mm, xm, Qm, am) {
-                                 const {
-                                   isYoung: Xm
-                                 } = am, Om = [], nm = /\d%/.test(mm);
-                                 for (const Dm of xm) {
-                                   var gm, Ym, cm, Km, ym, em;
- ... (96 more removed lines; see GitHub link above)
+                               return null !== dU && Sj(pU, aU, dU)
+                             }));
+                           null !== dU && dU.clusterShare >= fj && !HU && !EU.isInQuote(VU.index) && !zj.test(UU.slice(cU)) && XU.push({
+                             start: cU,
+                             end: cU,
+                             to: ` at ${ij(dU,!1)}`,
+                             spot: jj(dU)
+                           }, ...Jj(UU, VU.index, cU, dU, EU))
+                         }
+                         return XU
+                       }
+ 
+                       function kj(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                         const EU = [],
+                           cU = [],
+ ... (15 more added lines; see GitHub link above)
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21923-L21924` → after: `L23442-L23445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23442-L23445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23442-L23445) · [Before (L21923-L21924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21923-L21924)

```diff
-                           return Km
-                         }(Ym, xm, Qm, {
+                           return HU ||= DU !== UU, DU
+                         }));
+                         return {
+                           markdown: HU ? sU.join("\n") : UU,
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21926-L21927` → after: `L23447-L23496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23447-L23496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23447-L23496) · [Before (L21926-L21927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21926-L21927)

```diff
-                           notes: Xm,
-                           noted: Om
+                           notes: cU
+                         }
+                       }
+ 
+                       function oj(UU, pU, aU, EU) {
+                         const cU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           XU = UU => cU.some((pU => {
+                             let [aU, EU] = pU;
+                             return UU >= aU && UU < EU
+                           })),
+                           dU = UU.replace(/`[^`\n]*`/g, (UU => " ".repeat(UU.length))),
+                           HU = [...dU.matchAll(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           sU = DT(UU).flatMap((UU => {
+                             let {
+                               sentence: cU,
+                               start: dU
+ ... (34 more added lines; see GitHub link above)
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21929-L21934` → after: `L23498-L23514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23498-L23514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23498-L23514) · [Before (L21929-L21934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21929-L21934)

```diff
-                         return gm ||= Km !== mm, Km
-                       }));
-                       return {
-                         markdown: gm ? Ym.join("\n") : mm,
-                         repairs: am,
-                         notes: Xm
+                         return DU
+                       }
+ 
+                       function gj(UU, pU) {
+                         const aU = [...UU.matchAll(new RegExp(String.raw`\b${lj}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((UU => {
+                             const aU = Lj(UU[1], pU);
+                             return null === aU ? [] : [aU]
+                           })),
+                           EU = new Set(aU.map((UU => UU.event))),
+                           cU = aU[0];
+                         if (void 0 === cU || 1 !== EU.size || cU.share < Wj || cU.clusterShare < fj) return null;
+                         const XU = cU.cluster[0];
+                         return {
+                           position: [String(Math.round(XU.centreX)), String(XU.y), String(Math.round(XU.centreZ))],
+                           place: cU,
+                           isAtEvent: (UU, pU) => Sj(UU, pU, cU)
+ ... (1 more added lines; see GitHub link above)
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21938-L21939` → after: `L23517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23517) · [Before (L21938-L21939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21938-L21939)

```diff
-                     function BU(mm) {
-                       const xm = function(mm) {
+                       function mj(UU) {
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L21956-L22003` → after: `L23534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23534) · [Before (L21956-L22003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L21956-L22003)

```diff
-                       }(mm);
-                       if (null === xm || 0 === xm.length) return null;
-                       let Qm = 0;
-                       const am = mm => {
-                           const am = xm[Qm];
-                           return void 0 !== am && "operator" === am.kind && am.text === mm
-                         },
-                         Xm = () => {
-                           const mm = xm[Qm];
-                           if (void 0 === mm) return null;
-                           if ("number" === mm.kind) return Qm++, mm.value;
-                           if ("-" === mm.text || "+" === mm.text) {
-                             Qm++;
-                             const xm = Xm();
-                             return null === xm ? null : "-" === mm.text ? -xm : xm
-                           }
- ... (32 more removed lines; see GitHub link above)
+                       }
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22005-L22019` → after: `L23536-L23584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23536-L23584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23536-L23584) · [Before (L22005-L22019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22005-L22019)

```diff
-                     function pU(mm) {
-                       return /\d\s*[-+*/]|[()]/.test(mm)
-                     }
-                     const lU = `\\b(${Kv})\\b`,
-                       MU = "`([^`\\n]+)`",
-                       iU = new RegExp(`${lU}${`((?:(?!\\b(?:${Kv})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${MU}\\s+to\\s+|${MU}\\s*(?:\u2192|->)\\s*)${MU}`, "gi"),
-                       WU = new RegExp(`${lU}[*_]*\\s+${MU}\\s+to\\s+${MU}`, "gi"),
-                       jU = /^`?\s*(%|[a-z]+)/i,
-                       qU = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/;
- 
-                     function zU(mm) {
-                       var xm;
-                       const Qm = null === (xm = jU.exec(mm)) || void 0 === xm ? void 0 : xm[1];
-                       return void 0 !== Qm && Av(Qm)
-                     }
+                       function wj(UU) {
+                         const pU = mj(UU);
+                         if (null === pU || 0 === pU.length) return null;
+                         let aU = 0;
+                         const EU = UU => {
+                             const EU = pU[aU];
+                             return void 0 !== EU && "operator" === EU.kind && EU.text === UU
+                           },
+                           cU = () => {
+                             const UU = pU[aU];
+                             if (void 0 === UU) return null;
+                             if ("number" === UU.kind) return aU++, UU.value;
+                             if ("-" === UU.text || "+" === UU.text) {
+                               aU++;
+                               const pU = cU();
+                               return null === pU ? null : "-" === UU.text ? -pU : pU
+ ... (33 more added lines; see GitHub link above)
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22021-L22034` → after: `L23586-L23587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23586-L23587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23586-L23587) · [Before (L22021-L22034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22021-L22034)

```diff
-                     function LU(mm, xm, Qm) {
-                       let am = 0;
-                       const Xm = mm.replace(xm, (function() {
-                         for (var xm, Xm = arguments.length, Om = new Array(Xm), nm = 0; nm < Xm; nm++) Om[nm] = arguments[nm];
-                         const gm = Om[0],
-                           Ym = Om[Om.length - 2],
-                           cm = Om.slice(0, -2);
-                         if ((null !== (xm = mm.slice(0, Ym).match(/`/g)) && void 0 !== xm ? xm : []).length % 2 === 1) return gm;
-                         const Km = Qm(cm, mm.slice(Ym + gm.length));
-                         return null === Km || Km === gm ? gm : (am++, Km)
-                       }));
-                       return {
-                         line: Xm,
-                         turned: am
+                       function Oj(UU) {
+                         return /\d\s*[-+*/]|[()]/.test(UU)
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22036` → after: `L23589-L23594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23589-L23594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23589-L23594) · [Before (L22036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22036)

```diff
-                     }
+                       const Ue = `\\b(${Xv})\\b`,
+                         pe = "`([^`\\n]+)`",
+                         ae = new RegExp(`${Ue}${`((?:(?!\\b(?:${Xv})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${pe}\\s+to\\s+|${pe}\\s*(?:\u2192|->)\\s*)${pe}`, "gi"),
+                         Ee = new RegExp(`${Ue}[*_]*\\s+${pe}\\s+to\\s+${pe}`, "gi"),
+                         ce = /^`?\s*(%|[a-z]+)/i,
+                         Xe = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/;
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22038-L22042` → after: `L23596-L23600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23596-L23600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23596-L23600) · [Before (L22038-L22042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22038-L22042)

```diff
-                     function CU(mm, xm, Qm, am) {
-                       if (Math.abs(am - Qm) <= 1e-9 * Math.abs(Qm)) return null;
-                       const Xm = kv(xm, am > Qm);
-                       return null === Xm || Xm === xm ? null : Xm + mm.slice(xm.length)
-                     }
+                       function de(UU) {
+                         var pU;
+                         const aU = null === (pU = ce.exec(UU)) || void 0 === pU ? void 0 : pU[1];
+                         return void 0 !== aU && bv(aU)
+                       }
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22044-L22049` → after: `L23602-L23625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23602-L23625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23602-L23625) · [Before (L22044-L22049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22044-L22049)

```diff
-                     function RU(mm, xm) {
-                       if (!mm.includes("`")) return {
-                         markdown: mm,
-                         turned: 0
-                       };
-                       const Qm = function(mm) {
+                       function He(UU, pU, aU) {
+                         let EU = 0;
+                         const cU = UU.replace(pU, (function() {
+                           for (var pU, cU = arguments.length, XU = new Array(cU), dU = 0; dU < cU; dU++) XU[dU] = arguments[dU];
+                           const HU = XU[0],
+                             sU = XU[XU.length - 2],
+                             hU = XU.slice(0, -2);
+                           if ((null !== (pU = UU.slice(0, sU).match(/`/g)) && void 0 !== pU ? pU : []).length % 2 === 1) return HU;
+                           const DU = aU(hU, UU.slice(sU + HU.length));
+                           return null === DU || DU === HU ? HU : (EU++, DU)
+                         }));
+                         return {
+                           line: cU,
+                           turned: EU
+                         }
+                       }
+ ... (8 more added lines; see GitHub link above)
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22051` → after: `L23627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23627) · [Before (L22051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22051)

```diff
-                         for (const am of null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.constants) && void 0 !== Qm ? Qm : []) {
+                         for (const EU of null !== (aU = null === UU || void 0 === UU ? void 0 : UU.constants) && void 0 !== aU ? aU : []) {
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22092-L22094` → after: `L23635-L23672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23635-L23672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23635-L23672) · [Before (L22092-L22094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22092-L22094)

```diff
-                     function aN(mm) {
-                       return !mN.test(mm) && !/["\u201c\u201d\u2026]/.test(mm) && !QN.test(mm)
-                     }
+                       function De(UU, pU) {
+                         if (!UU.includes("`")) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const aU = he(pU);
+                         let EU = !1,
+                           cU = 0;
+                         const XU = UU.split("\n").map((UU => {
+                           if (/^\s*(```|~~~)/.test(UU)) return EU = !EU, UU;
+                           if (EU || !UU.includes("`")) return UU;
+                           const pU = He(UU, ae, ((UU, pU) => {
+                               const [aU, EU, cU, XU, dU, HU] = UU, sU = null !== XU && void 0 !== XU ? XU : dU;
+                               if (Dv.test(cU) || void 0 !== dU && vv.test(cU.replace(/`$/, ""))) return null;
+                               if (!Oj(sU) && !Oj(HU) || de(pU)) return null;
+                               const hU = wj(sU),
+ ... (22 more added lines; see GitHub link above)
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22096-L22100` → after: `L23674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23674) · [Before (L22096-L22100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22096-L22100)

```diff
-                     function XN(mm) {
-                       const xm = function(mm) {
-                         var xm;
-                         return aN(mm) && (null !== (xm = mm.match(/\p{L}/gu)) && void 0 !== xm ? xm : []).length >= 4
-                       }(mm) ? function(mm) {
+                       function Me(UU) {
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22105` → after: `L23679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23679) · [Before (L22105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22105)

```diff
-                           return mm.length < xN ? null : `${mm.replace(/\.+$/,"")}\u2026`
+                           return UU.length < ne ? null : `${UU.replace(/\.+$/,"")}\u2026`
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22110-L22114` → after: `L23684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23684) · [Before (L22110-L22114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22110-L22114)

```diff
-                         return `${(Xm>HU/2?am.slice(0,Xm):am).replace(/[\s,.;:!?-]+$/,"")}\u2026`
-                       }(mm) : null;
-                       return null === xm ? null : {
-                         words: `"${xm}"`,
-                         known: [mm.slice(0, xN).toLowerCase()]
+                         return `${(cU>ve/2?EU.slice(0,cU):EU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22116` → after: `L23686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23686) · [Before (L22116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22116)

```diff
-                     }
+                       const Ke = /:\/\/|\bwww\.|discord|\.gg\b|\w\.(?:com|net|org|io|gg|xyz|me|co|tv|ly|link|site|app|dev|uk)\b/i;
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22118-L22125` → after: `L23688-L23690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23688-L23690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23688-L23690) · [Before (L22118-L22125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22118-L22125)

```diff
-                     function ON(mm, xm) {
-                       return [...new Set(mm.filter(xm).map((mm => {
-                         let {
-                           text: xm
-                         } = mm;
-                         return xm.trim()
-                       })))]
-                     }
+                       function Ve(UU) {
+                         return Ke.test(UU)
+                       }
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22127-L22136` → after: `L23692-L23739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23692-L23739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23692-L23739) · [Before (L22127-L22136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22127-L22136)

```diff
-                     function nN(mm) {
-                       var xm;
-                       const Qm = function(mm) {
-                           var xm;
-                           return null !== (xm = mm.messages) && void 0 !== xm ? xm : mm.playerText.map((mm => ({
-                             text: mm,
-                             where: ""
-                           })))
-                         }(mm),
-                         am = ON(Qm, (mm => {
+                       function be(UU) {
+                         return !Ae.test(UU) && !/["\u201c\u201d\u2026]/.test(UU) && !Ke.test(UU)
+                       }
+ 
+                       function Ce(UU) {
+                         var pU;
+                         return be(UU) && (null !== (pU = UU.match(/\p{L}/gu)) && void 0 !== pU ? pU : []).length >= 4
+                       }
+ 
+                       function re(UU) {
+                         const pU = Ce(UU) ? Me(UU) : null;
+                         return null === pU ? null : {
+                           words: `"${pU}"`,
+                           known: [UU.slice(0, ne).toLowerCase()]
+                         }
+                       }
+ ... (32 more added lines; see GitHub link above)
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22142-L22153` → after: `L23745-L23755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23745-L23755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23745-L23755) · [Before (L22142-L22153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22142-L22153)

```diff
-                       if (am.length > 0) {
-                         const mm = 1 === am.length ? am[0] : function(mm) {
-                           const [xm, ...Qm] = mm;
-                           let am = xm.length;
-                           for (const Xm of Qm) {
-                             let mm = 0;
-                             for (; mm < am && mm < Xm.length && Xm[mm].toLowerCase() === xm[mm].toLowerCase();) mm++;
-                             am = mm
-                           }
-                           return (mm.every((mm => mm.length === am || !/\w/.test(mm[am]))) ? xm.slice(0, am) : xm.slice(0, Math.max(0, xm.slice(0, am).lastIndexOf(" ")))).trim()
-                         }(am);
-                         return mm.length >= xN ? XN(mm) : null
+                         if (aU.length > 0) {
+                           const UU = 1 === aU.length ? aU[0] : Te(aU);
+                           return UU.length >= ne ? re(UU) : null
+                         }
+                         const EU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             where: pU
+                           } = UU;
+                           return "onPlayerJoin" === (0, Qn.i)(pU)
+                         }));
+                         return 1 === EU.length ? re(EU[0]) : null
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22164-L22175` → after: `L23758-L23769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23758-L23769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23758-L23769) · [Before (L22164-L22175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22164-L22175)

```diff
-                     function gN(mm) {
-                       var xm;
-                       const Qm = ON(null !== (xm = mm.messages) && void 0 !== xm ? xm : [], (mm => {
-                         let {
-                           text: xm,
-                           where: Qm
-                         } = mm;
-                         return "onPlayerJoin" !== (0, NK.m)(Qm) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(xm)
-                       }));
-                       return 1 === Qm.length ? XN(Qm[0]) : null
-                     }
-                     const YN = /^(?:onMobKilledPlayer|onPlayerKilled|onPlayerDied|onRespawnRequest|onAttemptKillPlayer)$/;
+                       function le(UU) {
+                         var pU;
+                         const aU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             text: pU,
+                             where: aU
+                           } = UU;
+                           return "onPlayerJoin" !== (0, Qn.i)(aU) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(pU)
+                         }));
+                         return 1 === aU.length ? re(aU[0]) : null
+                       }
+                       const Re = /^(?:onMobKilledPlayer|onPlayerKilled|onPlayerDied|onRespawnRequest|onAttemptKillPlayer)$/;
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22177-L22187` → after: `L23771-L23781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23771-L23781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23771-L23781) · [Before (L22177-L22187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22177-L22187)

```diff
-                     function vN(mm) {
-                       var xm;
-                       const Qm = ON(null !== (xm = mm.messages) && void 0 !== xm ? xm : [], (mm => {
-                         let {
-                           text: xm,
-                           where: Qm
-                         } = mm;
-                         return YN.test((0, NK.m)(Qm)) || /\b(?:got you|you died|eliminated)\b/i.test(xm)
-                       }));
-                       return 1 === Qm.length ? XN(Qm[0]) : null
-                     }
+                       function Fe(UU) {
+                         var pU;
+                         const aU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             text: pU,
+                             where: aU
+                           } = UU;
+                           return Re.test((0, Qn.i)(aU)) || /\b(?:got you|you died|eliminated)\b/i.test(pU)
+                         }));
+                         return 1 === aU.length ? re(aU[0]) : null
+                       }
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22189-L22190` → after: `L23783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23783) · [Before (L22189-L22190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22189-L22190)

```diff
-                     function cN(mm, xm) {
-                       const Qm = function(mm) {
+                       function Pe(UU) {
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22192` → after: `L23785-L23786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23785-L23786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23785-L23786) · [Before (L22192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22192)

```diff
-                         return void 0 === xm ? [] : [...xm.slice(28).replace(/\.$/, "").matchAll(/\s*([^,()]+?)\s*(?:\(([^()]*)\))?\s*(?:,|$)/g)].flatMap((mm => {
+                         if (void 0 === pU) return [];
+                         return [...pU.slice(28).replace(/\.$/, "").matchAll(/\s*([^,()]+?)\s*(?:\(([^()]*)\))?\s*(?:,|$)/g)].flatMap((UU => {
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22196` → after: `L23790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23790) · [Before (L22196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22196)

```diff
-                             values: (null !== (xm = mm[2]) && void 0 !== xm ? xm : "").split(/,\s*/).filter((mm => "" !== mm.trim()))
+                             values: (null !== (pU = UU[2]) && void 0 !== pU ? pU : "").split(/,\s*/).filter((UU => "" !== UU.trim()))
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22199-L22202` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23793) · [Before (L22199-L22202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22199-L22202)

```diff
-                       }(xm);
-                       return Qm.length > 0 ? Qm : mm.events
-                     }
-                     const KN = /(?:^|[\s_:-])(?:shop|buy|bought|purchases?)(?=$|[\s_:-])|purchase/i;
+                       }
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22204-L22206` → after: `L23795-L23830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23795-L23830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23795-L23830) · [Before (L22204-L22206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22204-L22206)

```diff
-                     function yN(mm, xm) {
-                       const Qm = cN(mm, xm).filter((mm => {
-                           let {
+                       function Ie(UU, pU) {
+                         const aU = Pe(pU);
+                         return aU.length > 0 ? aU : UU.events
+                       }
+ 
+                       function Ze(UU) {
+                         const pU = UU.filter((UU => !/^[\d\s.,]+$/.test(UU) && be(UU)));
+                         let aU = [];
+                         for (const EU of pU) {
+                           if ([...aU, EU].join(", ").length > ve) break;
+                           aU = [...aU, EU]
+                         }
+                         return 0 === aU.length ? null : aU.length < UU.length ? `${aU.join(", ")}, \u2026` : aU.join(", ")
+                       }
+                       const xe = /(?:^|[\s_:-])(?:shop|buy|bought|purchases?)(?=$|[\s_:-])|purchase/i;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22219-L22223` → after: `L23834-L23850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23834-L23850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23834-L23850) · [Before (L22219-L22223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22219-L22223)

```diff
-                           return 0 === Qm.length ? null : Qm.length < mm.length ? `${Qm.join(", ")}, \u2026` : Qm.join(", ")
-                         }(Qm[0].values) : null;
-                       return null === am ? null : {
-                         words: `(${am})`,
-                         known: Qm[0].values.filter((mm => "\u2026" !== mm))
+                           of Ie(UU, pU))
+                           if (/boss/i.test(cU) && XU.length > 0) {
+                             if (!Be.test(cU) || XU.length > 1 || "\u2026" === XU[0] || ue.test(XU[0].trim())) return null;
+                             aU.add(XU[0].toLowerCase())
+                           } for (const {
+                             name: cU,
+                             value: XU
+                           }
+                           of UU.constants) {
+                           const UU = /^"([^"]{2,20})"$/.exec(XU);
+                           null !== UU && /(?:^|\.)BOSS_?(?:NAME|TYPE|MOB)$/i.test(cU) && aU.add(UU[1].toLowerCase())
+                         }
+                         const [EU] = [...aU];
+                         return 1 === aU.size && /^[a-z][a-z' -]{1,19}$/.test(EU) && "boss" !== EU ? {
+                           words: `${EU.replace(/(^|\s)([a-z])/g,((UU,pU,aU)=>pU+aU.toUpperCase()))}${/\bboss$/.test(EU)?"":" boss"}`,
+                           known: [EU]
+ ... (1 more added lines; see GitHub link above)
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22229-L22239` → after: `L23853-L23883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23853-L23883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23853-L23883) · [Before (L22229-L22239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22229-L22239)

```diff
-                     function bN(mm, xm) {
-                       const Qm = new Set;
-                       for (const {
-                           eventType: Xm,
-                           values: Om
-                         }
-                         of cN(mm, xm))
-                         if (/boss/i.test(Xm) && Om.length > 0) {
-                           if (!eN.test(Xm) || Om.length > 1 || "\u2026" === Om[0] || FN.test(Om[0].trim())) return null;
-                           Qm.add(Om[0].toLowerCase())
-                         } for (const {
+                       function Ne(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase()
+                       }
+                       const Le = "(?:_?(?:MS|MILLIS|SECONDS|SECS|MINUTES|MINS))",
+                         Ge = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Le}?|(?:ROUND|MATCH|GAME)${Le}|TIME_?LIMIT${Le}?)$`),
+                         Se = /START|DELAY|COUNTDOWN|RESET|BREAK|VOTE|RESPAWN|END|WAIT|LOBBY|INTERVAL|BUDGET|LEFT|WARN|TICK|(?:^|[._])(?:PRE|POST)(?:_|$)/;
+ 
+                       function ie(UU, pU) {
+                         if (!/^[\d\s*().]+$/.test(pU)) return null;
+                         const aU = pU.replace(/[()\s]/g, "").split("*").map(Number);
+                         if (aU.some((UU => !Number.isFinite(UU)))) return null;
+                         const EU = aU.reduce(((UU, pU) => UU * pU), 1),
+                           cU = Ne(UU),
+                           XU = /MS\b|MILLI/.test(cU) || /\*\s*1000\b/.test(pU) ? EU / 1e3 : /SEC/.test(cU) ? EU : /MIN/.test(cU) ? 60 * EU : null;
+                         if (null === XU || XU <= 0) return null;
+                         if (XU < 60) return `${XU} second${1===XU?"":"s"}`;
+ ... (15 more added lines; see GitHub link above)
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22274-L22291` → after: `L23894-L23906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23894-L23906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23894-L23906) · [Before (L22274-L22291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22274-L22291)

```diff
-                     function JN(mm) {
-                       const xm = Gc(mm),
-                         Qm = mm.constants.filter((mm => {
-                           let {
-                             name: Qm
-                           } = mm;
-                           const am = VN(Qm);
-                           return uN.test(am) && !PN.test(am.replace(uN, "")) && !xm.has(Qm)
-                         }));
-                       if (1 !== Qm.length || /`/.test(Qm[0].value)) return null;
-                       const {
-                         name: am,
-                         value: Xm
-                       } = Qm[0];
-                       return {
-                         words: `\`${am} = ${Xm}\``,
- ... (2 more removed lines; see GitHub link above)
+                       function ee(UU, pU) {
+                         if (null === UU || void 0 === UU) return {};
+                         const aU = [
+                             ["welcome", qe(UU)],
+                             ["shop", ze(UU, pU)],
+                             ["boss", Ye(UU, pU)],
+                             ["roundTime", je(UU)],
+                             ["winMessage", le(UU)],
+                             ["deathMessage", Fe(UU)]
+                           ],
+                           EU = {};
+                         for (const [cU, XU] of aU) null !== XU && (EU[cU] = XU);
+                         return EU
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22293-L22310` → after: `L23908-L23924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23908-L23924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23908-L23924) · [Before (L22293-L22310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22293-L22310)

```diff
-                     }
-                     const AN = /^(?:$|[\s*_]*[.,;:!?)\]]|\s+(?:is|isn't|was|has|in|on|at|to|for|before|after|between|during|and|or|so|with|by|from|first|more|less|sooner|faster|earlier|now|too|quickly|easily|right|once|when|if|while|until|again|instead|then)\b|\s+\[\[)/i,
-                       ZN = {
-                         welcome: /\b([Tt]he|[Yy]our)\s+((?:(?:current|existing|old|first)\s+)?(?:welcome|join|joining|intro|opening)\s+(?:message|text|line))\b(?![\s*_]*[("\u201c'`])/,
-                         shop: /\b([Tt]he|[Yy]our)\s+(shop(?:\s+items?)?)\b(?!['\u2019]s|-)(?![\s*_]*[("\u201c'`])/,
-                         boss: /\b([Tt]he|[Yy]our)\s+((?:final\s+|big\s+|last\s+)?)boss\b(?!['\u2019]s|es)(?![\s*_]*[("\u201c'`])/,
-                         roundTime: /\b([Tt]he|[Yy]our)\s+((?:round|match|game)\s+(?:time\s+limit|timer|length|duration|time)|time\s+limit|timer)\b(?!\s+(?:callback|code|function|hits|reaches|runs|constant)\b)(?![\s*_]*[("\u201c'`])/,
-                         winMessage: /\b([Tt]he|[Yy]our)\s+((?:round\s+)?(?:win|winning|winner|victory|finish|escape)\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/,
-                         deathMessage: /\b([Tt]he|[Yy]our)\s+(death\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/
-                       },
-                       kN = {
-                         welcome: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:welcome|join|joining|intro)\s+(?:message|text)\b/i,
-                         shop: /\b(?:add|build|make|create|open|place)\s+(?:a|an)\s+(?:new\s+)?shop\b(?!\s+items?)/i,
-                         boss: /\b(?:add|new|second|another)\s+(?:a\s+)?(?:[\w-]+\s+)?boss\b/i,
-                         roundTime: /\b(?:add|new)\s+(?:a\s+)?(?:[\w-]+\s+)?(?:timer|time limit)\b/i,
-                         winMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:win|winning|victory|finish|escape)\s+(?:message|text)\b/i,
- ... (2 more removed lines; see GitHub link above)
+                       const Qe = /^(?:$|[\s*_]*[.,;:!?)\]]|\s+(?:is|isn't|was|has|in|on|at|to|for|before|after|between|during|and|or|so|with|by|from|first|more|less|sooner|faster|earlier|now|too|quickly|easily|right|once|when|if|while|until|again|instead|then)\b|\s+\[\[)/i,
+                         te = {
+                           welcome: /\b([Tt]he|[Yy]our)\s+((?:(?:current|existing|old|first)\s+)?(?:welcome|join|joining|intro|opening)\s+(?:message|text|line))\b(?![\s*_]*[("\u201c'`])/,
+                           shop: /\b([Tt]he|[Yy]our)\s+(shop(?:\s+items?)?)\b(?!['\u2019]s|-)(?![\s*_]*[("\u201c'`])/,
+                           boss: /\b([Tt]he|[Yy]our)\s+((?:final\s+|big\s+|last\s+)?)boss\b(?!['\u2019]s|es)(?![\s*_]*[("\u201c'`])/,
+                           roundTime: /\b([Tt]he|[Yy]our)\s+((?:round|match|game)\s+(?:time\s+limit|timer|length|duration|time)|time\s+limit|timer)\b(?!\s+(?:callback|code|function|hits|reaches|runs|constant)\b)(?![\s*_]*[("\u201c'`])/,
+                           winMessage: /\b([Tt]he|[Yy]our)\s+((?:round\s+)?(?:win|winning|winner|victory|finish|escape)\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/,
+                           deathMessage: /\b([Tt]he|[Yy]our)\s+(death\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/
+                         },
+                         Je = {
+                           welcome: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:welcome|join|joining|intro)\s+(?:message|text)\b/i,
+                           shop: /\b(?:add|build|make|create|open|place)\s+(?:a|an)\s+(?:new\s+)?shop\b(?!\s+items?)/i,
+                           boss: /\b(?:add|new|second|another)\s+(?:a\s+)?(?:[\w-]+\s+)?boss\b/i,
+                           roundTime: /\b(?:add|new)\s+(?:a\s+)?(?:[\w-]+\s+)?(?:timer|time limit)\b/i,
+                           winMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:win|winning|victory|finish|escape)\s+(?:message|text)\b/i,
+                           deathMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?death\s+(?:message|text)\b/i
+ ... (1 more added lines; see GitHub link above)
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22312-L22314` → after: `L23926-L23928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23926-L23928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23926-L23928) · [Before (L22312-L22314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22312-L22314)

```diff
-                     function oN(mm) {
-                       return [...mm.matchAll(/`[^`]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|\[\[[^\]\n]*\]\]|\[[^\]\n]*\]\([^)\n]*\)/g)].map((mm => [mm.index, mm.index + mm[0].length]))
-                     }
+                       function ye(UU) {
+                         return [...UU.matchAll(/`[^`]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|\[\[[^\]\n]*\]\]|\[[^\]\n]*\]\([^)\n]*\)/g)].map((UU => [UU.index, UU.index + UU[0].length]))
+                       }
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22316-L22345` → after: `L23930-L23959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23930-L23959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23930-L23959) · [Before (L22316-L22345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22316-L22345)

```diff
-                     function SN(mm, xm, Qm) {
-                       const am = oN(mm);
-                       for (const Om of mm.matchAll(new RegExp(ZN[xm].source, "g"))) {
-                         const nm = Om.index,
-                           gm = nm + Om[0].length;
-                         if (am.some((mm => {
-                             let [xm, Qm] = mm;
-                             return nm < Qm && gm > xm
-                           }))) continue;
-                         const Ym = Om[1],
-                           cm = Om[2],
-                           Km = mm.slice(gm);
-                         if (/^[^.!?\n]{0,40}?\bfrom\s+[`"\u201c]/.test(Km)) return "named";
-                         const ym = /^[A-Z]/.test(Ym);
-                         let em;
-                         if ("shop" === xm) {
- ... (14 more removed lines; see GitHub link above)
+                       function ke(UU, pU, aU) {
+                         const EU = ye(UU);
+                         for (const XU of UU.matchAll(new RegExp(te[pU].source, "g"))) {
+                           const dU = XU.index,
+                             HU = dU + XU[0].length;
+                           if (EU.some((UU => {
+                               let [pU, aU] = UU;
+                               return dU < aU && HU > pU
+                             }))) continue;
+                           const sU = XU[1],
+                             hU = XU[2],
+                             DU = UU.slice(HU);
+                           if (/^[^.!?\n]{0,40}?\bfrom\s+[`"\u201c]/.test(DU)) return "named";
+                           const vU = /^[A-Z]/.test(sU);
+                           let AU;
+                           if ("shop" === pU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22347-L22349` → after: `L23961-L23989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23961-L23989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23961-L23989) · [Before (L22347-L22349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22347-L22349)

```diff
-                     function TN(mm, xm) {
-                       return vY(mm, (mm => {
-                         const {
+                       function oe(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+                         const EU = UU.join("\n").toLowerCase(),
+                           cU = Object.keys(pU).filter((aU => !UU.some((UU => Je[aU].test(UU))) && !pU[aU].known.some((UU => EU.includes(UU.toLowerCase())))));
+                         if (0 === cU.length) return {
+                           texts: [...UU],
+                           quotes: []
+                         };
+                         const XU = new Set,
+                           dU = [],
+                           HU = UU.map(((UU, EU) => {
+                             if (EU < aU) return UU;
+                             let HU = !1;
+                             return UU.split("\n").map((UU => {
+                               if (/^\s*(?:```|~~~)/.test(UU)) return HU = !HU, UU;
+                               if (HU || /^\s*#/.test(UU) || /^\s*(?:[-*+]\s+)?(?:\*\*)?Where\b/i.test(UU)) return UU;
+ ... (13 more added lines; see GitHub link above)
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22352-L22380` → after: `L23992-L23997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR23992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L23992-L23997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L23992-L23997) · [Before (L22352-L22380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22352-L22380)

```diff
-                         } = function(mm, xm) {
-                           let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                           const am = mm.join("\n").toLowerCase(),
-                             Xm = Object.keys(xm).filter((Qm => !mm.some((mm => kN[Qm].test(mm))) && !xm[Qm].known.some((mm => am.includes(mm.toLowerCase())))));
-                           if (0 === Xm.length) return {
-                             texts: [...mm],
-                             quotes: []
-                           };
-                           const Om = new Set,
-                             nm = [],
-                             gm = mm.map(((mm, am) => {
-                               if (am < Qm) return mm;
-                               let gm = !1;
-                               return mm.split("\n").map((mm => {
-                                 if (/^\s*(?:```|~~~)/.test(mm)) return gm = !gm, mm;
-                                 if (gm || /^\s*#/.test(mm) || /^\s*(?:[-*+]\s+)?(?:\*\*)?Where\b/i.test(mm)) return mm;
- ... (13 more removed lines; see GitHub link above)
+                         }
+                       }
+ 
+                       function ge(UU, pU) {
+                         return Oh(UU, (UU => {
+                           const {
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22384-L22397` → after: `L24005-L24013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24005-L24013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24005-L24013) · [Before (L22384-L22397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22384-L22397)

```diff
-                         }(mm, xm, 1);
-                         return {
-                           texts: Qm,
-                           isChanged: am.length > 0
-                         }
-                       }))
-                     }
-                     const rN = {
-                         sendMessage: 1,
-                         sendFlyingMiddleMessage: 1
-                       },
-                       dN = 50,
-                       sN = /^((?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*)/,
-                       GN = /^(In the code that runs when a player joins \(onPlayerJoin\):\s*)/i;
+                         }))
+                       }
+                       const me = {
+                           sendMessage: 1,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         we = 50,
+                         Oe = /^((?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*)/,
+                         UQ = /^(In the code that runs when a player joins \(onPlayerJoin\):\s*)/i;
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22399-L22401` → after: `L24015-L24018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24015-L24018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24015-L24018) · [Before (L22399-L22401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22399-L22401)

```diff
-                     function fN(mm) {
-                       return mm.toLowerCase().replace(/\s+/g, " ").trim()
-                     }
+                       function pQ(UU) {
+                         var pU, aU;
+                         return void 0 === UU ? null : null !== (pU = null === (aU = /\bapi\.(\w+)/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+                       }
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22403-L22411` → after: `L24020-L24022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24020-L24022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24020-L24022) · [Before (L22403-L22411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22403-L22411)

```diff
-                     function hN(mm, xm) {
-                       for (const Qm of mm.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
-                         if (Qm[2].replace(/\\(.)/g, "$1") === xm) return {
-                           start: Qm.index,
-                           end: Qm.index + Qm[0].length,
-                           quote: Qm[1]
-                         };
-                       return null
-                     }
+                       function aQ(UU) {
+                         return UU.toLowerCase().replace(/\s+/g, " ").trim()
+                       }
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22413-L22415` → after: `L24024-L24032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24024-L24032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24024-L24032) · [Before (L22413-L22415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22413-L22415)

```diff
-                     function UN(mm) {
-                       return mm.length > dN ? `${(0,lO.n)(mm,dN-1).trimEnd()}\u2026` : mm
-                     }
+                       function EQ(UU, pU) {
+                         for (const aU of UU.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
+                           if (aU[2].replace(/\\(.)/g, "$1") === pU) return {
+                             start: aU.index,
+                             end: aU.index + aU[0].length,
+                             quote: aU[1]
+                           };
+                         return null
+                       }
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22417-L22436` → after: `L24034-L24036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24034-L24036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24034-L24036) · [Before (L22417-L22436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22417-L22436)

```diff
-                     function NN(mm, xm) {
-                       var Qm, am, Xm;
-                       const Om = null !== (Qm = mm.messages) && void 0 !== Qm ? Qm : [],
-                         nm = Om.find((mm => "onPlayerJoin" === (0, NK.m)(mm.where))),
-                         gm = Om.filter((mm => void 0 !== mm.line && aN(mm.text) && !mm.line.includes("`") && (/\bwelcome\b/i.test(mm.text) || mm === nm) && (null === xm || function(mm) {
-                           var xm, Qm;
-                           return void 0 === mm ? null : null !== (xm = null === (Qm = /\bapi\.(\w+)/.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
-                         }(mm.line) === xm) && null !== hN(mm.line, mm.text)));
-                       return null !== (am = null !== (Xm = gm.find((mm => /\bwelcome\b/i.test(mm.text)))) && void 0 !== Xm ? Xm : gm[0]) && void 0 !== am ? am : null
-                     }
-                     const wN = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using)\b[^.!?]*\b(?:message|text|welcome|line)\b/i,
-                       IN = /\b(?:change|replace|rewrite|update|edit|reword)\s+(?:the|your)\s+(?:\w+\s+)?(?:message|text)\b|\bto\s+(?:the|your)\s+(?:welcome|join)\s+(?:message|text)\b/i,
-                       EN = /\b(?:change|replace|update|rewrite|edit|reword)\s+(?:the|your)\s+(?:welcome|join(?:ing)?)\s+(?:message|text)\b/i;
- 
-                     function BN(mm, xm) {
-                       return ![...mm.matchAll(/\bon[A-Z]\w*/g)].some((mm => {
- ... (4 more removed lines; see GitHub link above)
+                       function cQ(UU) {
+                         return UU.length > we ? `${(0,kd.o)(UU,we-1).trimEnd()}\u2026` : UU
+                       }
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22438-L22441` → after: `L24038-L24047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24038-L24047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24038-L24047) · [Before (L22438-L22441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22438-L22441)

```diff
-                     function pN(mm) {
-                       return mm.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((mm => "" !== mm)).slice(0, 2).join(" ")
-                     }
-                     const lN = /^(?:check it worked|target)\b/i;
+                       function XQ(UU, pU) {
+                         var aU, EU, cU;
+                         const XU = null !== (aU = UU.messages) && void 0 !== aU ? aU : [],
+                           dU = XU.find((UU => "onPlayerJoin" === (0, Qn.i)(UU.where))),
+                           HU = XU.filter((UU => void 0 !== UU.line && be(UU.text) && !UU.line.includes("`") && (/\bwelcome\b/i.test(UU.text) || UU === dU) && (null === pU || pQ(UU.line) === pU) && null !== EQ(UU.line, UU.text)));
+                         return null !== (EU = null !== (cU = HU.find((UU => /\bwelcome\b/i.test(UU.text)))) && void 0 !== cU ? cU : HU[0]) && void 0 !== EU ? EU : null
+                       }
+                       const dQ = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using)\b[^.!?]*\b(?:message|text|welcome|line)\b/i,
+                         HQ = /\b(?:change|replace|rewrite|update|edit|reword)\s+(?:the|your)\s+(?:\w+\s+)?(?:message|text)\b|\bto\s+(?:the|your)\s+(?:welcome|join)\s+(?:message|text)\b/i,
+                         sQ = /\b(?:change|replace|update|rewrite|edit|reword)\s+(?:the|your)\s+(?:welcome|join(?:ing)?)\s+(?:message|text)\b/i;
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22443-L22450` → after: `L24049-L24185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24049-L24185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24049-L24185) · [Before (L22443-L22450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22443-L22450)

```diff
-                     function MN(mm, xm, Qm, am) {
-                       let Xm = !1;
-                       const Om = [];
-                       for (let em = xm.start + 1; em < xm.end; em++) {
-                         const xm = mm[em];
-                         if (!(em < Qm && "" !== xm.trim() && !/^\s*#/.test(xm))) {
-                           Om.push(xm);
-                           continue
+                       function hQ(UU, pU) {
+                         return ![...UU.matchAll(/\bon[A-Z]\w*/g)].some((UU => {
+                           let [pU] = UU;
+                           return "onPlayerJoin" !== pU
+                         })) && (dQ.test(UU) || !pU && /\bonPlayerJoin\b/.test(UU))
+                       }
+ 
+                       function DQ(UU) {
+                         return UU.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((UU => "" !== UU)).slice(0, 2).join(" ")
+                       }
+                       const vQ = /^(?:check it worked|target)\b/i;
+ 
+                       function AQ(UU, pU, aU, EU) {
+                         let cU = !1;
+                         const XU = [];
+                         for (let AU = pU.start + 1; AU < pU.end; AU++) {
+ ... (121 more added lines; see GitHub link above)
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22452-L22453` → after: `L24187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24187) · [Before (L22452-L22453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22452-L22453)

```diff
-                         const nm = xV.exec(xm),
-                           gm = null === nm ? xm : xm.slice(nm[0].length);
+                         const pU = fQ.exec(UU);
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22474-L22514` → after: `L24190-L24195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24190-L24195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24190-L24195) · [Before (L22474-L22514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22474-L22514)

```diff
-                           const am = /^(\s*)(\d+)([.)]\s+)/.exec(mm);
-                           if (null === am) return mm;
-                           const Xm = am[1].length;
-                           for (const Om of Km.keys()) Om > Xm && Km.delete(Om);
-                           const nm = Om.slice(0, xm).findLast((mm => "" !== mm.trim()));
-                           "1" !== am[2] || void 0 === nm || /^\s*\d+[.)]\s/.test(nm) || Km.delete(Xm);
-                           const gm = (null !== (Qm = Km.get(Xm)) && void 0 !== Qm ? Qm : 0) + 1;
-                           return Km.set(Xm, gm), `${am[1]}${gm}${am[3]}${mm.slice(am[0].length)}`
-                         }));
-                       mm.splice(xm.start + 1, xm.end - xm.start - 1, ...ym)
-                     }
-                     const iN = /^(?:(?:in|at|inside|to|on|into)\s+(?:the\s+)?(?:(?:start|top|beginning)\s+of\s+)?`?onPlayerJoin`?(?:\s*\([^)]*\))?(?:\s+callback)?|when\s+(?:a\s+|new\s+)?players?\s+(?:first\s+)?joins?|on\s+join|as\s+(?:a\s+|new\s+)?players?\s+joins?)(?!\w)\s*/i,
-                       WN = /^(?:add|send|show|put|display|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:"[^"\n]{1,60}"\s+|[\w-]+\s+){0,3}?)(?:message|text|tip)\s+/i,
-                       jN = /\b(?:big|flying|screen|middle|title|countdown|second|timed|delayed|sound|global|server|private)\b/i,
-                       qN = /\b(?:after\s+\d|seconds?\s+after|minutes?\s+after|later|if\s+(?:they|the player|players)\s+(?:hasn't|haven't|has not|have not|didn't|don't)|every|each time|again|at\s+\d+\s+minutes?)\b/i,
-                       zN = {
- ... (25 more removed lines; see GitHub link above)
+                           const EU = pU[1].toLowerCase(),
+                             cU = null !== (aU = CQ[EU]) && void 0 !== aU ? aU : CQ[`${EU}e`];
+                           return void 0 === cU ? null : {
+                             verb: cU,
+                             after: UU.slice(pU[0].length)
+                           }
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22516-L22523` → after: `L24197-L24199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24197-L24199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24197-L24199) · [Before (L22516-L22523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22516-L22523)

```diff
-                       }
-                       const xm = RN.exec(mm);
-                       if (null !== xm) {
-                         var Qm;
-                         const am = xm[1].toLowerCase(),
-                           Xm = null !== (Qm = zN[am]) && void 0 !== Qm ? Qm : zN[`${am}e`];
-                         return void 0 === Xm ? null : {
-                           verb: Xm,
+                         const EU = /^,?\s*(?:(like|such as)\s+|:\s*)(?=["\u201c])/i.exec(UU);
+                         return null !== EU ? {
+                           verb: void 0 === EU[1] ? "says" : "says something like",
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22534-L22536` → after: `L24219-L24232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24219-L24232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24219-L24232) · [Before (L22534-L22536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22534-L22536)

```diff
-                     function xw(mm) {
-                       return /^\s*/.exec(mm)[0].replace(/\t/g, "    ").length
-                     }
+                       function FQ(UU) {
+                         var pU, aU, EU, cU;
+                         const XU = oC.exec(UU);
+                         if (null === XU) return null;
+                         const dU = UU.slice(XU[0].length),
+                           HU = null !== (pU = null === (aU = Oe.exec(dU)) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : "",
+                           sU = dU.slice(HU.length),
+                           hU = null !== (EU = null === (cU = UQ.exec(sU)) || void 0 === cU ? void 0 : cU[0]) && void 0 !== EU ? EU : "";
+                         return {
+                           head: `${XU[0]}${HU}`,
+                           joinStep: hU,
+                           text: sU.slice(hU.length)
+                         }
+                       }
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22538-L22545` → after: `L24234-L24249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24234-L24249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24234-L24249) · [Before (L22538-L22545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22538-L22545)

```diff
-                     function Qw(mm, xm) {
-                       const Qm = xw(mm[xm]);
-                       let am = vV(mm, xm).end;
-                       for (;;) {
-                         let xm = am;
-                         for (; xm < mm.length && "" === mm[xm].trim();) xm++;
-                         if (xm === mm.length || !xV.test(mm[xm]) || xw(mm[xm]) <= Qm) return am;
-                         am = vV(mm, xm).end
+                       function PQ(UU, pU) {
+                         var aU, EU;
+                         const cU = FQ(UU);
+                         if (null === cU || bQ.test(cU.text) || /\b(?:change|replace|rewrite|edit|update|existing|current)\b/i.test(cU.text)) return null;
+                         const XU = KQ.exec(cU.text);
+                         if (null === XU || VQ.test(null !== (aU = XU[1]) && void 0 !== aU ? aU : "")) return null;
+                         let dU = cU.text.slice(XU[0].length);
+                         const HU = MQ.exec(dU);
+                         if (null === HU && "" === cU.joinStep) return null;
+                         dU = dU.slice(null !== (EU = null === HU || void 0 === HU ? void 0 : HU[0].length) && void 0 !== EU ? EU : 0);
+                         const sU = qQ(dU);
+                         var hU;
+                         if (null === sU) return /\bwelcome\b/i.test(null !== (hU = XU[1]) && void 0 !== hU ? hU : "") ? "drop" : null;
+                         const DU = "onPlayerJoin" === (0, Qn.i)(pU.where) ? cU.joinStep : "",
+                           vU = `change your welcome message ("${cQ(pU.text)}") so it also ${sU.verb} ${sU.after}`;
+                         return `${cU.head}${DU}${""===DU&&/^[A-Z]/.test(cU.text)?`C${vU.slice(1)}`:vU}`
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22547` → after: `L24251-L24259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24251-L24259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24251-L24259) · [Before (L22547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22547)

```diff
-                     }
+                       const IQ = /^(?:add|put|sell|offer)\s+(?:a|an|the)\s+(?:new\s+|cheap\s+|cheaper\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|\u201c([^\u201d\n]{2,40})\u201d)\s+(?:item\s+|upgrade\s+|power-?up\s+)?(?:in|to|into)\s+(?:the|your)\s+shop\b/i,
+                         ZQ = /^\s*(?:,\s*)?(?:that|which)\s+(costs|cost|is|gives|lasts)\b/i,
+                         xQ = {
+                           costs: "cost",
+                           cost: "cost",
+                           is: "be",
+                           gives: "give",
+                           lasts: "last"
+                         };
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22549-L22560` → after: `L24261-L24277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24261-L24277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24261-L24277) · [Before (L22549-L22560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22549-L22560)

```diff
-                     function aw(mm) {
-                       var xm, Qm, am, Xm;
-                       const Om = xV.exec(mm);
-                       if (null === Om) return null;
-                       const nm = mm.slice(Om[0].length),
-                         gm = null !== (xm = null === (Qm = sN.exec(nm)) || void 0 === Qm ? void 0 : Qm[0]) && void 0 !== xm ? xm : "",
-                         Ym = nm.slice(gm.length),
-                         cm = null !== (am = null === (Xm = GN.exec(Ym)) || void 0 === Xm ? void 0 : Xm[0]) && void 0 !== am ? am : "";
-                       return {
-                         head: `${Om[0]}${gm}`,
-                         joinStep: cm,
-                         text: Ym.slice(cm.length)
+                       function zQ(UU, pU, aU) {
+                         var EU, cU, XU;
+                         const dU = FQ(UU),
+                           HU = null === dU ? null : IQ.exec(dU.text);
+                         if (null === dU || null === HU) return null;
+                         const sU = (null !== (EU = null !== (cU = null !== (XU = HU[1]) && void 0 !== XU ? XU : HU[2]) && void 0 !== cU ? cU : HU[3]) && void 0 !== EU ? EU : HU[4]).trim(),
+                           hU = aQ(sU);
+                         if (![...pU.events, ...Ie(pU, aU)].some((UU => {
+                             let {
+                               eventType: pU,
+                               values: aU
+                             } = UU;
+                             return /shop|buy|bought|purchase/i.test(pU) && aU.some((UU => aQ(UU) === hU))
+                           }))) return null;
+                         const DU = dU.text.slice(HU[0].length),
+                           vU = ZQ.exec(DU);
+ ... (1 more added lines; see GitHub link above)
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22562` → after: `L24279-L24281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24279-L24281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24279-L24281) · [Before (L22562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22562)

```diff
-                     }
+                       const BQ = /^(?:[Gg]ive|[Hh]and)\s+(?:(?:new\s+|each\s+|every\s+|all\s+)?(?:players?|them|everyone|the\s+player)\s+)?(?:a|an|one|the|\d{1,3})\s+(?:free\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3}))(?: … [truncated]
+                         uQ = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well|after|when|if|once|every|each|at|only|instead)\b)/i,
+                         YQ = /\b(?:on[A-Z]\w*|tick|playerCommand)\b/g;
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22564-L22589` → after: `L24283-L24300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24283-L24300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24283-L24300) · [Before (L22564-L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22564-L22589)

```diff
-                     function Xw(mm, xm) {
-                       var Qm, am;
-                       const Xm = aw(mm);
-                       if (null === Xm || qN.test(Xm.text) || /\b(?:change|replace|rewrite|edit|update|existing|current)\b/i.test(Xm.text)) return null;
-                       const Om = WN.exec(Xm.text);
-                       if (null === Om || jN.test(null !== (Qm = Om[1]) && void 0 !== Qm ? Qm : "")) return null;
-                       let nm = Xm.text.slice(Om[0].length);
-                       const gm = iN.exec(nm);
-                       if (null === gm && "" === Xm.joinStep) return null;
-                       nm = nm.slice(null !== (am = null === gm || void 0 === gm ? void 0 : gm[0].length) && void 0 !== am ? am : 0);
-                       const Ym = mw(nm);
-                       var cm;
-                       if (null === Ym) return /\bwelcome\b/i.test(null !== (cm = Om[1]) && void 0 !== cm ? cm : "") ? "drop" : null;
-                       const Km = "onPlayerJoin" === (0, NK.m)(xm.where) ? Xm.joinStep : "",
-                         ym = `change your welcome message ("${UN(xm.text)}") so it also ${Ym.verb} ${Ym.after}`;
-                       return `${Xm.head}${Km}${""===Km&&/^[A-Z]/.test(Xm.text)?`C${ym.slice(1)}`:ym}`
- ... (10 more removed lines; see GitHub link above)
+                       function NQ(UU, pU) {
+                         var aU, EU, cU, XU;
+                         const dU = FQ(UU),
+                           HU = null === dU ? null : BQ.exec(dU.text);
+                         if (null === dU || null === HU || uQ.test(dU.text.slice(HU[0].length))) return !1;
+                         const sU = aQ(null !== (aU = null !== (EU = null !== (cU = HU[1]) && void 0 !== cU ? cU : HU[2]) && void 0 !== EU ? EU : HU[3]) && void 0 !== aU ? aU : HU[4]),
+                           hU = (null !== (XU = pU.calls) && void 0 !== XU ? XU : []).flatMap((UU => {
+                             var pU;
+                             return "giveItem" === UU.name && aQ(null !== (pU = UU.strings[0]) && void 0 !== pU ? pU : "") === sU ? [(0, Qn.i)(UU.where)] : []
+                           })),
+                           DU = new Set([...dU.text.matchAll(YQ)].map((UU => {
+                             let [pU] = UU;
+                             return pU
+                           }))),
+                           vU = /\bjoins?\b|\bjoined\b|\bjoining\b|\bstart(?:s|ing)?\s+with\b|\bstarter\b|\bspawn\b|\brespawn/i.test(dU.text);
+                         return hU.length > 0 && (0 === DU.size ? !vU : [...DU].every((UU => hU.includes(UU))))
+ ... (2 more added lines; see GitHub link above)
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22591-L22598` → after: `L24302-L24312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24302-L24312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24302-L24312) · [Before (L22591-L22598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22591-L22598)

```diff
-                     function Yw(mm, xm, Qm) {
-                       var am, Xm, Om;
-                       const nm = aw(mm),
-                         gm = null === nm ? null : Ow.exec(nm.text);
-                       if (null === nm || null === gm) return null;
-                       const Ym = (null !== (am = null !== (Xm = null !== (Om = gm[1]) && void 0 !== Om ? Om : gm[2]) && void 0 !== Xm ? Xm : gm[3]) && void 0 !== am ? am : gm[4]).trim(),
-                         cm = fN(Ym);
-                       if (![...xm.events, ...cN(xm, Qm)].some((mm => {
+                       function GQ(UU, pU) {
+                         var aU, EU, cU;
+                         const XU = FQ(UU),
+                           dU = null === XU ? null : LQ.exec(XU.text);
+                         if (null === dU) return !1;
+                         const HU = (null !== (aU = pU.calls) && void 0 !== aU ? aU : []).filter((UU => UU.strings.some((UU => /leaderboard/i.test(UU)))));
+                         var sU;
+                         if (/kill/i.test(dU[1])) return HU.some((UU => {
+                           var pU;
+                           return /\bkills?\s*:/i.test(null !== (pU = UU.line) && void 0 !== pU ? pU : "")
+                         })) || (null !== (sU = pU.messages) && void 0 !== sU ? sU : []).some((UU => {
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22600-L22601` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24314) · [Before (L22600-L22601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22600-L22601)

```diff
-                             eventType: xm,
-                             values: Qm
+                             text: pU
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22603-L22619` → after: `L24316-L24319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24316-L24319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24316-L24319) · [Before (L22603-L22619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22603-L22619)

```diff
-                           return /shop|buy|bought|purchase/i.test(xm) && Qm.some((mm => fN(mm) === cm))
-                         }))) return null;
-                       const Km = nm.text.slice(gm[0].length),
-                         ym = nw.exec(Km);
-                       return null === ym ? "drop" : `${nm.head}Your shop already has "${Ym}": make it ${gw[ym[1].toLowerCase()]}${Km.slice(ym[0].length)}`
-                     }
-                     const vw = /^(?:[Gg]ive|[Hh]and)\s+(?:(?:new\s+|each\s+|every\s+|all\s+)?(?:players?|them|everyone|the\s+player)\s+)?(?:a|an|one|the|\d{1,3})\s+(?:free\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3}))(?:\s … [truncated]
-                       Kw = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well|after|when|if|once|every|each|at|only|instead)\b)/i,
-                       yw = /\b(?:on[A-Z]\w*|tick|playerCommand)\b/g;
- 
-                     function ew(mm, xm) {
-                       var Qm, am, Xm, Om;
-                       const nm = aw(mm),
-                         gm = null === nm ? null : vw.exec(nm.text);
-                       if (null === nm || null === gm || Kw.test(nm.text.slice(gm[0].length))) return !1;
-                       const Ym = fN(null !== (Qm = null !== (am = null !== (Xm = gm[1]) && void 0 !== Xm ? Xm : gm[2]) && void 0 !== am ? am : gm[3]) && void 0 !== Qm ? Qm : gm[4]),
- ... (1 more removed lines; see GitHub link above)
+                           return /\bkills?\b/i.test(pU) && /\byou\s+have\b|\byour\s+kills\b/i.test(pU)
+                         }));
+                         const hU = null === (EU = SQ.exec(XU.text.slice(dU[0].length))) || void 0 === EU || null === (cU = EU[1]) || void 0 === cU ? void 0 : cU.toLowerCase().replace(/s$/, "");
+                         return void 0 === hU || iQ.has(hU) ? HU.length > 0 : HU.some((UU => {
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22621-L22655` → after: `L24321-L24325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24321-L24325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24321-L24325) · [Before (L22621-L22655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22621-L22655)

```diff
-                           return "giveItem" === mm.name && fN(null !== (xm = mm.strings[0]) && void 0 !== xm ? xm : "") === Ym ? [(0, NK.m)(mm.where)] : []
-                         })),
-                         Km = new Set([...nm.text.matchAll(yw)].map((mm => {
-                           let [xm] = mm;
-                           return xm
-                         }))),
-                         ym = /\bjoins?\b|\bjoined\b|\bjoining\b|\bstart(?:s|ing)?\s+with\b|\bstarter\b|\bspawn\b|\brespawn/i.test(nm.text);
-                       return cm.length > 0 && (0 === Km.size ? !ym : [...Km].every((mm => cm.includes(mm))))
-                     }
-                     const Fw = /^(?:add|show|display|create|make|build|put)\s+(?:a|an|the)?\s*(?:(?:simple|live|visible|small|big|in-game|on-screen|clear)\s+)*(kill\s+count(?:er)?|kills?\s+counter|scoreboard|score\s+board|leaderboard)\b/i;
- 
-                     function bw(mm, xm) {
-                       var Qm, am, Xm;
-                       const Om = aw(mm),
-                         nm = null === Om ? null : Fw.exec(Om.text);
-                       if (null === nm) return !1;
- ... (19 more removed lines; see GitHub link above)
+                           return (null !== (pU = UU.line) && void 0 !== pU ? pU : "").toLowerCase().includes(hU)
+                         }))
+                       }
+                       const SQ = /^\s*(?:for|of|showing|that\s+shows|ranking|tracking|by)\s+(?:the\s+|their\s+|each\s+player's\s+)?(?:top\s+\w+\s+)?(?:(?:most|fastest|best|highest|lowest|total|quickest)\s+)?([a-z]+)/i,
+                         iQ = new Set(["player", "everyone", "them", "all", "each", "every", "competition", "more", "extra", "fun"]);
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22657-L22712` → after: `L24327-L24350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24327-L24350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24327-L24350) · [Before (L22657-L22712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22657-L22712)

```diff
-                     function uw(mm, xm, Qm) {
-                       if (null === xm || void 0 === xm || mm.length > lO.s) return {
-                         markdown: mm,
-                         upgrades: []
-                       };
-                       const am = mm.split("\n"),
-                         Xm = [],
-                         Om = function(mm, xm) {
-                           const Qm = cV(mm);
-                           if (null === Qm) return null;
-                           const am = mm.findIndex(((mm, xm) => xm > Qm.start && xm < Qm.end && eY.test(mm))),
-                             Xm = -1 === am ? -1 : mm.findIndex(((mm, xm) => xm > am && xm < Qm.end && /^\s*```\s*$/.test(mm))),
-                             Om = mm.findIndex(((mm, xm) => xm > Xm && xm < Qm.end && QV.test(mm)));
-                           if (-1 === Xm || -1 === Om) return null;
-                           const nm = QV.exec(mm[Om])[2];
-                           if (!/\bonPlayerJoin\b/.test(nm) || /\breplace\b/i.test(nm)) return null;
- ... (40 more removed lines; see GitHub link above)
+                       function jQ(UU, pU, aU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           upgrades: []
+                         };
+                         const EU = UU.split("\n"),
+                           cU = [],
+                           XU = nQ(EU, pU);
+                         null !== XU && cU.push(XU);
+                         const dU = XQ(pU, null),
+                           HU = cr(EU),
+                           sU = [],
+                           hU = new Map;
+                         let DU = -1,
+                           vU = !1,
+                           AU = !1;
+ ... (8 more added lines; see GitHub link above)
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22714-L22730` → after: `L24352-L24368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24352-L24368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24352-L24368) · [Before (L22714-L22730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22714-L22730)

```diff
-                         }(am, xm);
-                       null !== Om && Xm.push(Om);
-                       const nm = NN(xm, null),
-                         gm = cV(am),
-                         Ym = [],
-                         cm = new Map;
-                       let Km = -1,
-                         ym = !1,
-                         em = !1;
-                       for (let Pm = 0; Pm < am.length;) {
-                         var Fm, bm;
-                         const mm = am[Pm];
-                         var Vm;
-                         if (eY.test(mm) && (em = !em), !em && /^##\s/.test(mm) && (Km = Pm, ym = /track|measure/i.test(mm)), null !== gm && Pm === gm.start) cm.set(Km, (null !== (Vm = cm.get(Km)) && void 0 !== Vm ? Vm : 0) + 1);
-                         if (em || ym || !xV.test(mm)) {
-                           Pm++;
- ... (1 more removed lines; see GitHub link above)
+                           const cU = RQ(EU, CU);
+                           if (hU.set(DU, (null !== (nU = hU.get(DU)) && void 0 !== nU ? nU : 0) + 1), null !== HU && CU > HU.start && CU < HU.end && /^\s*\d+[.)]/.test(UU)) {
+                             CU = cU;
+                             continue
+                           }
+                           const XU = null === dU ? null : PQ(UU, dU),
+                             VU = null === XU ? zQ(UU, pU, aU) : null,
+                             bU = null !== XU || null !== VU ? null : NQ(UU, pU) ? "givenDropped" : GQ(UU, pU) ? "boardDropped" : null,
+                             rU = null !== (MU = null !== XU && void 0 !== XU ? XU : VU) && void 0 !== MU ? MU : null === bU ? null : "drop",
+                             TU = null !== XU ? "drop" === XU ? "welcomeDropped" : "welcomeIdea" : null !== VU ? "drop" === VU ? "shopDropped" : "shopItem" : null !== bU && void 0 !== bU ? bU : "givenDropped";
+                           null !== rU && sU.push({
+                             start: CU,
+                             end: cU,
+                             section: DU,
+                             to: rU,
+                             kind: TU
+ ... (1 more added lines; see GitHub link above)
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22732-L22735` → after: `L24370-L24389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24370-L24389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24370-L24389) · [Before (L22732-L22735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22732-L22735)

```diff
-                         const Xm = Qw(am, Pm);
-                         if (cm.set(Km, (null !== (Fm = cm.get(Km)) && void 0 !== Fm ? Fm : 0) + 1), null !== gm && Pm > gm.start && Pm < gm.end && /^\s*\d+[.)]/.test(mm)) {
-                           Pm = Xm;
-                           continue
+                         const VU = new Map;
+                         for (const CU of sU) {
+                           var bU;
+                           if ("drop" === CU.to) VU.set(CU.section, (null !== (bU = VU.get(CU.section)) && void 0 !== bU ? bU : 0) + 1)
+                         }
+                         for (const CU of [...sU].reverse()) {
+                           if ("drop" === CU.to && VU.get(CU.section) === hU.get(CU.section)) continue;
+                           const UU = EU.slice(CU.start, CU.end).join("\n");
+                           "drop" === CU.to ? EU.splice(CU.start, CU.end - CU.start) : EU[CU.start] = CU.to, cU.push({
+                             kind: CU.kind,
+                             from: UU,
+                             to: "drop" === CU.to ? null : CU.to
+                           })
+                         }
+                         return 0 === cU.length ? {
+                           markdown: UU,
+ ... (4 more added lines; see GitHub link above)
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22771-L22788` → after: `L24392-L24408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24392-L24408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24392-L24408) · [Before (L22771-L22788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22771-L22788)

```diff
-                     }
-                     const Pw = {
-                         sendMessage: 1,
-                         sendFlyingMiddleMessage: 1
-                       },
-                       tw = 100,
-                       Jw = 4,
-                       Aw = /\b(?:remove|removing|delete|deleting|cut|cutting|drop|dropping|shorten\w*|shorter|simplif\w*|simpler|trim\w*|take\s+out|get\s+rid\s+of|instead\s+of|to\s+just|only\s+says?)\b/i,
-                       Zw = /^(?:In the code [^:]*:\s*)?(?:remove|delete|cut|drop|take\s+out|get\s+rid\s+of)\b/i,
-                       kw = /^\s*((?:welcome|hi|hello|hey)\b(?:\b(?:Mr|Mrs|Ms|Dr|St)\.|[^.!?\n]|[.!?](?=[^\s.!?]))*[.!?]+)(?=\s|$)\s*/i,
-                       ow = /^(In the code that runs when [^:\n]*:\s*)/,
-                       Sw = [{
-                         pattern: /\b(shorten|shortening|simplify|simplifying|trim|trimming|clean\s+up|cleaning\s+up)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\b/i,
-                         verb: mm => /ing\b/i.test(mm) ? "adding" : "add"
-                       }, {
-                         pattern: /\b(make|making)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\s+(?:shorter|simpler)\b/i,
- ... (2 more removed lines; see GitHub link above)
+                       const eQ = {
+                           sendMessage: 1,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         QQ = 100,
+                         tQ = 4,
+                         JQ = /\b(?:remove|removing|delete|deleting|cut|cutting|drop|dropping|shorten\w*|shorter|simplif\w*|simpler|trim\w*|take\s+out|get\s+rid\s+of|instead\s+of|to\s+just|only\s+says?)\b/i,
+                         yQ = /^(?:In the code [^:]*:\s*)?(?:remove|delete|cut|drop|take\s+out|get\s+rid\s+of)\b/i,
+                         kQ = /^\s*((?:welcome|hi|hello|hey)\b(?:\b(?:Mr|Mrs|Ms|Dr|St)\.|[^.!?\n]|[.!?](?=[^\s.!?]))*[.!?]+)(?=\s|$)\s*/i,
+                         oQ = /^(In the code that runs when [^:\n]*:\s*)/,
+                         gQ = [{
+                           pattern: /\b(shorten|shortening|simplify|simplifying|trim|trimming|clean\s+up|cleaning\s+up)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\b/i,
+                           verb: UU => /ing\b/i.test(UU) ? "adding" : "add"
+                         }, {
+                           pattern: /\b(make|making)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\s+(?:shorter|simpler)\b/i,
+                           verb: UU => /ing\b/i.test(UU) ? "adding" : "add"
+ ... (1 more added lines; see GitHub link above)
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22790-L22792` → after: `L24410-L24412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24410-L24412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24410-L24412) · [Before (L22790-L22792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22790-L22792)

```diff
-                     function Tw(mm) {
-                       return mm.toLowerCase().replace(/\s+/g, " ").trim()
-                     }
+                       function mQ(UU) {
+                         return UU.toLowerCase().replace(/\s+/g, " ").trim()
+                       }
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22794-L22802` → after: `L24414-L24422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24414-L24422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24414-L24422) · [Before (L22794-L22802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22794-L22802)

```diff
-                     function rw(mm, xm) {
-                       for (const Qm of mm.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
-                         if (Qm[2].replace(/\\(.)/g, "$1") === xm) return {
-                           start: Qm.index,
-                           end: Qm.index + Qm[0].length,
-                           quote: Qm[1]
-                         };
-                       return null
-                     }
+                       function wQ(UU, pU) {
+                         for (const aU of UU.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
+                           if (aU[2].replace(/\\(.)/g, "$1") === pU) return {
+                             start: aU.index,
+                             end: aU.index + aU[0].length,
+                             quote: aU[1]
+                           };
+                         return null
+                       }
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22804-L22807` → after: `L24424-L24427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24424-L24427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24424-L24427) · [Before (L22804-L22807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22804-L22807)

```diff
-                     function dw(mm, xm) {
-                       const Qm = (0, lO.h)(xm);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Qm}(?![\\p{L}\\p{N}])`, "iu").test(mm)
-                     }
+                       function OQ(UU, pU) {
+                         const aU = (0, kd.j)(pU);
+                         return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aU}(?![\\p{L}\\p{N}])`, "iu").test(UU)
+                       }
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22809-L22810` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24429) · [Before (L22809-L22810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22809-L22810)

```diff
-                     function sw(mm, xm, Qm) {
-                       return function(mm, xm) {
+                       function Ut(UU, pU) {
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22819-L22820` → after: `L24438-L24439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24438-L24439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24438-L24439) · [Before (L22819-L22820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22819-L22820)

```diff
-                           for (const [nm] of(0, MO.e)(mm, /\/[a-z][\w-]*/gi, (0, MO.k)("\\w/"))) am.push(nm);
-                         const Xm = (null !== (Qm = xm.calls) && void 0 !== Qm ? Qm : []).flatMap((mm => /^createShopItem/.test(mm.name) && void 0 !== mm.strings[0] ? [mm.strings[0]] : [])),
+                           for (const [dU] of(0, od.e)(UU, /\/[a-z][\w-]*/gi, (0, od.l)("\\w/"))) EU.push(dU);
+                         const cU = (null !== (aU = pU.calls) && void 0 !== aU ? aU : []).flatMap((UU => /^createShopItem/.test(UU.name) && void 0 !== UU.strings[0] ? [UU.strings[0]] : [])),
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22830-L22831` → after: `L24449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24449) · [Before (L22830-L22831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22830-L22831)

```diff
-                       }(mm, Qm).filter((mm => !dw(xm, mm)))
-                     }
+                       }
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22833-L22835` → after: `L24451-L24453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24451-L24453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24451-L24453) · [Before (L22833-L22835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22833-L22835)

```diff
-                     function Gw(mm) {
-                       return mm.length > tw ? `${mm.slice(0,tw-1).trimEnd()}\u2026` : mm
-                     }
+                       function pt(UU, pU, aU) {
+                         return Ut(UU, aU).filter((UU => !OQ(pU, UU)))
+                       }
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22837-L22839` → after: `L24455-L24457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24455-L24457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24455-L24457) · [Before (L22837-L22839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22837-L22839)

```diff
-                     function fw(mm) {
-                       return /[.!?]$/.test(mm.trim()) ? mm.trim() : `${mm.trim()}.`
-                     }
+                       function Et(UU) {
+                         return UU.length > QQ ? `${UU.slice(0,QQ-1).trimEnd()}\u2026` : UU
+                       }
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22841-L22846` → after: `L24459-L24463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24459-L24463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24459-L24463) · [Before (L22841-L22846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22841-L22846)

```diff
-                     function hw(mm, xm) {
-                       for (const {
-                           pattern: am,
-                           verb: Xm
-                         }
-                         of Sw) {
+                       function ct(UU) {
+                         return /[.!?]$/.test(UU.trim()) ? UU.trim() : `${UU.trim()}.`
+                       }
+ 
+                       function Xt(UU, pU) {
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22848-L22854` → after: `L24465-L24467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24465-L24467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24465-L24467) · [Before (L22848-L22854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22848-L22854)

```diff
-                         if (null !== Om) {
-                           var Qm;
-                           const am = Xm(Om[1]),
-                             nm = Om[1][0] === Om[1][0].toUpperCase() ? `${am[0].toUpperCase()}${am.slice(1)}` : am,
-                             gm = `${null!==(Qm=Om[2])&&void 0!==Qm?Qm:""}${Om[3]}`;
-                           return `${mm.slice(0,Om.index)}${nm} "${xm}" to your ${gm}${mm.slice(Om.index+Om[0].length)}`
-                         }
+                         if (null === aU) return `${ct(UU)} ${ct(pU)}`;
+                         const EU = UU.slice(aU[0].length).trim();
+                         return "" === EU ? `${aU[1]} ${ct(pU)}` : `${aU[1]} ${ct(pU)} ${EU}`
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22859-L22878` → after: `L24470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24470) · [Before (L22859-L22878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22859-L22878)

```diff
-                     function Uw(mm, xm) {
-                       const Qm = cV(mm);
-                       if (null === Qm) return null;
-                       const am = mm.findIndex(((mm, xm) => xm > Qm.start && xm < Qm.end && eY.test(mm))),
-                         Xm = -1 === am ? -1 : mm.findIndex(((mm, xm) => xm > am && xm < Qm.end && /^\s*```\s*$/.test(mm))),
-                         Om = mm.findIndex(((mm, xm) => xm > Xm && xm < Qm.end && QV.test(mm)));
-                       if (-1 === Xm || -1 === Om) return null;
-                       const nm = QV.exec(mm[Om])[2];
-                       if (!/\breplace\b/i.test(nm)) return null;
-                       const gm = mm.slice(am + 1, Xm).filter((mm => "" !== mm.trim() && !/^\s*\/\//.test(mm))),
-                         Ym = 1 === gm.length ? /^\s*api\.(\w+)\s*\(/.exec(gm[0]) : null,
-                         cm = null !== Ym && Object.hasOwn(Pw, Ym[1]) ? Pw[Ym[1]] : void 0;
-                       if (null === Ym || void 0 === cm) return null;
-                       const Km = (0, bJ.u)(gm[0], Ym[0].length),
-                         ym = null === Km ? null : (0, bJ.n)(gm[0], Ym[0].length),
-                         em = null === ym ? "" : gm[0].slice(ym + 1),
- ... (4 more removed lines; see GitHub link above)
+                       function dt(UU, pU, aU) {
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22880` → after: `L24472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24472) · [Before (L22880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22880)

```diff
-                         const gm = (null !== (am = xm.messages) && void 0 !== am ? am : []).filter((mm => void 0 !== mm.line && null !== rw(mm.line, mm.text) && !mm.text.includes("\u2026"))),
+                         const HU = (null !== (EU = pU.messages) && void 0 !== EU ? EU : []).filter((UU => void 0 !== UU.line && null !== wQ(UU.line, UU.text) && !UU.text.includes("\u2026"))),
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22885` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24477) · [Before (L22885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22885)

```diff
-                           return null !== (cm = gm.find((xm => xm.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === mm))) && void 0 !== cm ? cm : null
+                           return null !== (hU = HU.find((pU => pU.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === UU))) && void 0 !== hU ? hU : null
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22889` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24481) · [Before (L22889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22889)

```diff
-                         const ym = gm.filter((mm => (0, NK.m)(mm.where) === Km && new RegExp(`\\bapi\\.${Qm}\\s*\\(`).test(mm.line))),
+                         const vU = HU.filter((UU => (0, Qn.i)(UU.where) === DU && new RegExp(`\\bapi\\.${aU}\\s*\\(`).test(UU.line))),
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22937-L22950` → after: `L24485-L24501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24485-L24501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24485-L24501) · [Before (L22937-L22950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22937-L22950)

```diff
-                     }
-                     const Nw = /^(\s*(?:[-*+]|\d+[.)])\s+(?:\*\*[^*\n]{1,40}\*\*:?\s*)?)([Cc])hange\s+(?:the|your)\s+[^"\n]{0,60}?\bmessage\b[^"\n]{0,20}?\s+to\s+(?:say\s+)?"([^"\n]+)"\s+instead\s+of\s+"([^"\n]+)"(.*)$/;
- 
-                     function ww(mm, xm) {
-                       var Qm;
-                       const am = Nw.exec(mm);
-                       if (null === am) return null;
-                       const [, Xm, Om, nm, gm, Ym] = am, cm = (null !== (Qm = xm.messages) && void 0 !== Qm ? Qm : []).find((mm => Tw(mm.text) === Tw(gm)));
-                       if (void 0 === cm) return null;
-                       const Km = sw(cm.text, nm, xm);
-                       if (0 === Km.length || (0, bJ.d)(nm, cm.text)) return null;
-                       return {
-                         to: `${Xm}${Om}hange your "${gm}" message in ${(0,NK.m)(cm.where)} so it also says "${nm}"${Ym}`,
-                         feature: Km[0]
+ 
+                       function Ht(UU, pU) {
+                         for (const {
+                             pattern: EU,
+                             verb: cU
+                           }
+                           of gQ) {
+                           const XU = EU.exec(UU);
+                           if (null !== XU) {
+                             var aU;
+                             const EU = cU(XU[1]),
+                               dU = XU[1][0] === XU[1][0].toUpperCase() ? `${EU[0].toUpperCase()}${EU.slice(1)}` : EU,
+                               HU = `${null!==(aU=XU[2])&&void 0!==aU?aU:""}${XU[3]}`;
+                             return `${UU.slice(0,XU.index)}${dU} "${pU}" to your ${HU}${UU.slice(XU.index+XU[0].length)}`
+                           }
+                         }
+ ... (1 more added lines; see GitHub link above)
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22971-L22974` → after: `L24504-L24564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24504-L24564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24504-L24564) · [Before (L22971-L22974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22971-L22974)

```diff
-                     function Ww(mm, xm, Qm) {
-                       const am = "word" === xm ? Iw[mm - 1] : "number" === xm ? Ew[mm - 1] : String(mm);
-                       return /^[A-Z]/.test(Qm) ? am[0].toUpperCase() + am.slice(1) : am
-                     }
+                       function st(UU, pU) {
+                         const aU = cr(UU);
+                         if (null === aU) return null;
+                         const EU = UU.findIndex(((UU, pU) => pU > aU.start && pU < aU.end && ED.test(UU))),
+                           cU = -1 === EU ? -1 : UU.findIndex(((UU, pU) => pU > EU && pU < aU.end && /^\s*```\s*$/.test(UU))),
+                           XU = UU.findIndex(((UU, pU) => pU > cU && pU < aU.end && gC.test(UU)));
+                         if (-1 === cU || -1 === XU) return null;
+                         const dU = gC.exec(UU[XU])[2];
+                         if (!/\breplace\b/i.test(dU)) return null;
+                         const HU = UU.slice(EU + 1, cU).filter((UU => "" !== UU.trim() && !/^\s*\/\//.test(UU))),
+                           sU = 1 === HU.length ? /^\s*api\.(\w+)\s*\(/.exec(HU[0]) : null,
+                           hU = null !== sU && Object.hasOwn(eQ, sU[1]) ? eQ[sU[1]] : void 0;
+                         if (null === sU || void 0 === hU) return null;
+                         const DU = (0, CR.z)(HU[0], sU[0].length),
+                           vU = null === DU ? null : (0, CR.t)(HU[0], sU[0].length),
+                           AU = null === vU ? "" : HU[0].slice(vU + 1),
+ ... (45 more added lines; see GitHub link above)
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22976-L22980` → after: `L24566-L24578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24566-L24578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24566-L24578) · [Before (L22976-L22980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22976-L22980)

```diff
-                     function jw(mm) {
-                       const xm = new Set;
-                       for (const Qm of mm.matchAll(/\b(on[A-Z]\w*|tick)\b/g)) xm.add(Qm[1]);
-                       return xm
-                     }
+                       function Dt(UU, pU) {
+                         var aU;
+                         const EU = ht.exec(UU);
+                         if (null === EU) return null;
+                         const [, cU, XU, dU, HU, sU] = EU, hU = (null !== (aU = pU.messages) && void 0 !== aU ? aU : []).find((UU => mQ(UU.text) === mQ(HU)));
+                         if (void 0 === hU) return null;
+                         const DU = pt(hU.text, dU, pU);
+                         if (0 === DU.length || (0, CR.e)(dU, hU.text)) return null;
+                         return {
+                           to: `${cU}${XU}hange your "${HU}" message in ${(0,Qn.i)(hU.where)} so it also says "${dU}"${sU}`,
+                           feature: DU[0]
+                         }
+                       }
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L22982-L23004` → after: `L24580-L24595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24580-L24595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24580-L24595) · [Before (L22982-L23004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L22982-L23004)

```diff
-                     function qw(mm, xm) {
-                       var Qm;
-                       const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.messageOrders) && void 0 !== Qm ? Qm : [];
-                       if (0 === am.length) return {
-                         markdown: mm,
-                         fixed: 0
-                       };
-                       let Xm = 0;
-                       const Om = YV(mm, (mm => {
-                         let xm = mm;
-                         const Qm = function(mm) {
-                           const xm = [];
-                           for (const Qm of mm.matchAll(Bw)) {
-                             const mm = Qm[1].toLowerCase(),
-                               am = Iw.includes(mm),
-                               Xm = (am ? Iw.indexOf(mm) : Ew.indexOf(mm)) + 1;
- ... (7 more removed lines; see GitHub link above)
+                       function vt(UU, pU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           pA: []
+                         };
+                         const aU = UU.split("\n"),
+                           EU = [],
+                           cU = st(aU, pU);
+                         null !== cU && EU.push(cU);
+                         const XU = cr(aU),
+                           dU = null === XU ? -1 : aU.findIndex(((UU, pU) => pU > XU.start && pU < XU.end && gC.test(UU)));
+                         let HU = !1;
+                         for (let sU = 0; sU < aU.length; sU++) {
+                           if (ED.test(aU[sU])) {
+                             HU = !HU;
+                             continue
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23006-L23014` → after: `L24597-L24701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24597-L24701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24597-L24701) · [Before (L23006-L23014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23006-L23014)

```diff
-                           for (const Qm of mm.matchAll(pw)) {
-                             const mm = Number(Qm[1]);
-                             mm >= 1 && mm <= Iw.length && xm.push({
-                               index: Qm.index + Qm[0].length - Qm[1].length,
-                               length: Qm[1].length,
-                               n: mm,
-                               form: "digit",
-                               end: Qm.index + Qm[0].length
-                             })
+                           const UU = null !== XU && sU > XU.start && sU < XU.end && (/^\s*\d+[.)]/.test(aU[sU]) || /^\s*[-*+]\s/.test(aU[sU]) && (-1 === dU || sU < dU));
+                           if (HU || UU) continue;
+                           const cU = Dt(aU[sU], pU);
+                           null !== cU && (EU.push({
+                             kind: "idea",
+                             feature: cU.feature,
+                             from: aU[sU],
+                             to: cU.to
+                           }), aU[sU] = cU.to)
+                         }
+                         return 0 === EU.length ? {
+                           markdown: UU,
+                           pA: []
+                         } : {
+                           markdown: aU.join("\n"),
+                           pA: EU
+ ... (89 more added lines; see GitHub link above)
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23017-L23037` → after: `L24704-L24707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24704-L24707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24704-L24707) · [Before (L23017-L23037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23017-L23037)

```diff
-                         }(mm).sort(((mm, xm) => xm.index - mm.index));
-                         for (const Om of Qm) {
-                           const nm = mm.slice(Om.end),
-                             gm = nm.search(/["\u201c]/),
-                             Ym = Qm.some((mm => mm.index >= Om.end && mm.index < Om.end + gm));
-                           if (-1 === gm || gm > Mw || Ym) continue;
-                           const cm = nm.slice(gm).replace(/^\u201c/, '"'),
-                             Km = jw(mm),
-                             ym = [];
-                           for (const mm of am) Km.size > 0 && !Km.has(mm.callback) || mm.sends.forEach(((xm, Qm) => {
-                             iw(cm, xm.text) && ym.push({
-                               callback: mm.callback,
-                               sends: mm.sends,
-                               at: Qm
-                             })
-                           }));
- ... (5 more removed lines; see GitHub link above)
+                         }), !0);
+                         return {
+                           markdown: XU,
+                           fixed: cU
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23045-L23049` → after: `L24710-L24713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24710-L24713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24710-L24713) · [Before (L23045-L23049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23045-L23049)

```diff
-                     }
-                     const zw = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
-                       Lw = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
-                       Cw = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
-                       Rw = 3;
+                       const qt = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
+                         lt = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
+                         Rt = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
+                         Ft = 3;
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23051-L23053` → after: `L24715-L24717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24715-L24717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24715-L24717) · [Before (L23051-L23053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23051-L23053)

```diff
-                     function Hw(mm) {
-                       return `(?:\\b${mm}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${mm}s?\\b)`
-                     }
+                       function Pt(UU) {
+                         return `(?:\\b${UU}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${UU}s?\\b)`
+                       }
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23055-L23059` → after: `L24719-L24723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24719-L24723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24719-L24723) · [Before (L23055-L23059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23055-L23059)

```diff
-                     function mI(mm) {
-                       const xm = [];
-                       for (const Qm of mm.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) xm.push([Qm.index, Qm.index + Qm[0].length]);
-                       return xm
-                     }
+                       function It(UU) {
+                         const pU = [];
+                         for (const aU of UU.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) pU.push([aU.index, aU.index + aU[0].length]);
+                         return pU
+                       }
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23061-L23065` → after: `L24725-L24731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24725-L24731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24725-L24731) · [Before (L23061-L23065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23061-L23065)

```diff
-                     function xI(mm, xm) {
-                       let Qm = 0;
-                       for (const am of mm.matchAll(/[.!?](?=\s+[A-Z*"\u201c(\d])/g)) {
-                         if (!(am.index < xm)) return [Qm, am.index + 1];
-                         Qm = am.index + 1
+                       function Zt(UU, pU) {
+                         let aU = 0;
+                         for (const EU of UU.matchAll(/[.!?](?=\s+[A-Z*"\u201c(\d])/g)) {
+                           if (!(EU.index < pU)) return [aU, EU.index + 1];
+                           aU = EU.index + 1
+                         }
+                         return [aU, UU.length]
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23070-L23082` → after: `L24734-L24752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24734-L24752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24734-L24752) · [Before (L23070-L23082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23070-L23082)

```diff
-                     function QI(mm, xm, Qm, am) {
-                       for (let Xm = 0; Xm < mm.length; Xm++) {
-                         if (!xm[Xm]) continue;
-                         const Om = mI(mm[Xm]);
-                         for (const xm of (0, MO.e)(mm[Xm], Qm, am)) {
-                           const mm = xm.index + xm[0].length;
-                           if (!Om.some((Qm => {
-                               let [am, Xm] = Qm;
-                               return xm.index < Xm && mm > am
-                             }))) return {
-                             line: Xm,
-                             index: xm.index,
-                             length: xm[0].length
+                       function xt(UU) {
+                         let pU = !1;
+                         return UU.map(((aU, EU) => ED.test(aU) ? (pU = pr(UU, EU, pU), !1) : !pU && null === pD(aU)))
+                       }
+ 
+                       function zt(UU, pU, aU, EU) {
+                         for (let cU = 0; cU < UU.length; cU++) {
+                           if (!pU[cU]) continue;
+                           const XU = It(UU[cU]);
+                           for (const pU of (0, od.e)(UU[cU], aU, EU)) {
+                             const UU = pU.index + pU[0].length;
+                             if (!XU.some((aU => {
+                                 let [EU, cU] = aU;
+                                 return pU.index < cU && UU > EU
+                               }))) return {
+                               line: cU,
+ ... (3 more added lines; see GitHub link above)
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23089-L23091` → after: `L24758-L24760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24758-L24760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24758-L24760) · [Before (L23089-L23091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23089-L23091)

```diff
-                     function aI(mm) {
-                       return "final" === mm ? "final\\s+wave" : (0, lO.h)(mm)
-                     }
+                       function Bt(UU) {
+                         return "final" === UU ? "final\\s+wave" : (0, kd.j)(UU)
+                       }
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23093-L23101` → after: `L24762-L24770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24762-L24770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24762-L24770) · [Before (L23093-L23101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23093-L23101)

```diff
-                     function XI(mm, xm, Qm) {
-                       const am = aI(xm),
-                         Xm = Hw(Qm),
-                         Om = "[^\\w'\u2019-]+",
-                         nm = `[\\w'\u2019-]+${Om}`,
-                         gm = `(?:['\u2019]s)?${Om}(?:${nm}){0,${Rw}}?`,
-                         Ym = new RegExp(`(?:^|[^\\w-])${am}(?![\\w-])${gm}${Xm}|${Xm}${gm}(?:${nm})?${am}(?![\\w-])`, "i");
-                       return (0, lO.p)(mm).some((mm => Ym.test(mm)))
-                     }
+                       function ut(UU, pU, aU) {
+                         const EU = Bt(pU),
+                           cU = Pt(aU),
+                           XU = "[^\\w'\u2019-]+",
+                           dU = `[\\w'\u2019-]+${XU}`,
+                           HU = `(?:['\u2019]s)?${XU}(?:${dU}){0,${Ft}}?`,
+                           sU = new RegExp(`(?:^|[^\\w-])${EU}(?![\\w-])${HU}${cU}|${cU}${HU}(?:${dU})?${EU}(?![\\w-])`, "i");
+                         return (0, kd.r)(UU).some((UU => sU.test(UU)))
+                       }
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23103-L23106` → after: `L24772-L24775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24772-L24775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24772-L24775) · [Before (L23103-L23106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23103-L23106)

```diff
-                     function OI(mm, xm) {
-                       const Qm = new RegExp(`\\b(${xm})\\s+\\d+`, "i").exec(mm);
-                       return null === Qm ? xm : Qm[1]
-                     }
+                       function Yt(UU, pU) {
+                         const aU = new RegExp(`\\b(${pU})\\s+\\d+`, "i").exec(UU);
+                         return null === aU ? pU : aU[1]
+                       }
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23108-L23111` → after: `L24777-L24780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24777-L24780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24777-L24780) · [Before (L23108-L23111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23108-L23111)

```diff
-                     function nI(mm) {
-                       var xm;
-                       return (null !== (xm = null === mm || void 0 === mm ? void 0 : mm.ordinals) && void 0 !== xm ? xm : []).filter((mm => /^[a-z]{3,20}$/.test(mm.thing)))
-                     }
+                       function Nt(UU) {
+                         var pU;
+                         return (null !== (pU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== pU ? pU : []).filter((UU => /^[a-z]{3,20}$/.test(UU.thing)))
+                       }
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23113-L23146` → after: `L24782-L24817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24782-L24817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24782-L24817) · [Before (L23113-L23146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23113-L23146)

```diff
-                     function gI(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
-                       const am = nI(xm);
-                       if (0 === am.length) return {
-                         markdown: mm,
-                         anchors: []
-                       };
-                       const Xm = mm.split("\n"),
-                         Om = function(mm) {
-                           let xm = !1;
-                           return mm.map(((Qm, am) => eY.test(Qm) ? (xm = gV(mm, am, xm), !1) : !xm && null === KY(Qm)))
-                         }(Xm),
-                         nm = [],
-                         gm = new Set;
-                       for (const Ym of am) {
-                         const xm = `${Ym.unit}\n${Ym.n}`;
- ... (18 more removed lines; see GitHub link above)
+                       function Lt(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
+                         const EU = Nt(pU);
+                         if (0 === EU.length) return {
+                           markdown: UU,
+                           anchors: []
+                         };
+                         const cU = UU.split("\n"),
+                           XU = xt(cU),
+                           dU = [],
+                           HU = new Set;
+                         for (const sU of EU) {
+                           const pU = `${sU.unit}\n${sU.n}`;
+                           if (HU.has(pU) || ut(UU, sU.thing, sU.unit)) continue;
+                           const EU = Bt(sU.thing),
+                             hU = new RegExp(`(?:^|[^\\w-])${lt}\\s+(?:the|your)\\s+${qt}$`, "i"),
+ ... (20 more added lines; see GitHub link above)
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23148-L23150` → after: `L24819-L24828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24819-L24828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24819-L24828) · [Before (L23148-L23150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23148-L23150)

```diff
-                       return {
-                         markdown: 0 === nm.length ? mm : Xm.join("\n"),
-                         anchors: nm
+                       const Gt = /^\s*([-*+]\s+)?[*_]*(target|aim for)\b/i;
+ 
+                       function St(UU) {
+                         const pU = UU.split("\n"),
+                           aU = pU.findIndex((UU => {
+                             const pU = pD(UU);
+                             return null !== pU && mh(pU.text)
+                           })),
+                           EU = -1 === aU ? -1 : pU.findIndex(((UU, pU) => pU > aU && Gt.test(UU)));
+                         return -1 === EU ? pU.length : EU + 1
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23152-L23191` → after: `L24830-L24860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24830-L24860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24830-L24860) · [Before (L23152-L23191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23152-L23191)

```diff
-                     }
-                     const YI = /^\s*([-*+]\s+)?[*_]*(target|aim for)\b/i;
- 
-                     function vI(mm, xm) {
-                       if (0 === nI(xm).length) return mm;
-                       const Qm = [mm.summary, ...mm.sections.map((mm => mm.markdown))],
-                         am = Qm.map((mm => mm.split("\n").length)),
-                         Xm = new Set;
-                       let Om = 0;
-                       Qm.forEach(((xm, nm) => {
-                         const gm = 0 === nm ? null : mm.sections[nm - 1].key,
-                           Ym = "trackNext" === gm ? am[nm] : "fixFirst" === gm ? function(mm) {
-                             const xm = mm.split("\n"),
-                               Qm = xm.findIndex((mm => {
-                                 const xm = KY(mm);
-                                 return null !== xm && gY(xm.text)
- ... (24 more removed lines; see GitHub link above)
+ 
+                       function it(UU, pU) {
+                         if (0 === Nt(pU).length) return UU;
+                         const aU = [UU.summary, ...UU.sections.map((UU => UU.markdown))],
+                           EU = aU.map((UU => UU.split("\n").length)),
+                           cU = new Set;
+                         let XU = 0;
+                         aU.forEach(((pU, dU) => {
+                           const HU = 0 === dU ? null : UU.sections[dU - 1].key,
+                             sU = "trackNext" === HU ? EU[dU] : "fixFirst" === HU ? St(aU[dU]) : 0;
+                           for (let UU = 0; UU < sU; UU++) cU.add(XU + UU);
+                           XU += EU[dU]
+                         }));
+                         const {
+                           markdown: dU,
+                           anchors: HU
+ ... (15 more added lines; see GitHub link above)
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23195-L23206` → after: `L24863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24863) · [Before (L23195-L23206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23195-L23206)

```diff
-                     function cI(mm, xm) {
-                       var Qm;
-                       const am = new Map,
-                         Xm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.ordinals) && void 0 !== Qm ? Qm : [],
-                         Om = new Set(Xm.map((mm => {
-                           let {
-                             unit: xm,
-                             n: Qm
-                           } = mm;
-                           return `${xm}\n${Qm}`
-                         })));
-                       for (const gm of Om) {
+                       function jt(UU, pU) {
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23208-L23230` → after: `L24865-L24902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24865-L24902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24865-L24902) · [Before (L23208-L23230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23208-L23230)

```diff
-                         const [mm, Qm] = gm.split("\n"), Om = Xm.filter((xm => xm.unit === mm && String(xm.n) === Qm)), Ym = Om.some((mm => {
-                           let {
-                             thing: xm
-                           } = mm;
-                           return "final" === xm
-                         })), cm = Om.map((mm => {
-                           let {
-                             thing: xm
-                           } = mm;
-                           return xm
-                         })).filter((mm => "final" !== mm)), Km = cm.includes("boss") ? "boss" : null !== (nm = cm[0]) && void 0 !== nm ? nm : null;
-                         if ("wave" === mm && "boss" === Km) am.set(gm, Ym ? {
-                           paren: xm("your last wave, with the boss"),
-                           inline: xm("your last wave with the boss")
-                         } : {
-                           paren: xm("your boss wave"),
- ... (7 more removed lines; see GitHub link above)
+                         const EU = new Map,
+                           cU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== aU ? aU : [],
+                           XU = new Set(cU.map((UU => {
+                             let {
+                               unit: pU,
+                               n: aU
+                             } = UU;
+                             return `${pU}\n${aU}`
+                           })));
+                         for (const HU of XU) {
+                           var dU;
+                           const [UU, aU] = HU.split("\n"), XU = cU.filter((pU => pU.unit === UU && String(pU.n) === aU)), sU = XU.some((UU => {
+                             let {
+                               thing: pU
+                             } = UU;
+                             return "final" === pU
+ ... (22 more added lines; see GitHub link above)
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23232-L23235` → after: `L24904-L24905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24904-L24905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24904-L24905) · [Before (L23232-L23235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23232-L23235)

```diff
-                         } else Ym && am.set(gm, {
-                           paren: `${xm("your last")} ${mm}`,
-                           inline: `${xm("your last")} ${mm}`
-                         })
+                         }
+                         return EU
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23240-L23343` → after: `L24908-L25005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24908-L25005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L24908-L25005) · [Before (L23240-L23343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23240-L23343)

```diff
-                     function KI(mm, xm) {
-                       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
-                       return 0 === xm.size ? [...mm] : mm.map((mm => "string" !== typeof mm ? mm : mm.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((mm, am, Xm, Om) => {
-                         const nm = `${am.toLowerCase()}\n${Xm}`,
-                           gm = xm.get(nm);
-                         return void 0 === gm || Qm.has(nm) || null !== Om && void 0 !== Om && Om.includes("\u2192") ? mm : (Qm.add(nm), void 0 === Om ? `${am} ${Xm} (${gm.paren})` : `${am} ${Xm}, ${gm.inline}${Om}`)
-                       }))))
-                     }
-                     const yI = [{
-                         topic: "startMoney",
-                         phrase: /\b(?:start(?:ing)?\s+(?:coins|gold|money|cash)|(?:coins|gold|money|cash)\s+(?:at|from)\s+the\s+start)\b/i,
-                         constant: /(?:^|\.)start(?:ing)?_?(?:coins|gold|money|cash|currency)$/i
-                       }, {
-                         topic: "break",
-                         phrase: /\b(?:(?:the|each|longer|shorter|wave|shop)\s+breaks?|breaks?\s+time)(?:\s+time)?(?:\s+between\s+waves)?\b(?!\s+(?:the|a|an|blocks?|it|them)\b)/i,
-                         constant: /(?:^|[._])BREAK(?:_[A-Z\d]+)*_(?:TIME|SECS?|SECONDS|MS|MILLIS|DURATION|LENGTH)$/,
- ... (88 more removed lines; see GitHub link above)
+                       function et(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
+                         return 0 === pU.size ? [...UU] : UU.map((UU => "string" !== typeof UU ? UU : UU.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((UU, EU, cU, XU) => {
+                           const dU = `${EU.toLowerCase()}\n${cU}`,
+                             HU = pU.get(dU);
+                           return void 0 === HU || aU.has(dU) || null !== XU && void 0 !== XU && XU.includes("\u2192") ? UU : (aU.add(dU), void 0 === XU ? `${EU} ${cU} (${HU.paren})` : `${EU} ${cU}, ${HU.inline}${XU}`)
+                         }))))
+                       }
+                       const Qt = [{
+                           topic: "startMoney",
+                           phrase: /\b(?:start(?:ing)?\s+(?:coins|gold|money|cash)|(?:coins|gold|money|cash)\s+(?:at|from)\s+the\s+start)\b/i,
+                           constant: /(?:^|\.)start(?:ing)?_?(?:coins|gold|money|cash|currency)$/i
+                         }, {
+                           topic: "break",
+                           phrase: /\b(?:(?:the|each|longer|shorter|wave|shop)\s+breaks?|breaks?\s+time)(?:\s+time)?(?:\s+between\s+waves)?\b(?!\s+(?:the|a|an|blocks?|it|them)\b)/i,
+                           constant: /(?:^|[._])BREAK(?:_[A-Z\d]+)*_(?:TIME|SECS?|SECONDS|MS|MILLIS|DURATION|LENGTH)$/,
+ ... (82 more added lines; see GitHub link above)
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23345-L23347` → after: `L25007-L25011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25007-L25011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25007-L25011) · [Before (L23345-L23347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23345-L23347)

```diff
-                     function DI(mm, xm) {
-                       return new RegExp(`(?:^|\\W)${(0,lO.h)(xm)}(?![\\w])`).test(mm)
-                     }
+                       function yt(UU, pU) {
+                         const aU = (0, kd.j)(pU);
+                         return new RegExp(`\\b(?:from|is|currently|now)\\s+${aU}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${aU}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(UU.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       }
+                       const kt = /\b(?:add|adding|introduce|introducing|create|creating|new|extra|another|second|mid-[\w-]+)\s+(?:(?:an?|the)\s+)?(?:[\w-]+\s+){0,2}$/i;
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23349-L23352` → after: `L25013-L25015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25013-L25015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25013-L25015) · [Before (L23349-L23352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23349-L23352)

```diff
-                     function uI(mm) {
-                       const xm = mm.split(".").pop();
-                       return [mm.toLowerCase(), ...xm !== mm && /_|[a-z][A-Z]/.test(xm) ? [xm.toLowerCase()] : []]
-                     }
+                       function ot(UU, pU) {
+                         return new RegExp(`(?:^|\\W)${(0,kd.j)(pU)}(?![\\w])`).test(UU)
+                       }
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23354-L23371` → after: `L25017-L25030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25017-L25030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25017-L25030) · [Before (L23354-L23371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23354-L23371)

```diff
-                     function PI(mm) {
-                       const xm = mm.constants.flatMap((mm => {
-                           let {
-                             name: xm
-                           } = mm;
-                           return uI(xm)
-                         })),
-                         Qm = Gc(mm);
-                       return yI.flatMap((am => {
-                         let {
-                           topic: Xm,
-                           phrase: Om,
-                           keep: nm,
-                           constant: gm,
-                           notConstant: Ym
-                         } = am;
- ... (2 more removed lines; see GitHub link above)
+                       function gt(UU) {
+                         const pU = UU.split(".").pop();
+                         return [UU.toLowerCase(), ...pU !== UU && /_|[a-z][A-Z]/.test(pU) ? [pU.toLowerCase()] : []]
+                       }
+ 
+                       function mt(UU) {
+                         const pU = UU.constants.flatMap((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return gt(pU)
+                           })),
+                           aU = zA(UU);
+                         return Qt.flatMap((EU => {
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23373` → after: `L25032-L25036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25032-L25036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25032-L25036) · [Before (L23373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23373)

```diff
-                             name: am
+                             topic: cU,
+                             phrase: XU,
+                             keep: dU,
+                             constant: HU,
+                             notConstant: sU
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23375-L23399` → after: `L25038-L25067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25038-L25067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25038-L25067) · [Before (L23375-L23399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23375-L23399)

```diff
-                           const Xm = VN(am);
-                           return gm.test(Xm) && !(null !== (xm = null === Ym || void 0 === Ym ? void 0 : Ym.test(Xm)) && void 0 !== xm && xm) && !Qm.has(am)
-                         }));
-                         if (1 !== cm.length || !eI.test(cm[0].value.trim())) return [];
-                         const {
-                           name: Km,
-                           value: ym
-                         } = cm[0], em = Km.split(".").pop(), Fm = /(?:ms|millis?)$/i.test(em) || /\*\s*1000$/.test(ym) ? tN(/ms$/i.test(em) ? em : `${em}_MS`, ym.trim()) : null, bm = null === Fm ? null : /^[\d.]+/.exec(Fm)[0];
-                         return [{
-                           kind: "tuning",
-                           topic: Xm,
-                           phrase: Om,
-                           keep: nm,
-                           known: uI(Km),
-                           rewrite: (mm, Qm, am) => {
-                             const Xm = am.toLowerCase();
- ... (9 more removed lines; see GitHub link above)
+                           const hU = UU.constants.filter((UU => {
+                             var pU;
+                             let {
+                               name: EU
+                             } = UU;
+                             const cU = Ne(EU);
+                             return HU.test(cU) && !(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.test(cU)) && void 0 !== pU && pU) && !aU.has(EU)
+                           }));
+                           if (1 !== hU.length || !tt.test(hU[0].value.trim())) return [];
+                           const {
+                             name: DU,
+                             value: vU
+                           } = hU[0], AU = DU.split(".").pop(), nU = /(?:ms|millis?)$/i.test(AU) || /\*\s*1000$/.test(vU) ? ie(/ms$/i.test(AU) ? AU : `${AU}_MS`, vU.trim()) : null, MU = null === nU ? null : /^[\d.]+/.exec(nU)[0];
+                           return [{
+                             kind: "tuning",
+                             topic: cU,
+ ... (14 more added lines; see GitHub link above)
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23401-L23402` → after: `L25069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25069) · [Before (L23401-L23402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23401-L23402)

```diff
-                     function AI(mm, xm) {
-                       const Qm = function(mm, xm) {
+                       function UJ(UU, pU) {
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23404` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25071) · [Before (L23404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23404)

```diff
-                         const am = null !== (Qm = mm.calls) && void 0 !== Qm ? Qm : null;
+                         const EU = null !== (aU = UU.calls) && void 0 !== aU ? aU : null;
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23446-L23492` → after: `L25113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25113) · [Before (L23446-L23492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23446-L23492)

```diff
-                       }(mm, xm);
-                       if (null === Qm) return [];
-                       const am = mm => mm.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
-                       return tI.split("|").flatMap((mm => {
-                         const xm = Qm.filter((xm => {
-                             let {
-                               name: Qm
-                             } = xm;
-                             return am(Qm).split(/\s+/).pop() === mm
-                           })),
-                           Xm = [...new Set(xm.map((mm => {
-                             let {
-                               name: xm
-                             } = mm;
-                             return am(xm)
-                           })))];
- ... (31 more removed lines; see GitHub link above)
+                       }
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23494-L23497` → after: `L25115-L25119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25115-L25119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25115-L25119) · [Before (L23494-L23497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23494-L23497)

```diff
-                     function oI(mm, xm) {
-                       const Qm = cN(mm, xm),
-                         am = [],
-                         Xm = mm => {
+                       function pJ(UU, pU) {
+                         const aU = UJ(UU, pU);
+                         if (null === aU) return [];
+                         const EU = UU => UU.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
+                         return wt.split("|").flatMap((UU => {
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23500` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25139) · [Before (L23500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23500)

```diff
-                               eventType: Qm
+                               onBuying: pU
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23502` → after: `L25141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25141) · [Before (L23502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23502)

```diff
-                             return mm.test(Qm)
+                             return pU
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23504-L23537` → after: `L25143-L25181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25143-L25181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25143-L25181) · [Before (L23504-L23537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23504-L23537)

```diff
-                           return 1 === xm.length && 0 === xm[0].values.length ? xm[0].eventType : null
-                         },
-                         Om = mm => {
-                           const xm = mm.toLowerCase();
-                           return [`\`${xm}\``, `${xm}:`, `"${xm}"`, `${xm} event`]
-                         },
-                         nm = Xm(ZI);
-                       null !== nm && am.push({
-                         kind: "step",
-                         topic: "finish",
-                         phrase: /\b(?:(?:finish(?:es|ed|ing)?|complet(?:e|es|ed|ing)|beat(?:s|ing)?)\s+(?:the|your)\s+(?:parkour|course|obby|map|level|run)|(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|cross(?:es|ed|ing)?|mak(?:e|es|ing)\s+it\s+to)\s+the\s+(?:end|finish(?:\s+(?:line … [truncated]
-                         known: Om(nm),
-                         rewrite: mm => `${mm} (logged as \`${nm}\`)`
-                       });
-                       const gm = Xm(kI);
-                       null !== gm && am.push({
- ... (18 more removed lines; see GitHub link above)
+                           return [{
+                             kind: "item",
+                             topic: UU,
+                             phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${UU}\\b(?!\\s*-)`, "i"),
+                             known: [XU.toLowerCase()],
+                             rewrite: (UU, pU) => {
+                               if (Ot.test(pU) && !dU) return null;
+                               const aU = UU.split(/\s+/),
+                                 EU = aU[0],
+                                 cU = aU.slice(1, -1),
+                                 HU = /^an?$/i.test(EU),
+                                 sU = cU.length > 0 ? cU[0] : XU,
+                                 hU = HU ? /^[aeiou]/i.test(sU) ? "an" : "a" : EU;
+                               return [/^[A-Z]/.test(EU) ? `${hU[0].toUpperCase()}${hU.slice(1)}` : hU, ...cU, XU].join(" ")
+                             }
+                           }]
+ ... (23 more added lines; see GitHub link above)
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23539-L23546` → after: `L25183-L25218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25183-L25218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25183-L25218) · [Before (L23539-L23546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23539-L23546)

```diff
-                           topic: "wave",
-                           phrase: /\b(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|mak(?:e|es|ing)\s+it\s+to|surviv(?:e|es|ed|ing))\s+wave\s+(\d+)\b/i,
-                           known: [mm.toLowerCase()],
-                           rewrite: Qm => {
-                             const am = /(\d+)$/.exec(Qm)[1];
-                             return xm.includes(am) ? `${Qm} (logged as \`${mm}: ${am}\`)` : null
-                           }
-                         })
+                           topic: "finish",
+                           phrase: /\b(?:(?:finish(?:es|ed|ing)?|complet(?:e|es|ed|ing)|beat(?:s|ing)?)\s+(?:the|your)\s+(?:parkour|course|obby|map|level|run)|(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|cross(?:es|ed|ing)?|mak(?:e|es|ing)\s+it\s+to)\s+the\s+(?:end|finish(?:\s+(?:li … [truncated]
+                           known: XU(dU),
+                           rewrite: UU => `${UU} (logged as \`${dU}\`)`
+                         });
+                         const HU = cU(EJ);
+                         null !== HU && EU.push({
+                           kind: "step",
+                           topic: "escape",
+                           phrase: /\bescap(?:e|es|ed|ing)\s+(?:from\s+)?the\s+(?:school|manor|house|building|prison|jail|room|map|maze|castle|mansion|dungeon|lab|facility|hotel|teacher|monster)\b/i,
+                           known: XU(HU),
+                           rewrite: UU => `${UU} (logged as \`${HU}\`)`
+                         });
+                         const sU = aU.filter((UU => {
+                           let {
+                             eventType: pU
+ ... (20 more added lines; see GitHub link above)
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23551-L23562` → after: `L25221-L25234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25221-L25234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25221-L25234) · [Before (L23551-L23562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23551-L23562)

```diff
-                     function SI(mm, xm) {
-                       const Qm = oN(mm);
-                       for (const am of (0, MO.e)(mm, new RegExp(xm.phrase.source, "gi"), xm.keep)) {
-                         const Xm = am.index,
-                           Om = Xm + am[0].length,
-                           nm = mm.slice(Om);
-                         if (Qm.some((mm => {
-                             let [xm, Qm] = mm;
-                             return Xm < Qm && Om > xm
-                           })) || /^[\s*_]*[("\u201c'`[]/.test(nm) || FI.test(nm)) continue;
-                         const gm = xm.rewrite(am[0], mm.slice(0, Xm), mm);
-                         if (null !== gm && gm !== am[0]) return `${mm.slice(0,Xm)}${gm}${mm.slice(Om)}`
+                       function XJ(UU, pU) {
+                         const aU = ye(UU);
+                         for (const EU of (0, od.e)(UU, new RegExp(pU.phrase.source, "gi"), pU.keep)) {
+                           const cU = EU.index,
+                             XU = cU + EU[0].length,
+                             dU = UU.slice(XU);
+                           if (aU.some((UU => {
+                               let [pU, aU] = UU;
+                               return cU < aU && XU > pU
+                             })) || /^[\s*_]*[("\u201c'`[]/.test(dU) || Jt.test(dU)) continue;
+                           const HU = pU.rewrite(EU[0], UU.slice(0, cU), UU);
+                           if (null !== HU && HU !== EU[0]) return `${UU.slice(0,cU)}${HU}${UU.slice(XU)}`
+                         }
+                         return null
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23567-L23569` → after: `L25237-L25266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25237-L25266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25237-L25266) · [Before (L23567-L23569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23567-L23569)

```diff
-                     function TI(mm, xm) {
-                       return vY(mm, (mm => {
-                         const {
+                       function dJ(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+                         const EU = UU.join("\n").toLowerCase(),
+                           cU = pU.filter((UU => !UU.known.some((UU => ot(EU, UU)))));
+                         if (0 === cU.length) return {
+                           texts: [...UU],
+                           quotes: []
+                         };
+                         const XU = new Set,
+                           dU = [],
+                           HU = UU.map(((UU, pU) => {
+                             const EU = pU < aU;
+                             let HU = !1;
+                             return UU.split("\n").map((UU => {
+                               if (/^\s*(?:```|~~~)/.test(UU)) return HU = !HU, UU;
+                               if (HU || /^\s*#/.test(UU) || /^\s*(?:[-*+]\s+)?(?:\*\*)?(?:Where|Target)\b/i.test(UU)) return UU;
+ ... (14 more added lines; see GitHub link above)
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23572-L23601` → after: `L25269-L25274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25269-L25274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25269-L25274) · [Before (L23572-L23601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23572-L23601)

```diff
-                         } = function(mm, xm) {
-                           let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                           const am = mm.join("\n").toLowerCase(),
-                             Xm = xm.filter((mm => !mm.known.some((mm => DI(am, mm)))));
-                           if (0 === Xm.length) return {
-                             texts: [...mm],
-                             quotes: []
-                           };
-                           const Om = new Set,
-                             nm = [],
-                             gm = mm.map(((mm, xm) => {
-                               const am = xm < Qm;
-                               let gm = !1;
-                               return mm.split("\n").map((mm => {
-                                 if (/^\s*(?:```|~~~)/.test(mm)) return gm = !gm, mm;
-                                 if (gm || /^\s*#/.test(mm) || /^\s*(?:[-*+]\s+)?(?:\*\*)?(?:Where|Target)\b/i.test(mm)) return mm;
- ... (14 more removed lines; see GitHub link above)
+                         }
+                       }
+ 
+                       function HJ(UU, pU) {
+                         return Oh(UU, (UU => {
+                           const {
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23605-L23637` → after: `L25282-L25301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25282-L25301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25282-L25301) · [Before (L23605-L23637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23605-L23637)

```diff
-                         }(mm, xm, 1);
-                         return {
-                           texts: Qm,
-                           isChanged: am.length > 0
-                         }
-                       }))
-                     }
-                     const rI = String.raw`-?\d+(?:\.\d+)?`,
-                       dI = new RegExp(String.raw`(${rI})\s*,\s*(${rI})\s*,\s*(${rI})(?![\w.])`, "g"),
-                       sI = (0, MO.k)("\\w."),
-                       GI = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${rI}|x)(\s*,\s*)(${rI}|y)(\s*,\s*)(${rI}|z)(\s*\]?\s*\))`, "g"),
-                       fI = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${rI}|x)(\s*,\s*)(${rI}|y)(\s*,\s*)(${rI}|z)(\s*\]?\s*,)`, "g"),
-                       hI = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${rI})\s*,\s*(${rI})\s*,\s*(${rI})\s*\]`),
-                       UI = {
-                         spawn: /\b(?:re)?spawn(?:s|ed|ing)?\b|\bstart(?:ing)?\s+(?:point|spot|area|position)\b|\bthe start\b(?!\s+of\s+(?:(?:each|every|a|the|their|your)\s+)?(?:new\s+)?(?:rounds?|games?|matche?s?|waves?|turns?|sessions?|plays?)\b)/i,
-                         lobby: /\blobby\b/i
- ... (17 more removed lines; see GitHub link above)
+                         }))
+                       }
+                       const sJ = String.raw`-?\d+(?:\.\d+)?`,
+                         hJ = new RegExp(String.raw`(${sJ})\s*,\s*(${sJ})\s*,\s*(${sJ})(?![\w.])`, "g"),
+                         DJ = (0, od.l)("\\w."),
+                         vJ = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${sJ}|x)(\s*,\s*)(${sJ}|y)(\s*,\s*)(${sJ}|z)(\s*\]?\s*\))`, "g"),
+                         AJ = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${sJ}|x)(\s*,\s*)(${sJ}|y)(\s*,\s*)(${sJ}|z)(\s*\]?\s*,)`, "g"),
+                         nJ = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${sJ})\s*,\s*(${sJ})\s*,\s*(${sJ})\s*\]`),
+                         MJ = {
+                           spawn: /\b(?:re)?spawn(?:s|ed|ing)?\b|\bstart(?:ing)?\s+(?:point|spot|area|position)\b|\bthe start\b(?!\s+of\s+(?:(?:each|every|a|the|their|your)\s+)?(?:new\s+)?(?:rounds?|games?|matche?s?|waves?|turns?|sessions?|plays?)\b)/i,
+                           lobby: /\blobby\b/i
+                         },
+                         KJ = /\b(?:move[sd]?|moving|change[sd]?|changing|set|setting|shift\w*|relocat\w*|pick\w*|choose)\b[^.\n]{0,30}?\b(?:spawn|start|position|spot)\b|\b(?:new|different|another|better)\s+(?:spawn|start|position|spot)\b|\b(?:spawn|start)(?:\s+(?:point|area|spot| … [truncated]
+                         VJ = /\binstead\s+of\s+(?:at\s+)?(?:the\s+)?(?:spawn|start|lobby)\b|\b(?:at|to|from|on)\s+(?:the\s+|their\s+|its\s+|a\s+)?(?:last\s+|latest\s+|nearest\s+|next\s+|saved\s+)?(?:checkpoints?|stages?|levels?|zones?)\b/i,
+                         bJ = /\bhot\s?spots?\b|\bwhere\s+(?:most\s+)?(?:players\s+)?(?:die|died|fall|fell)\b|\bdeath\s+(?:spot|area|zone)\b/i,
+                         CJ = /\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi,
+ ... (4 more added lines; see GitHub link above)
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23639-L23641` → after: `L25303-L25305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25303-L25305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25303-L25305) · [Before (L23639-L23641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23639-L23641)

```diff
-                     function WI(mm) {
-                       return mm.map((mm => String(Number(mm)))).join(",")
-                     }
+                       function qJ(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z]+/).filter((UU => "" !== UU))
+                       }
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23643-L23689` → after: `L25307-L25327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25307-L25327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25307-L25327) · [Before (L23643-L23689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23643-L23689)

```diff
-                     function jI(mm) {
-                       const xm = new Set,
-                         Qm = new Map,
-                         am = (mm, xm, am) => {
-                           if (null !== mm) {
-                             var Xm;
-                             const Om = null !== (Xm = Qm.get(mm)) && void 0 !== Xm ? Xm : new Map;
-                             Om.has(WI(xm)) || Om.set(WI(xm), {
-                               position: xm,
-                               from: am
-                             }), Qm.set(mm, Om)
-                           }
-                         };
-                       for (const {
-                           text: Xm,
-                           owner: Om,
- ... (31 more removed lines; see GitHub link above)
+                       function lJ(UU, pU) {
+                         const aU = qJ(UU),
+                           EU = aU.some((UU => "spawn" === UU || "respawn" === UU || pU && "start" === UU));
+                         return EU === aU.some((UU => "lobby" === UU || "hub" === UU)) ? null : EU ? "spawn" : "lobby"
+                       }
+ 
+                       function RJ(UU) {
+                         return UU.map((UU => String(Number(UU)))).join(",")
+                       }
+ 
+                       function FJ(UU) {
+                         const pU = [];
+                         for (const XU of [...UU.callbacks, ...null !== (aU = UU.functions) && void 0 !== aU ? aU : []]) {
+                           var aU;
+                           void 0 !== XU.body && (pU.push({
+                             text: XU.body.at.text,
+ ... (5 more added lines; see GitHub link above)
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23691-L23692` → after: `L25329-L25330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25329-L25330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25329-L25330) · [Before (L23691-L23692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23691-L23692)

```diff
-                               owner: nm.split(">").pop().trim(),
-                               condition: null
+                               owner: XU.name,
+                               condition: EU
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23694-L23697` → after: `L25332-L25334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25332-L25334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25332-L25334) · [Before (L23694-L23697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23694-L23697)

```diff
-                           }
-                           for (const Om of mm.constants) xm.push({
-                             text: `${Om.name} = ${Om.value}`,
-                             owner: null,
+                           })), void 0 !== XU.body.last && pU.push({
+                             text: XU.body.last.text,
+                             owner: XU.name,
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23699-L23701` → after: `L25336-L25346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25336-L25346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25336-L25346) · [Before (L23699-L23701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23699-L23701)

```diff
-                           }), void 0 !== Om.usedIn && xm.push({
-                             text: Om.usedIn,
-                             owner: null,
+                           }))
+                         }
+                         for (const {
+                             line: XU,
+                             where: dU
+                           }
+                           of [...null !== (EU = UU.messages) && void 0 !== EU ? EU : [], ...null !== (cU = UU.calls) && void 0 !== cU ? cU : []]) {
+                           var EU, cU;
+                           void 0 !== XU && pU.push({
+                             text: XU,
+                             owner: dU.split(">").pop().trim(),
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23703-L23727` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25348) · [Before (L23703-L23727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23703-L23727)

```diff
-                           });
-                           return xm
-                         }(mm)) {
-                         for (const am of (0, MO.e)(Xm, dI, sI)) xm.add(WI([am[1], am[2], am[3]]));
-                         const mm = new RegExp(GI.source).exec(Xm),
-                           Qm = hI.exec(Xm),
-                           gm = null !== mm && [mm[3], mm[5], mm[7]].every((mm => !/^[xyz]$/.test(mm))),
-                           Ym = null !== mm && gm ? {
-                             position: [mm[3], mm[5], mm[7]],
-                             test: `${null!==nm&&void 0!==nm?nm:""} ${Xm.slice(0,mm.index)}`,
-                             kind: "teleport"
-                           } : null !== Qm ? {
-                             position: [Qm[2], Qm[3], Qm[4]],
-                             test: `${null!==nm&&void 0!==nm?nm:""} ${Qm[1]}`,
-                             kind: "return"
-                           } : null;
- ... (9 more removed lines; see GitHub link above)
+                           })
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23729-L23735` → after: `L25350-L25400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25350-L25400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25350-L25400) · [Before (L23729-L23735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23729-L23735)

```diff
-                         of
-                         function(mm) {
-                           const xm = new Map,
-                             Qm = new Map;
-                           for (const {
-                               name: Om,
-                               value: nm
+                         for (const XU of UU.constants) pU.push({
+                           text: `${XU.name} = ${XU.value}`,
+                           owner: null,
+                           condition: null
+                         }), void 0 !== XU.usedIn && pU.push({
+                           text: XU.usedIn,
+                           owner: null,
+                           condition: null
+                         });
+                         return pU
+                       }
+ 
+                       function PJ(UU) {
+                         const pU = new Map,
+                           aU = new Map;
+                         for (const {
+ ... (35 more added lines; see GitHub link above)
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23737-L23742` → after: `L25402-L25406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25402-L25406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25402-L25406) · [Before (L23737-L23742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23737-L23742)

```diff
-                             of mm.constants) {
-                             var am, Xm;
-                             const mm = /^(.*?)[_.]?([XYZxyz])$/.exec(Om);
-                             if (null === mm || "" === mm[1] || !new RegExp(`^${rI}$`).test(nm)) continue;
-                             const gm = null !== (am = xm.get(mm[1])) && void 0 !== am ? am : {};
-                             gm[mm[2].toLowerCase()] = nm, xm.set(mm[1], gm), Qm.set(mm[1], [...null !== (Xm = Qm.get(mm[1])) && void 0 !== Xm ? Xm : [], Om])
+                           };
+                         for (const {
+                             text: cU,
+                             owner: XU,
+                             condition: dU
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23744-L23759` → after: `L25408-L25436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25408-L25436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25408-L25436) · [Before (L23744-L23759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23744-L23759)

```diff
-                           return [...xm.entries()].flatMap((mm => {
-                             let [xm, {
-                               x: am,
-                               y: Xm,
-                               z: Om
-                             }] = mm;
-                             return void 0 === am || void 0 === Xm || void 0 === Om ? [] : [{
-                               position: [am, Xm, Om],
-                               place: iI(xm, !0),
-                               from: Qm.get(xm).join(", ")
-                             }]
-                           }))
-                         }(mm)) xm.add(WI(Xm)), am(Om, Xm, nm);
-                       return {
-                         known: xm,
-                         places: Qm
+                           of FJ(UU)) {
+                           for (const EU of (0, od.e)(cU, hJ, DJ)) pU.add(RJ([EU[1], EU[2], EU[3]]));
+                           const UU = new RegExp(vJ.source).exec(cU),
+                             aU = nJ.exec(cU),
+                             HU = null !== UU && [UU[3], UU[5], UU[7]].every((UU => !/^[xyz]$/.test(UU))),
+                             sU = null !== UU && HU ? {
+                               position: [UU[3], UU[5], UU[7]],
+                               test: `${null!==dU&&void 0!==dU?dU:""} ${cU.slice(0,UU.index)}`,
+                               kind: "teleport"
+                             } : null !== aU ? {
+                               position: [aU[2], aU[3], aU[4]],
+                               test: `${null!==dU&&void 0!==dU?dU:""} ${aU[1]}`,
+                               kind: "return"
+                             } : null;
+                           if (null === sU || null === XU) continue;
+                           const hU = /\b(?:if|else|case|while|for)\b|\?/.test(sU.test),
+ ... (13 more added lines; see GitHub link above)
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23763-L23771` → after: `L25439-L25447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25439-L25447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25439-L25447) · [Before (L23763-L23771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23763-L23771)

```diff
-                     function qI(mm) {
-                       return [...jI(mm).places.entries()].flatMap((mm => {
-                         let [xm, Qm] = mm;
-                         return 1 === Qm.size ? [{
-                           place: xm,
-                           ...[...Qm.values()][0]
-                         }] : []
-                       }))
-                     }
+                       function ZJ(UU) {
+                         return [...IJ(UU).places.entries()].flatMap((UU => {
+                           let [pU, aU] = UU;
+                           return 1 === aU.size ? [{
+                             place: pU,
+                             ...[...aU.values()][0]
+                           }] : []
+                         }))
+                       }
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23773-L23788` → after: `L25449-L25464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25449-L25464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25449-L25464) · [Before (L23773-L23788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23773-L23788)

```diff
-                     function zI(mm, xm, Qm, am) {
-                       var Xm, Om, nm, gm;
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${mm}\b|\{[^}]*\b${mm}\b|${mm}\b)|\(([^()]*\b)?${mm}\b[^()]*\)\s*=>`).test(xm)) return !0;
-                       const Ym = new Set(null !== (Xm = Qm.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Xm ? Xm : []),
-                         cm = [...null !== (Om = am.messages) && void 0 !== Om ? Om : [], ...null !== (nm = am.calls) && void 0 !== nm ? nm : []].flatMap((mm => {
-                           let {
-                             line: xm,
-                             where: am
-                           } = mm;
-                           return void 0 !== xm && Qm.includes(xm) ? am.split(">").map((mm => mm.trim())) : []
-                         }));
-                       return [...am.callbacks, ...null !== (gm = am.functions) && void 0 !== gm ? gm : []].some((xm => {
-                         var Qm, am, Xm;
-                         return (Ym.has(xm.name) || cm.includes(xm.name)) && ((null !== (Qm = xm.params) && void 0 !== Qm ? Qm : []).includes(mm) || (null !== (am = null === (Xm = xm.body) || void 0 === Xm ? void 0 : Xm.locals) && void 0 !== am ? am : []).includes(mm))
-                       }))
-                     }
+                       function xJ(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU;
+                         if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${UU}\b|\{[^}]*\b${UU}\b|${UU}\b)|\(([^()]*\b)?${UU}\b[^()]*\)\s*=>`).test(pU)) return !0;
+                         const sU = new Set(null !== (cU = aU.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== cU ? cU : []),
+                           hU = [...null !== (XU = EU.messages) && void 0 !== XU ? XU : [], ...null !== (dU = EU.calls) && void 0 !== dU ? dU : []].flatMap((UU => {
+                             let {
+                               line: pU,
+                               where: EU
+                             } = UU;
+                             return void 0 !== pU && aU.includes(pU) ? EU.split(">").map((UU => UU.trim())) : []
+                           }));
+                         return [...EU.callbacks, ...null !== (HU = EU.functions) && void 0 !== HU ? HU : []].some((pU => {
+                           var aU, EU, cU;
+                           return (sU.has(pU.name) || hU.includes(pU.name)) && ((null !== (aU = pU.params) && void 0 !== aU ? aU : []).includes(UU) || (null !== (EU = null === (cU = pU.body) || void 0 === cU ? void 0 : cU.locals) && void 0 !== EU ? EU : []).includes(UU))
+                         }))
+                       }
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23790-L23793` → after: `L25466-L25469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25466-L25469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25466-L25469) · [Before (L23790-L23793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23790-L23793)

```diff
-                     function LI(mm) {
-                       const xm = Math.floor(se / 2);
-                       return [String(mm.x + xm), String(mm.y), String(mm.z + xm)]
-                     }
+                       function zJ(UU) {
+                         const pU = Math.floor(wK / 2);
+                         return [String(UU.x + pU), String(UU.y), String(UU.z + pU)]
+                       }
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23795-L23799` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25471) · [Before (L23795-L23799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23795-L23799)

```diff
-                     function CI(mm, xm, Qm, am, Xm, Om, nm) {
-                       const {
-                         known: gm,
-                         places: Ym
-                       } = jI(am), cm = function(mm, xm) {
+                       function BJ(UU, pU) {
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23870-L23917` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25487) · [Before (L23870-L23917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23870-L23917)

```diff
-                     function HI(mm, xm, Qm, am) {
-                       var Xm;
-                       let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
-                       const nm = {
-                         markdown: mm,
-                         swaps: []
-                       };
-                       if (null === xm || void 0 === xm) return nm;
-                       const gm = mm.split("\n"),
-                         Ym = gm.findIndex((mm => {
-                           const xm = KY(mm);
-                           return null !== xm && gY(xm.text)
-                         }));
-                       if (-1 === Ym) return nm;
-                       let cm = gm.length;
-                       const Km = [];
- ... (32 more removed lines; see GitHub link above)
+                       function uJ(UU) {
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23924-L23940` → after: `L25494-L25611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25494-L25611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25494-L25611) · [Before (L23924-L23940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23924-L23940)

```diff
-                       }(xm);
-                       if (null !== Dm) {
-                         var um, Pm;
-                         const mm = [...xm.playerText, ...(null !== (um = xm.messages) && void 0 !== um ? um : []).map((mm => {
-                             let {
-                               text: xm
-                             } = mm;
-                             return xm
-                           })), null !== (Pm = null === Qm || void 0 === Qm ? void 0 : Qm.gameText) && void 0 !== Pm ? Pm : ""].join("\n"),
-                           am = ["exit", "finish line", "finish"].filter((xm => !new RegExp(`\\b${xm.split(" ")[0]}`, "i").test(mm)));
-                         for (let xm = Ym + 1; xm < cm && am.length > 0; xm++) {
-                           const mm = RI(gm[xm], Km.includes(xm), Dm, am);
-                           mm !== gm[xm] && (bm.push({
-                             from: gm[xm].trim(),
-                             to: mm.trim(),
-                             source: "finishBlock"
- ... (1 more removed lines; see GitHub link above)
+                       }
+ 
+                       function YJ(UU, pU, aU, EU, cU, XU, dU) {
+                         const {
+                           known: HU,
+                           places: sU
+                         } = IJ(EU), hU = BJ(aU, XU), DU = Object.keys(MJ).filter((UU => MJ[UU].test(aU))), vU = sU.get(DU[0]), AU = null === hU ? gj(aU, dU) : null, nU = null !== hU ? {
+                           pattern: AJ,
+                           position: zJ(hU),
+                           source: "hotspot"
+                         } : 1 !== DU.length || void 0 === vU || 1 !== vU.size || KJ.test(aU) || VJ.test(aU) ? null !== AU ? {
+                           pattern: AJ,
+                           position: AU.position,
+                           source: "event",
+                           event: AU.place
+                         } : null : {
+ ... (102 more added lines; see GitHub link above)
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23943-L23948` → after: `L25614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25614) · [Before (L23943-L23948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23943-L23948)

```diff
-                       return 0 === bm.length ? nm : {
-                         markdown: gm.join("\n"),
-                         swaps: bm
-                       }
-                     }
-                     const mE = (0, MO.k)("\\w");
+                       const GJ = (0, od.l)("\\w");
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23950-L23955` → after: `L25616-L25621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25616-L25621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25616-L25621) · [Before (L23950-L23955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23950-L23955)

```diff
-                     function xE() {
-                       return " "
-                     }
-                     const QE = /^(?:minutes?|mins?|seconds?|secs?|hours?|days?|weeks?|times?|sessions?|plays?|players?|x|y|z)$/i,
-                       aE = /^(?:leave|leaves|left|quit|quits|disconnect|disconnected|logout|exit|exits)$/,
-                       XE = new Map;
+                       function SJ() {
+                         return " "
+                       }
+                       const iJ = /^(?:minutes?|mins?|seconds?|secs?|hours?|days?|weeks?|times?|sessions?|plays?|players?|x|y|z)$/i,
+                         jJ = /^(?:leave|leaves|left|quit|quits|disconnect|disconnected|logout|exit|exits)$/,
+                         eJ = new Map;
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23957-L23978` → after: `L25623-L25644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25623-L25644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25623-L25644) · [Before (L23957-L23978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23957-L23978)

```diff
-                     function OE(mm) {
-                       var xm, Qm;
-                       const am = XE.get(mm);
-                       if (void 0 !== am) return am;
-                       const Xm = NZ(mm),
-                         Om = mm.lastIndexOf(": "),
-                         nm = -1 === Om ? null : mm.slice(Om + 2),
-                         gm = null !== nm && nm.length >= 3 && !/^-?\d+$/.test(nm) ? nm : null,
-                         Ym = [...new Set([mm, Xm, ...null === gm ? [] : [gm, gm.replace(/_/g, " ")]])].sort(((mm, xm) => xm.length - mm.length)).map(lO.h),
-                         cm = null !== (xm = null === (Qm = /(?:^|\s|:)(-?\d+)$/.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null,
-                         Km = null === cm ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,lO.h)(cm)}(?![\\w]|\\.\\d)`,
-                         ym = `(${Ym.join("|")})(?![\\w])${Km}`,
-                         em = {
-                           plain: Xm,
-                           value: gm,
-                           number: cm,
- ... (6 more removed lines; see GitHub link above)
+                       function QJ(UU) {
+                         var pU, aU;
+                         const EU = eJ.get(UU);
+                         if (void 0 !== EU) return EU;
+                         const cU = nI(UU),
+                           XU = UU.lastIndexOf(": "),
+                           dU = -1 === XU ? null : UU.slice(XU + 2),
+                           HU = null !== dU && dU.length >= 3 && !/^-?\d+$/.test(dU) ? dU : null,
+                           sU = [...new Set([UU, cU, ...null === HU ? [] : [HU, HU.replace(/_/g, " ")]])].sort(((UU, pU) => pU.length - UU.length)).map(kd.j),
+                           hU = null !== (pU = null === (aU = /(?:^|\s|:)(-?\d+)$/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null,
+                           DU = null === hU ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,kd.j)(hU)}(?![\\w]|\\.\\d)`,
+                           vU = `(${sU.join("|")})(?![\\w])${DU}`,
+                           AU = {
+                             plain: cU,
+                             value: HU,
+                             number: hU,
+ ... (6 more added lines; see GitHub link above)
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23980-L23983` → after: `L25646-L25649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25646-L25649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25646-L25649) · [Before (L23980-L23983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23980-L23983)

```diff
-                     function nE(mm, xm) {
-                       const Qm = mm.toLowerCase();
-                       return !QE.test(mm) && xm.parts.some((mm => mm.length >= 3 && !/^\d/.test(mm) && (Qm.length >= 3 && mm.startsWith(Qm) || Qm.startsWith(mm))))
-                     }
+                       function tJ(UU, pU) {
+                         const aU = UU.toLowerCase();
+                         return !iJ.test(UU) && pU.parts.some((UU => UU.length >= 3 && !/^\d/.test(UU) && (aU.length >= 3 && UU.startsWith(aU) || aU.startsWith(UU))))
+                       }
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L23985-L23992` → after: `L25651-L25659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25651-L25659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25651-L25659) · [Before (L23985-L23992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L23985-L23992)

```diff
-                     function gE(mm, xm) {
-                       if (void 0 !== mm[1]) {
-                         const Qm = mm[1].toLowerCase(),
-                           am = null !== xm.value && xm.value !== xm.plain && (Qm === xm.value.toLowerCase() || Qm === xm.value.replace(/_/g, " ").toLowerCase());
-                         return {
-                           length: mm[0].length,
-                           word: null,
-                           isValue: am
+                       function JJ(UU, pU) {
+                         if (void 0 !== UU[1]) {
+                           const aU = UU[1].toLowerCase(),
+                             EU = null !== pU.value && pU.value !== pU.plain && (aU === pU.value.toLowerCase() || aU === pU.value.replace(/_/g, " ").toLowerCase());
+                           return {
+                             length: UU[0].length,
+                             word: null,
+                             isValue: EU
+                           }
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24002-L24005` → after: `L25668-L25671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25668-L25671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25668-L25671) · [Before (L24002-L24005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24002-L24005)

```diff
-                     function YE(mm, xm) {
-                       const Qm = xm.atStart.exec(mm);
-                       return null === Qm ? null : gE(Qm, xm)
-                     }
+                       function yJ(UU, pU) {
+                         const aU = pU.atStart.exec(UU);
+                         return null === aU ? null : JJ(aU, pU)
+                       }
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24007-L24010` → after: `L25673-L25678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25673-L25678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25673-L25678) · [Before (L24007-L24010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24007-L24010)

```diff
-                     function vE(mm, xm) {
-                       for (const Qm of (0, MO.e)(mm, xm.anywhere, mE)) {
-                         const mm = gE(Qm, xm);
-                         if (null !== mm) return mm
+                       function kJ(UU, pU) {
+                         for (const aU of (0, od.e)(UU, pU.anywhere, GJ)) {
+                           const UU = JJ(aU, pU);
+                           if (null !== UU) return UU
+                         }
+                         return null
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24015-L24026` → after: `L25681-L25692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25681-L25692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25681-L25692) · [Before (L24015-L24026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24015-L24026)

```diff
-                     function cE(mm) {
-                       return mm.flatMap((mm => {
-                         const xm = mm.fromPlayers - mm.toPlayers;
-                         return xm > 0 ? [{
-                           step: mm,
-                           from: OE(mm.from),
-                           to: OE(mm.to),
-                           lost: xm,
-                           lostShare: 100 - mm.share
-                         }] : []
-                       }))
-                     }
+                       function oJ(UU) {
+                         return UU.flatMap((UU => {
+                           const pU = UU.fromPlayers - UU.toPlayers;
+                           return pU > 0 ? [{
+                             step: UU,
+                             from: QJ(UU.from),
+                             to: QJ(UU.to),
+                             lost: pU,
+                             lostShare: 100 - UU.share
+                           }] : []
+                         }))
+                       }
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24028-L24034` → after: `L25694-L25700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25694-L25700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25694-L25700) · [Before (L24028-L24034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24028-L24034)

```diff
-                     function KE(mm, xm) {
-                       return [mm, ...xm.flowSteps].some((xm => xm.from === mm.from && (0, lO.F)(xm.to).some((mm => aE.test(mm)))))
-                     }
-                     const yE = /(\d[\d,]*(?:\.\d+)?)(%|\s+(?:in|of every)\s+100\b)?/g,
-                       eE = /^\s*(?:of\s+(?:all\s+|your\s+|the\s+)?)?(?:sessions?|plays?|minutes?|mins?|min|seconds?|s|times|deaths?)\b/i,
-                       FE = /^\s+(?:players|people|kids)\b/i,
-                       bE = /\b(?:only|about|around|roughly|nearly|almost|over|under|just|of|and|than|to|lose|loses|lost|losing|all|every|those|these|with|but|so|while|whereas|another|other|the|by|has|have|had|are|were|is|was|shows|show|reach|reaches|reached|reaching)\s*$/i;
+                       function gJ(UU, pU) {
+                         return [UU, ...pU.flowSteps].some((pU => pU.from === UU.from && (0, kd.D)(pU.to).some((UU => jJ.test(UU)))))
+                       }
+                       const mJ = /(\d[\d,]*(?:\.\d+)?)(%|\s+(?:in|of every)\s+100\b)?/g,
+                         wJ = /^\s*(?:of\s+(?:all\s+|your\s+|the\s+)?)?(?:sessions?|plays?|minutes?|mins?|min|seconds?|s|times|deaths?)\b/i,
+                         OJ = /^\s+(?:players|people|kids)\b/i,
+                         Uy = /\b(?:only|about|around|roughly|nearly|almost|over|under|just|of|and|than|to|lose|loses|lost|losing|all|every|those|these|with|but|so|while|whereas|another|other|the|by|has|have|had|are|were|is|was|shows|show|reach|reaches|reached|reaching)\s*$/i;
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24036-L24045` → after: `L25702-L25719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25702-L25719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25702-L25719) · [Before (L24036-L24045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24036-L24045)

```diff
-                     function VE(mm) {
-                       const xm = [];
-                       for (const Qm of (0, MO.e)(mm, yE, (0, MO.k)("\\w.,"))) {
-                         const am = void 0 !== Qm[2],
-                           Xm = mm.slice(0, Qm.index),
-                           Om = FE.test(mm.slice(Qm.index + Qm[0].length));
-                         if (!am && /[A-Za-z]\s*$/.test(Xm) && !bE.test(Xm) && !Om) continue;
-                         if (eE.test(mm.slice(Qm.index + Qm[0].length))) {
-                           xm.push({
-                             value: Number.NaN,
+                       function py(UU) {
+                         const pU = [];
+                         for (const aU of (0, od.e)(UU, mJ, (0, od.l)("\\w.,"))) {
+                           const EU = void 0 !== aU[2],
+                             cU = UU.slice(0, aU.index),
+                             XU = OJ.test(UU.slice(aU.index + aU[0].length));
+                           if (!EU && /[A-Za-z]\s*$/.test(cU) && !Uy.test(cU) && !XU) continue;
+                           if (wJ.test(UU.slice(aU.index + aU[0].length))) {
+                             pU.push({
+                               value: Number.NaN,
+                               isShare: EU,
+                               isOnly: !1
+                             });
+                             continue
+                           }
+                           const dU = Number(aU[1].replace(/,/g, ""));
+ ... (2 more added lines; see GitHub link above)
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24047-L24049` → after: `L25721-L25722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25721-L25722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25721-L25722) · [Before (L24047-L24049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24047-L24049)

```diff
-                             isOnly: !1
-                           });
-                           continue
+                             isOnly: /\b(?:only|just)\s+(?:\w+\s+)?$/i.test(cU)
+                           })
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24051-L24056` → after: `L25724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25724) · [Before (L24051-L24056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24051-L24056)

```diff
-                         const nm = Number(Qm[1].replace(/,/g, ""));
-                         (am || nm >= 10) && xm.push({
-                           value: nm,
-                           isShare: am,
-                           isOnly: /\b(?:only|just)\s+(?:\w+\s+)?$/i.test(Xm)
-                         })
+                         return pU
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24061-L24063` → after: `L25727-L25729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25727-L25729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25727-L25729) · [Before (L24061-L24063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24061-L24063)

```diff
-                     function DE(mm, xm) {
-                       return Math.abs(mm - xm) <= .6
-                     }
+                       function ay(UU, pU) {
+                         return cy(UU, pU) || UU.isShare && Ey(UU.value, pU.step.share)
+                       }
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24065-L24068` → after: `L25731-L25733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25731-L25733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25731-L25733) · [Before (L24065-L24068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24065-L24068)

```diff
-                     function uE(mm, xm) {
-                       return mm.isShare ? DE(mm.value, xm.lostShare) || mm.isOnly && DE(mm.value, xm.step.share) : Math.abs(mm.value - xm.lost) <= Math.max(1, .03 * xm.lost)
-                     }
-                     const PE = /\b(?:many|most|lots|a lot|half|majority|plenty)\b/i;
+                       function Ey(UU, pU) {
+                         return Math.abs(UU - pU) <= .6
+                       }
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24070-L24089` → after: `L25735-L25738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25735-L25738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25735-L25738) · [Before (L24070-L24089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24070-L24089)

```diff
-                     function tE(mm, xm, Qm) {
-                       const am = VE(mm);
-                       var Xm;
-                       return am.length > 0 ? null !== (Xm = Qm.find((mm => am.some((xm => function(mm, xm) {
-                         return uE(mm, xm) || mm.isShare && DE(mm.value, xm.step.share)
-                       }(xm, mm)))))) && void 0 !== Xm ? Xm : null : 1 === Qm.length && PE.test(xm) ? Qm[0] : null
-                     }
-                     const JE = /\b(?:(are|is|were|was)\s+|(to)\s+)?(drop(?:s|ped|ping)?(?:\s+(?:off|out))?|stop(?:s|ped|ping)?(?:\s+playing)?|quit(?:s|ting)?|leav(?:e|es|ing)|left|giv(?:e|es|ing)\s+up|gave\s+up)\s+(after|at|before|between)\s+/gi,
-                       AE = /^(?:(?:reaching|eating|getting\s+to|getting|hitting|finishing|completing|passing|clearing|they\s+(?:reach|get\s+to|hit|reached|got\s+to)|the|a|an)\s+){0,2}/i,
-                       ZE = /\b(?:players|people|kids|ones)\s+(?:who|that)\s+((?:currently|now)\s+)?$/i,
-                       kE = /\b(quit|quits|leave|leaves|left|stop(?:s|ped)?(?:\s+playing)?|drop(?:s|ped)?\s+(?:off|out)|give\s+up|gives\s+up|gave\s+up)(?:\s+(?:early|here|there|at\s+(?:this|that)\s+(?:step|point)))?(?=\s*(?:[,.;:!?)]|$|(?:and|so|but|because)\b))/gi,
-                       oE = /^[*_]*\s+(?:to|for|until|till|while)\b/i,
-                       SE = /\b(?:minutes?|mins?|seconds?|sessions?|plays)\b/i,
-                       TE = /\b(?:if|whether|when|fewer|less|prevent|preventing|avoid|reduce|reducing|don't|doesn't|not|never|without|might|may|could|would|will|should|likely|probably|maybe|help|helps|helping|keep|keeps|why)\b/i,
-                       rE = /\b(?:the|a|an|this|that|big|bigger|biggest|sharp|steep|main|your|its|largest|huge|first|second|real)\s+(?:\d[\d,.]*%?\s+)?$/i;
- 
- ... (4 more removed lines; see GitHub link above)
+                       function cy(UU, pU) {
+                         return UU.isShare ? Ey(UU.value, pU.lostShare) || UU.isOnly && Ey(UU.value, pU.step.share) : Math.abs(UU.value - pU.lost) <= Math.max(1, .03 * pU.lost)
+                       }
+                       const Xy = /\b(?:many|most|lots|a lot|half|majority|plenty)\b/i;
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24091-L24103` → after: `L25740-L25772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25740-L25772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25740-L25772) · [Before (L24091-L24103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24091-L24103)

```diff
-                     function sE(mm, xm) {
-                       if (xm) return "ing" === mm ? "not getting to" : "infinitive" === mm ? "not get to" : "didn't get to";
-                       switch (mm) {
-                         case "plural":
-                           return "don't reach";
-                         case "singular":
-                           return "doesn't reach";
-                         case "past":
-                           return "didn't reach";
-                         case "ing":
-                           return "not reaching";
-                         case "infinitive":
-                           return "not reach"
+                       function dy(UU, pU, aU) {
+                         const EU = py(UU);
+                         var cU;
+                         return EU.length > 0 ? null !== (cU = aU.find((UU => EU.some((pU => ay(pU, UU)))))) && void 0 !== cU ? cU : null : 1 === aU.length && Xy.test(pU) ? aU[0] : null
+                       }
+                       const Hy = /\b(?:(are|is|were|was)\s+|(to)\s+)?(drop(?:s|ped|ping)?(?:\s+(?:off|out))?|stop(?:s|ped|ping)?(?:\s+playing)?|quit(?:s|ting)?|leav(?:e|es|ing)|left|giv(?:e|es|ing)\s+up|gave\s+up)\s+(after|at|before|between)\s+/gi,
+                         sy = /^(?:(?:reaching|eating|getting\s+to|getting|hitting|finishing|completing|passing|clearing|they\s+(?:reach|get\s+to|hit|reached|got\s+to)|the|a|an)\s+){0,2}/i,
+                         hy = /\b(?:players|people|kids|ones)\s+(?:who|that)\s+((?:currently|now)\s+)?$/i,
+                         Dy = /\b(quit|quits|leave|leaves|left|stop(?:s|ped)?(?:\s+playing)?|drop(?:s|ped)?\s+(?:off|out)|give\s+up|gives\s+up|gave\s+up)(?:\s+(?:early|here|there|at\s+(?:this|that)\s+(?:step|point)))?(?=\s*(?:[,.;:!?)]|$|(?:and|so|but|because)\b))/gi,
+                         vy = /^[*_]*\s+(?:to|for|until|till|while)\b/i,
+                         Ay = /\b(?:minutes?|mins?|seconds?|sessions?|plays)\b/i,
+                         ny = /\b(?:if|whether|when|fewer|less|prevent|preventing|avoid|reduce|reducing|don't|doesn't|not|never|without|might|may|could|would|will|should|likely|probably|maybe|help|helps|helping|keep|keeps|why)\b/i,
+                         My = /\b(?:the|a|an|this|that|big|bigger|biggest|sharp|steep|main|your|its|largest|huge|first|second|real)\s+(?:\d[\d,.]*%?\s+)?$/i;
+ 
+                       function Ky(UU, pU, aU) {
+                         const EU = aU.toLowerCase().split(/\s+/)[0];
+ ... (17 more added lines; see GitHub link above)
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24107-L24124` → after: `L25775-L25776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25775-L25776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25775-L25776) · [Before (L24107-L24124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24107-L24124)

```diff
-                     function GE(mm, xm) {
-                       return null !== xm.word && null !== mm.number && nE(xm.word, mm) ? `${xm.word} ${mm.number}` : xm.isValue && null !== mm.value ? mm.value : mm.plain
-                     }
-                     const fE = /^\s+and\s+/i;
- 
-                     function hE(mm, xm, Qm) {
-                       const am = fE.exec(mm);
-                       if (null === am) return null;
-                       const Xm = mm.slice(am[0].length),
-                         Om = YE(Xm, xm.to);
-                       if (null !== Om) return {
-                         text: Xm.slice(0, Om.length),
-                         length: am[0].length + Om.length
-                       };
-                       const nm = null === xm.to.number ? null : new RegExp(`^${(0,lO.h)(xm.to.number)}(?![\\w]|\\.\\d)`).exec(Xm);
-                       return null === nm ? null : {
- ... (2 more removed lines; see GitHub link above)
+                       function by(UU, pU) {
+                         return null !== pU.word && null !== UU.number && tJ(pU.word, UU) ? `${pU.word} ${UU.number}` : pU.isValue && null !== UU.value ? UU.value : UU.plain
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24126` → after: `L25778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25778) · [Before (L24126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24126)

```diff
-                     }
+                       const Cy = /^\s+and\s+/i;
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24128-L24133` → after: `L25780-L25793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25780-L25793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25780-L25793) · [Before (L24128-L24133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24128-L24133)

```diff
-                     function UE(mm, xm) {
-                       if (mm.length < 2) return [...mm];
-                       if (xm) {
-                         return 1 === new Set(mm.map((mm => mm.step.to))).size ? [
-                           [...mm].sort(((mm, xm) => xm.lost - mm.lost))[0]
-                         ] : [...mm]
+                       function ry(UU, pU, aU) {
+                         const EU = Cy.exec(UU);
+                         if (null === EU) return null;
+                         const cU = UU.slice(EU[0].length),
+                           XU = yJ(cU, pU.to);
+                         if (null !== XU) return {
+                           text: cU.slice(0, XU.length),
+                           length: EU[0].length + XU.length
+                         };
+                         const dU = null === pU.to.number ? null : new RegExp(`^${(0,kd.j)(pU.to.number)}(?![\\w]|\\.\\d)`).exec(cU);
+                         return null === dU ? null : {
+                           text: by(pU.to, aU),
+                           length: EU[0].length + dU[0].length
+                         }
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24139-L24168` → after: `L25796-L25848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25796-L25848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25796-L25848) · [Before (L24139-L24168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24139-L24168)

```diff
-                     function NE(mm, xm, Qm, am, Xm) {
-                       const Om = [...mm.matchAll(/`[^`\n]*`/g)].map((mm => ({
-                         start: mm.index,
-                         end: mm.index + mm[0].length
-                       })));
-                       let nm = "",
-                         gm = 0;
-                       for (const em of mm.matchAll(JE)) {
-                         var Ym, cm, Km, ym;
-                         const [Fm, bm, Vm, Dm, um] = em, Pm = em.index, tm = Pm + Fm.length;
-                         if (Om.some((mm => Pm < mm.end && tm > mm.start))) continue;
-                         const Jm = MZ(mm, Pm),
-                           Am = /^drop/i.test(Dm) && void 0 === bm && void 0 === Vm && rE.test(mm.slice(0, Pm)),
-                           Zm = void 0 === bm && void 0 === Vm ? ZE.exec(mm.slice(0, Pm)) : null;
-                         if (Am || null === Zm && TE.test(Jm)) continue;
-                         const km = mm.slice(tm),
- ... (14 more removed lines; see GitHub link above)
+                       function Ty(UU, pU) {
+                         if (UU.length < 2) return [...UU];
+                         if (pU) {
+                           return 1 === new Set(UU.map((UU => UU.step.to))).size ? [
+                             [...UU].sort(((UU, pU) => pU.lost - UU.lost))[0]
+                           ] : [...UU]
+                         }
+                         const aU = UU.filter((UU => !UU.step.isBranch));
+                         return 0 === aU.length ? [...UU] : aU
+                       }
+ 
+                       function fy(UU, pU, aU, EU, cU) {
+                         const XU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => ({
+                           start: UU.index,
+                           end: UU.index + UU[0].length
+                         })));
+ ... (37 more added lines; see GitHub link above)
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24172-L24199` → after: `L25852-L25868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25852-L25868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25852-L25868) · [Before (L24172-L24199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24172-L24199)

```diff
-                             return xm
-                           })),
-                           Gm = Xk(mm, Pm),
-                           fm = null !== (Ym = null !== (cm = tE(Gm, Jm, sm)) && void 0 !== cm ? cm : tE(Gm, Jm, UE(sm, Tm))) && void 0 !== Ym ? Ym : rm && 1 === sm.length && 0 === VE(Gm).length ? sm[0] : null;
-                         if (null === fm || KE(fm.step, Qm)) continue;
-                         const {
-                           matched: hm,
-                           betweenEnd: Um
-                         } = dm.find((mm => {
-                           let {
-                             step: xm
-                           } = mm;
-                           return xm === fm
-                         })), Nm = sE(dE(null === bm || void 0 === bm ? void 0 : bm.toLowerCase(), Vm, Dm), am), wm = Pm + Fm.indexOf(Dm) - (null !== (Km = null === Zm || void 0 === Zm || null === (ym = Zm[1]) || void 0 === ym ? void 0 : ym.length) && void 0 !== Km ? Km : 0);
-                         let Im = `${Nm} `,
-                           Em = tm + om.length,
- ... (12 more removed lines; see GitHub link above)
+                             return pU === zU
+                           })), YU = Vy(Ky(null === MU || void 0 === MU ? void 0 : MU.toLowerCase(), KU, VU), EU), NU = CU + nU.indexOf(VU) - (null !== (DU = null === WU || void 0 === WU || null === (vU = WU[1]) || void 0 === vU ? void 0 : vU.length) && void 0 !== DU ? DU : 0);
+                           let LU = `${YU} `,
+                             GU = rU + lU.length,
+                             SU = rU + lU.length + BU.length;
+                           if (null !== uU) LU = `${YU} ${uU.text} after ${RU.slice(0,BU.length)}`, GU = rU + lU.length + BU.length + uU.length, SU = GU;
+                           else if (!FU) {
+                             const UU = qU.slice(0, lU.length + BU.length),
+                               pU = RU.slice(BU.length),
+                               aU = /^\s*,?\s*(?:but\s+)?before\s+(?:(?:reaching|seeing|getting\s+to|hitting)\s+)?/i.exec(pU),
+                               EU = null === aU ? null : yJ(pU.slice(aU[0].length), zU.to);
+                             if (null !== aU && null !== EU) {
+                               LU = `${YU} ${pU.slice(aU[0].length,aU[0].length+EU.length)} after ${UU}`, GU = rU + UU.length + aU[0].length + EU.length, SU = GU
+                             } else {
+                               const UU = by(zU.to, BU);
+                               LU = `${YU} ${/^[a-z][a-z_]*$/.test(UU)&&new RegExp(`\\bthe\\s+${(0,kd.j)(UU)}\\b`,"i").test(xU)?"the ":""}${UU} after `, GU = rU
+ ... (1 more added lines; see GitHub link above)
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24202-L24206` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25876) · [Before (L24202-L24206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24202-L24206)

```diff
-                         const pm = mm.slice(Bm);
-                         oE.test(pm) || (Xm.push({
-                           from: mm.slice(wm, Em),
-                           to: Im
-                         }), nm += mm.slice(gm, wm) + Im, gm = Em)
+                         return qy(dU + UU.slice(HU), pU, aU, EU, cU)
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24208` → after: `L25878-L25886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25878-L25886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25878-L25886) · [Before (L24208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24208)

```diff
-                       return function(mm, xm, Qm, am, Xm) {
+ 
+                       function Wy(UU, pU) {
+                         return pU.filter((pU => {
+                           const aU = (0, od.e)(UU, pU.from.anywhere, GJ).at(-1);
+                           return void 0 !== aU && null !== JJ(aU, pU.from) && /^\s+$/.test(UU.slice(aU.index + aU[0].length)) && /\bat\s+(?:the\s+)?$/i.test(UU.slice(0, aU.index))
+                         }))
+                       }
+ 
+                       function qy(UU, pU, aU, EU, cU) {
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24225` → after: `L25903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25903) · [Before (L24225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24225)

```diff
-                             Zm = null === tm ? tE(Dm, Pm, Jm) : null !== (Ym = xm.find((mm => Am.some((xm => uE(xm, mm)))))) && void 0 !== Ym ? Ym : null;
+                             WU = null === rU ? dy(VU, CU, TU) : null !== (sU = pU.find((UU => fU.some((pU => cy(pU, UU)))))) && void 0 !== sU ? sU : null;
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24228-L24230` → after: `L25906-L25908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25906-L25908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25906-L25908) · [Before (L24228-L24230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24228-L24230)

```diff
-                             om = /[_:]/.test(Zm.to.plain) ? `\`${Zm.step.to}\`` : Zm.to.plain,
-                             Sm = `${sE(dE(void 0,void 0,Fm),am)} ${null===km?om:GE(Zm.to,km)}`,
-                             Tm = bm - (null !== (cm = null === tm || void 0 === tm || null === (Km = tm[1]) || void 0 === Km ? void 0 : Km.length) && void 0 !== cm ? cm : 0);
+                             lU = /[_:]/.test(WU.to.plain) ? `\`${WU.step.to}\`` : WU.to.plain,
+                             RU = `${Vy(Ky(void 0,void 0,nU),EU)} ${null===qU?lU:by(WU.to,qU)}`,
+                             FU = MU - (null !== (hU = null === rU || void 0 === rU || null === (DU = rU[1]) || void 0 === DU ? void 0 : DU.length) && void 0 !== hU ? hU : 0);
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24237-L24238` → after: `L25915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25915) · [Before (L24237-L24238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24237-L24238)

```diff
-                       }(nm + mm.slice(gm), xm, Qm, am, Xm)
-                     }
+                       }
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24240-L24279` → after: `L25917-L25927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25917-L25927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25917-L25927) · [Before (L24240-L24279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24240-L24279)

```diff
-                     function wE(mm, xm) {
-                       return xm.filter((xm => {
-                         const Qm = (0, MO.e)(mm, xm.from.anywhere, mE).at(-1);
-                         return void 0 !== Qm && null !== gE(Qm, xm.from) && /^\s+$/.test(mm.slice(Qm.index + Qm[0].length)) && /\bat\s+(?:the\s+)?$/i.test(mm.slice(0, Qm.index))
-                       }))
-                     }
-                     const IE = 15,
-                       EE = /\b(?:only|just|stop|stops|stopped|drop|drops|dropped|dropping|drop-off|dropoff|leave|leaves|left|leaving|quit|quits|lose|loses|lost|losing|loss|give up|gives up|gave up|don't reach|doesn't reach|didn't reach|not reaching|never reach|fail|fails|stall|st … [truncated]
-                       BE = 4e3;
- 
-                     function pE(mm, xm) {
-                       if (null === xm || mm.length > BE) return [];
-                       const Qm = cE(xm.flowSteps.filter((mm => mm.isBranch)));
-                       if (0 === Qm.length || !EE.test(mm)) return [];
-                       const am = [];
-                       let Xm = 0;
- ... (24 more removed lines; see GitHub link above)
+                       function ly(UU, pU, aU) {
+                         const EU = null === pU ? [] : oJ([...pU.flowSteps, ...pU.progressSteps]);
+                         if (null === pU || 0 === EU.length) return {
+                           markdown: UU,
+                           repairs: []
+                         };
+                         const cU = [],
+                           XU = ar(UU, (UU => fy(UU, EU, pU, aU, cU)));
+                         return {
+                           markdown: 0 === cU.length ? UU : XU,
+                           repairs: cU
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24282-L24295` → after: `L25930-L25932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25930-L25932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25930-L25932) · [Before (L24282-L24295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24282-L24295)

```diff
-                       return am
-                     }
-                     const lE = 60,
-                       ME = 50,
-                       iE = /\b(?:clear(?:ed)?|complete[ds]?|over|survived|ended|beat|won)\b/i,
-                       WE = String.raw`(?:a\s+player\s+|players\s+|they\s+|someone\s+)`,
-                       jE = String.raw`(?!\s*(?:\+|[-–]\s*\d|to\s+\d))`;
- 
-                     function qE(mm) {
-                       if (mm.length <= ME) return mm;
-                       const xm = (0, lO.n)(mm, ME - 1),
-                         Qm = xm.lastIndexOf(" ");
-                       return `${(Qm>ME/2?xm.slice(0,Qm):xm).replace(/[\s,.;:!?-]+$/,"")}\u2026`
-                     }
+                       const Ry = 15,
+                         Fy = /\b(?:only|just|stop|stops|stopped|drop|drops|dropped|dropping|drop-off|dropoff|leave|leaves|left|leaving|quit|quits|lose|loses|lost|losing|loss|give up|gives up|gave up|don't reach|doesn't reach|didn't reach|not reaching|never reach|fail|fails|stall| … [truncated]
+                         Py = 4e3;
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24297-L24381` → after: `L25934-L25972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25934-L25972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25934-L25972) · [Before (L24297-L24381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24297-L24381)

```diff
-                     function zE(mm) {
-                       return mm.split(">").map((mm => mm.trim()))
-                     }
-                     const LE = [{
-                       kind: "join",
-                       noun: "welcome",
-                       numberWord: null,
-                       isMessage: mm => "onPlayerJoin" === zE(mm.where)[0],
-                       ideaPlace: null,
-                       mention: null
-                     }, {
-                       kind: "wave",
-                       noun: "wave",
-                       numberWord: "wave",
-                       isMessage: mm => {
-                         let {
- ... (69 more removed lines; see GitHub link above)
+                       function Iy(UU, pU) {
+                         if (null === pU || UU.length > Py) return [];
+                         const aU = oJ(pU.flowSteps.filter((UU => UU.isBranch)));
+                         if (0 === aU.length || !Fy.test(UU)) return [];
+                         const EU = [];
+                         let cU = 0;
+                         for (const XU of UU.matchAll(/[.!?](?=\s|\*|_|$)|\n|$/g)) {
+                           const dU = XU.index + XU[0].length,
+                             HU = UU.slice(cU, dU);
+                           cU = dU;
+                           const sU = HU.replace(/\[\[[^\]\n]*\]\]|`[^`\n]*`/g, " ");
+                           if (!Fy.test(sU)) continue;
+                           const hU = py(HU);
+                           for (const cU of aU) {
+                             const aU = kJ(HU, cU.from),
+                               XU = null === aU ? null : kJ(HU, cU.to),
+ ... (23 more added lines; see GitHub link above)
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24383-L24385` → after: `L25974-L26093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR25974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L25974-L26093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L25974-L26093) · [Before (L24383-L24385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24383-L24385)

```diff
-                     function CE(mm) {
-                       return mm.map((mm => "literal" in mm ? mm.literal : "\u2026")).join("")
-                     }
+                       function Yy(UU) {
+                         if (UU.length <= xy) return UU;
+                         const pU = (0, kd.o)(UU, xy - 1),
+                           aU = pU.lastIndexOf(" ");
+                         return `${(aU>xy/2?pU.slice(0,aU):pU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       }
+ 
+                       function Ny(UU) {
+                         return UU.split(">").map((UU => UU.trim()))
+                       }
+                       const Ly = [{
+                         kind: "join",
+                         noun: "welcome",
+                         numberWord: null,
+                         isMessage: UU => "onPlayerJoin" === Ny(UU.where)[0],
+                         ideaPlace: null,
+ ... (104 more added lines; see GitHub link above)
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24387-L24390` → after: `L26095-L26097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26095-L26097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26095-L26097) · [Before (L24387-L24390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24387-L24390)

```diff
-                     function RE(mm) {
-                       const xm = (0, NK.o)(mm);
-                       return /[|&?=<>!,]/.test(xm) ? `(${xm})` : xm
-                     }
+                       function iy(UU) {
+                         return UU.map((UU => "literal" in UU ? UU.literal : "\u2026")).join("")
+                       }
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24392-L24396` → after: `L26099-L26108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26099-L26108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26099-L26108) · [Before (L24392-L24396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24392-L24396)

```diff
-                     function HE(mm) {
-                       var xm, Qm, am, Xm;
-                       const Om = (0, NK.o)(mm);
-                       return null !== (xm = null !== (Qm = null === (am = /^(.+)\.toString\(\)$/.exec(Om)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : null === (Xm = /^String\((.+)\)$/.exec(Om)) || void 0 === Xm ? void 0 : Xm[1]) && void 0 !== xm ? xm : mm
-                     }
+                       function jy(UU, pU) {
+                         const aU = [];
+                         for (const EU of UU) {
+                           const UU = aU[aU.length - 1];
+                           "literal" in EU && void 0 !== UU && "literal" in UU ? aU[aU.length - 1] = {
+                             literal: UU.literal + EU.literal
+                           } : aU.push(EU)
+                         }
+                         return aU.map((UU => "literal" in UU ? (0, kd.P)(UU.literal, pU) : UU.code)).join(" + ")
+                       }
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24398-L24400` → after: `L26110-L26113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26110-L26113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26110-L26113) · [Before (L24398-L24400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24398-L24400)

```diff
-                     function mB(mm) {
-                       return (0, NK.o)(mm).replace(/\s+/g, "")
-                     }
+                       function ey(UU) {
+                         const pU = (0, Qn.l)(UU);
+                         return /[|&?=<>!,]/.test(pU) ? `(${pU})` : pU
+                       }
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24402-L24408` → after: `L26115-L26119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26115-L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26115-L26119) · [Before (L24402-L24408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24402-L24408)

```diff
-                     function xB(mm, xm) {
-                       const Qm = mm.findIndex(((Qm, am) => {
-                         const Xm = mm[am + 1];
-                         return "literal" in Qm && new RegExp(String.raw`\b${xm}\s*[:#]?\s*$`, "i").test(Qm.literal) && void 0 !== Xm && "code" in Xm
-                       }));
-                       return -1 === Qm ? -1 : Qm + 1
-                     }
+                       function Qy(UU) {
+                         var pU, aU, EU, cU;
+                         const XU = (0, Qn.l)(UU);
+                         return null !== (pU = null !== (aU = null === (EU = /^(.+)\.toString\(\)$/.exec(XU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : null === (cU = /^String\((.+)\)$/.exec(XU)) || void 0 === cU ? void 0 : cU[1]) && void 0 !== pU ? pU : UU
+                       }
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24410-L24414` → after: `L26121-L26135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26121-L26135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26121-L26135) · [Before (L24410-L24414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24410-L24414)

```diff
-                     function QB(mm, xm, Qm) {
-                       return mm.map(((mm, am) => am === xm ? {
-                         literal: Qm
-                       } : mm))
-                     }
+                       function ty(UU, pU) {
+                         let aU = 0,
+                           EU = null;
+                         for (let cU = pU; cU < UU.length; cU++) {
+                           const pU = UU[cU];
+                           if (null !== EU) "\\" === pU ? cU++ : pU === EU && (EU = null);
+                           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+                           else if ("([{".includes(pU)) aU++;
+                           else if (")]}".includes(pU)) {
+                             if (0 === aU) return cU;
+                             aU--
+                           }
+                         }
+                         return -1
+                       }
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24416-L24435` → after: `L26137-L26139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26137-L26139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26137-L26139) · [Before (L24416-L24435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24416-L24435)

```diff
-                     function aB(mm, xm, Qm, am) {
-                       const Xm = CE((null === Qm || -1 === xm ? mm.parts : QB(mm.parts, xm, Qm)).map((mm => {
-                         var xm;
-                         const Qm = "code" in mm ? null === (xm = am.constants.find((xm => {
-                           let {
-                             name: Qm,
-                             declaredWith: am
-                           } = xm;
-                           return Qm === mm.code && ("const" === am || /^[A-Z][A-Z0-9_]*$/.test(Qm))
-                         }))) || void 0 === xm ? void 0 : xm.value : void 0;
-                         return void 0 !== Qm && /^\d+(?:\.\d+)?$/.test(Qm) ? {
-                           literal: Qm
-                         } : mm
-                       })));
-                       if (aN(Xm) && /\p{L}{2}/u.test(Xm)) return `"${qE(Xm)}"`;
-                       const Om = mm.line.slice(mm.start, mm.end);
- ... (4 more removed lines; see GitHub link above)
+                       function Jy(UU) {
+                         return (0, Qn.l)(UU).replace(/\s+/g, "")
+                       }
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24437-L24481` → after: `L26141-L26151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26141-L26151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26141-L26151) · [Before (L24437-L24481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24437-L24481)

```diff
-                     function XB(mm, xm, Qm) {
-                       var am;
-                       const Xm = (null !== (am = mm.messages) && void 0 !== am ? am : []).filter((mm => xm.isMessage(mm) && (null === Qm || zE(mm.where).includes(Qm)))),
-                         Om = 1 === Xm.length ? function(mm) {
-                           var xm, Qm;
-                           const am = mm.line,
-                             Xm = void 0 === am || am.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(am),
-                             Om = null === Xm ? null : (0, bJ.u)(am, Xm[0].length);
-                           if (null === Xm || null === Om) return null;
-                           const nm = Om.flatMap((xm => {
-                             var Qm;
-                             const am = /^\[\s*(.*?)\s*\]$/.exec(xm),
-                               Xm = function(mm) {
-                                 var xm, Qm;
-                                 return null !== (xm = null === (Qm = function(mm) {
-                                   const xm = [];
- ... (29 more removed lines; see GitHub link above)
+                       function yy(UU) {
+                         var pU, aU;
+                         const EU = UU.line,
+                           cU = void 0 === EU || EU.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(EU),
+                           XU = null === cU ? null : (0, CR.z)(EU, cU[0].length);
+                         if (null === cU || null === XU) return null;
+                         const dU = XU.flatMap((pU => {
+                           var aU;
+                           const EU = /^\[\s*(.*?)\s*\]$/.exec(pU),
+                             cU = Sy(null !== (aU = null === EU || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : pU);
+                           return null !== cU && iy(cU) === UU.text ? [{
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24484-L24498` → after: `L26154-L26171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26154-L26171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26154-L26171) · [Before (L24484-L24498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24484-L24498)

```diff
-                             isList: cm
-                           } = nm[0], Km = am.indexOf(gm, Xm[0].length), ym = null !== (xm = null === (Qm = /["']/.exec(gm)) || void 0 === Qm ? void 0 : Qm[0]) && void 0 !== xm ? xm : '"';
-                           return {
-                             line: am,
-                             start: Km,
-                             end: Km + gm.length,
-                             parts: Ym,
-                             quote: ym,
-                             isList: cm,
-                             isMiddle: /sendFlyingMiddleMessage|fly|middle|title/i.test(Xm[1])
-                           }
-                         }(Xm[0]) : null;
-                       return null === Om ? null : {
-                         message: Xm[0],
-                         read: Om
+                             isList: null !== EU
+                           }] : []
+                         }));
+                         if (1 !== dU.length) return null;
+                         const {
+                           arg: HU,
+                           parts: sU,
+                           isList: hU
+                         } = dU[0], DU = EU.indexOf(HU, cU[0].length), vU = null !== (pU = null === (aU = /["']/.exec(HU)) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : '"';
+                         return {
+                           line: EU,
+                           start: DU,
+                           end: DU + HU.length,
+                           parts: sU,
+                           quote: vU,
+                           isList: hU,
+ ... (2 more added lines; see GitHub link above)
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24502-L24539` → after: `L26174-L26177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26174-L26177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26174-L26177) · [Before (L24502-L24539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24502-L24539)

```diff
-                     function OB(mm) {
-                       var xm;
-                       return new Set([...mm.callbacks, ...null !== (xm = mm.functions) && void 0 !== xm ? xm : []].map((mm => {
-                         let {
-                           name: xm
-                         } = mm;
-                         return xm
-                       })))
-                     }
-                     const nB = /^(?:add|send|show|display|put|broadcast|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:[\w-]+\s+){0,3}?)(?:message|tip|hint|warning|reminder)\s+/i,
-                       gB = /^(?:right\s+)?(?:in|inside|from)\s+(?:the\s+|your\s+)?(?:existing\s+)?`?([A-Za-z_$][\w$]*(?:\s*>\s*[A-Za-z_$][\w$]*)?)`?(?:\s*\([^)]*\))?(?:\s+(?:callback|function|handler|loop|logic|code))?(?!\w)\s*/i,
-                       YB = /\b(?:after\s+\d+\s+(?:seconds?|minutes?)|(?:seconds?|minutes?)\s+(?:after|before|later)|later|if\s+(?:they|the\s+player|players)\s+(?:hasn't|haven't|has\s+not|have\s+not|didn't|don't)|every\s+\d)/i;
- 
-                     function vB(mm, xm) {
-                       var Qm;
-                       const am = aw(mm),
- ... (22 more removed lines; see GitHub link above)
+                       function ky(UU, pU) {
+                         const aU = UU.findIndex(((aU, EU) => {
+                           const cU = UU[EU + 1];
+                           return "literal" in aU && new RegExp(String.raw`\b${pU}\s*[:#]?\s*$`, "i").test(aU.literal) && void 0 !== cU && "code" in cU
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24541-L24718` → after: `L26179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26179) · [Before (L24541-L24718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24541-L24718)

```diff
-                         if (1 !== am.length || null !== gm) break;
-                         gm = {
-                           moment: am[0].moment,
-                           number: am[0].number
-                         }, nm = nm.slice(am[0].length).replace(/^,\s*/, "")
-                       }
-                       const cm = null === gm ? null : mw(nm),
-                         Km = null === gm ? null : XB(xm, gm.moment, Ym);
-                       if (null === gm || null === cm || null === Km || /\bapi\.\w|\b(?:sendMessage|broadcastMessage|sendFlyingMiddleMessage)\b/.test(cm.after)) return null;
-                       const {
-                         moment: ym,
-                         number: em
-                       } = gm, Fm = null === ym.numberWord ? -1 : xB(Km.read.parts, ym.numberWord), bm = aB(Km.read, Fm, em, xm);
-                       if (null === bm) return null;
-                       const Vm = null === em ? "" : `at ${ym.numberWord} ${em} `,
-                         Dm = `hange your ${ym.noun} message (${bm}) so ${Vm}it also ${cm.verb} ${cm.after}`;
- ... (162 more removed lines; see GitHub link above)
+                         return -1 === aU ? -1 : aU + 1
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24722-L24734` → after: `L26182-L26186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26182-L26186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26182-L26186) · [Before (L24722-L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24722-L24734)

```diff
-                     function DB(mm, xm) {
-                       var Qm;
-                       const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.messages) && void 0 !== Qm ? Qm : [];
-                       if (0 === am.length) return mm;
-                       const Xm = am.flatMap((mm => [...mm.text.split("\u2026"), qE(mm.text).replace(/\u2026$/, "")].map((mm => mm.trim())).filter((mm => mm.length >= 4))));
-                       return [...am.flatMap((mm => {
-                         let {
-                           line: xm
-                         } = mm;
-                         return void 0 !== xm && xm.length >= 4 ? [xm] : []
-                       })), ...Xm.filter((mm => /\S\s+\S/.test(mm)))].sort(((mm, xm) => xm.length - mm.length)).reduce(((mm, xm) => mm.split(xm).join(" ")), mm).replace(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g, (mm => Xm.some((xm => mm.includes(xm))) ? " " : mm))
-                     }
-                     const uB = /\[\[[^\]\n]*\]\]|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|\b(?:Session Dropoff|Sessions Per Player|Average Session Length)\b/g;
+                       function oy(UU, pU, aU) {
+                         return UU.map(((UU, EU) => EU === pU ? {
+                           literal: aU
+                         } : UU))
+                       }
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24736-L24780` → after: `L26188-L26199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26188-L26199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26188-L26199) · [Before (L24736-L24780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24736-L24780)

```diff
-                     function PB(mm, xm) {
-                       return mm.length > 1 && mm === mm.toUpperCase() ? xm.toUpperCase() : /^[A-Z]/.test(mm) ? xm[0].toUpperCase() + xm.slice(1) : xm
-                     }
-                     const tB = /\b(?:come|comes|coming|came) back\b|\breturn\w*\b|\bplay(?:ed|s)? again\b|\bper player\b|\btimes\b/i;
- 
-                     function JB(mm, xm, Qm) {
-                       return mm.replace(/\b(?:play )?(sessions?)\b|\b(?:(your|the|player|players')\s+)?(retention)(\s+rates?)?\b/gi, ((mm, am, Xm, Om, nm, gm) => {
-                         if (void 0 !== am) return PB(mm, am.toLowerCase().endsWith("s") ? "plays" : "play");
-                         const Ym = tB.test(function(mm, xm) {
-                           const Qm = Math.max(mm.lastIndexOf(". ", xm), mm.lastIndexOf("! ", xm), mm.lastIndexOf("? ", xm)),
-                             am = mm.slice(xm).search(/[.!?](?:\s|$)/);
-                           return mm.slice(-1 === Qm ? 0 : Qm + 2, -1 === am ? mm.length : xm + am + 1)
-                         }(Qm, xm + gm));
-                         return PB(null !== Xm && void 0 !== Xm ? Xm : Om, void 0 === nm ? Ym ? "players coming back" : "keeping players" : Ym ? "how many players come back" : "how many players stay")
-                       }))
-                     }
- ... (29 more removed lines; see GitHub link above)
+                       function gy(UU, pU) {
+                         const aU = UU[UU.length - 1];
+                         if (void 0 !== aU && "literal" in aU) {
+                           const EU = aU.literal.trimEnd();
+                           return [...UU.slice(0, -1), {
+                             literal: `${EU}${/[.!?]$/.test(EU)||""===EU?" ":". "}${pU}`
+                           }]
+                         }
+                         return [...UU, {
+                           literal: `. ${pU}`
+                         }]
+                       }
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24782-L24800` → after: `L26201-L26202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26201-L26202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26201-L26202) · [Before (L24782-L24800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24782-L24800)

```diff
-                     function oB(mm, xm) {
-                       var Qm, am, Xm;
-                       const {
-                         worldCode: Om,
-                         checkData: nm,
-                         ageBand: gm,
-                         numberFacts: Ym,
-                         checkedNumbers: cm,
-                         nextChangeTarget: Km,
-                         journey: ym,
-                         dataFacts: em,
-                         moreDataFacts: Fm
-                       } = xm, bm = Vc(Om), Vm = Gc(Om, bm), Dm = fc(Iv(Om), Vm), um = fc(function(mm) {
-                         const xm = Iv(mm);
-                         if (null === mm || void 0 === mm || null === xm) return null;
-                         const Qm = new Map,
- ... (3 more removed lines; see GitHub link above)
+                       function my(UU, pU, aU, EU) {
+                         const cU = iy((null === aU || -1 === pU ? UU.parts : oy(UU.parts, pU, aU)).map((UU => {
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24802-L24922` → after: `L26204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26204) · [Before (L24802-L24922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24802-L24922)

```diff
-                           Xm.set(Km.name, (null !== (Om = Xm.get(Km.name)) && void 0 !== Om ? Om : 0) + 1)
-                         }
-                         for (const Km of mm.constants) {
-                           var nm, gm, Ym, cm;
-                           if (Xm.get(Km.name) > 1) continue;
-                           const mm = (0, ov.r)(Km.value),
-                             Om = xm.get(Km.name),
-                             ym = (0, lO.x)(Km.name),
-                             em = null !== (nm = Km.usedIn) && void 0 !== nm ? nm : "",
-                             Fm = void 0 === Om ? null : null !== (gm = Qc(Om)) && void 0 !== gm ? gm : null;
-                           let bm = Fm;
-                           if (null === bm && null !== mm && (bm = WS(Km.name, em, mm, ym)), null === bm) continue;
-                           const Vm = iS(ym);
-                           null === Vm || "longer" !== bm && "wait" !== bm || (bm = Vm.isOn ? "hazardOn" : "hazardOff");
-                           const Dm = {
-                             name: Km.name,
- ... (105 more removed lines; see GitHub link above)
+                           const aU = "code" in UU ? null === (pU = EU.constants.find((pU => {
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24925-L24947` → after: `L26207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26207) · [Before (L24925-L24947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24925-L24947)

```diff
-                               value: Qm
-                             } = mm;
-                             return `${xm} ${Qm}`
-                           })), ...(null !== (Qm = xm.calls) && void 0 !== Qm ? Qm : []).flatMap((mm => {
-                             let {
-                               strings: xm
-                             } = mm;
-                             return xm
-                           })), ...(null !== (am = xm.messages) && void 0 !== am ? am : []).map((mm => {
-                             let {
-                               text: xm
-                             } = mm;
-                             return xm
-                           })), ...xm.playerText, ...xm.events.flatMap((mm => {
-                             let {
-                               eventType: xm,
- ... (7 more removed lines; see GitHub link above)
+                               declaredWith: EU
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24949-L24954` → after: `L26209-L26226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26209-L26226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26209-L26226) · [Before (L24949-L24954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24949-L24954)

```diff
-                             return xm
-                           }))]).join("\n"),
-                           nm = Om.replace(/([a-z\d])([A-Z])/g, "$1 $2");
-                         return {
-                           text: `${mm.gameText}\n${Om.toLowerCase()}${nm===Om?"":`\n${nm.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
-                           gameName: WJ(mm.gameText)
+                             return aU === UU.code && ("const" === EU || /^[A-Z][A-Z0-9_]*$/.test(aU))
+                           }))) || void 0 === pU ? void 0 : pU.value : void 0;
+                           return void 0 !== aU && /^\d+(?:\.\d+)?$/.test(aU) ? {
+                             literal: aU
+                           } : UU
+                         })));
+                         if (be(cU) && /\p{L}{2}/u.test(cU)) return `"${Yy(cU)}"`;
+                         const XU = UU.line.slice(UU.start, UU.end);
+                         return XU.length <= Zy && !/[`\n]/.test(XU) && !Ve(XU) ? `\`${XU}\`` : null
+                       }
+ 
+                       function wy(UU, pU, aU) {
+                         var EU;
+                         const cU = (null !== (EU = UU.messages) && void 0 !== EU ? EU : []).filter((UU => pU.isMessage(UU) && (null === aU || Ny(UU.where).includes(aU)))),
+                           XU = 1 === cU.length ? yy(cU[0]) : null;
+                         return null === XU ? null : {
+ ... (2 more added lines; see GitHub link above)
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24956-L24976` → after: `L26228-L26258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26228-L26258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26228-L26258) · [Before (L24956-L24976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24956-L24976)

```diff
-                       }(Jm, Om), Tm = Am.markdown, rm = null === Ym ? Tm : Lf(Tm, Ym, km, "young" === gm, Zm).markdown, dm = om ? Ok(rm, (sm = nm, null === sm ? [] : [...sm.flowSteps, ...sm.progressSteps].flatMap((mm => {
-                         const xm = mm.fromPlayers - mm.toPlayers;
-                         return xm > 0 ? [{
-                           from: NZ(mm.from),
-                           to: NZ(mm.to),
-                           lost: xm,
-                           lostShare: 100 - mm.share
-                         }] : []
-                       }))), Ym, Om).markdown : rm;
-                       var sm;
-                       const Gm = function(mm, xm, Qm) {
-                           const am = null === xm ? [] : cE([...xm.flowSteps, ...xm.progressSteps]);
-                           if (null === xm || 0 === am.length) return {
-                             markdown: mm,
-                             repairs: []
-                           };
- ... (5 more removed lines; see GitHub link above)
+                       }
+ 
+                       function Oy(UU) {
+                         var pU;
+                         return new Set([...UU.callbacks, ...null !== (pU = UU.functions) && void 0 !== pU ? pU : []].map((UU => {
+                           let {
+                             name: pU
+                           } = UU;
+                           return pU
+                         })))
+                       }
+                       const Uk = /^(?:add|send|show|display|put|broadcast|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:[\w-]+\s+){0,3}?)(?:message|tip|hint|warning|reminder)\s+/i,
+                         pk = /^(?:right\s+)?(?:in|inside|from)\s+(?:the\s+|your\s+)?(?:existing\s+)?`?([A-Za-z_$][\w$]*(?:\s*>\s*[A-Za-z_$][\w$]*)?)`?(?:\s*\([^)]*\))?(?:\s+(?:callback|function|handler|loop|logic|code))?(?!\w)\s*/i,
+                         ak = /\b(?:after\s+\d+\s+(?:seconds?|minutes?)|(?:seconds?|minutes?)\s+(?:after|before|later)|later|if\s+(?:they|the\s+player|players)\s+(?:hasn't|haven't|has\s+not|have\s+not|didn't|don't)|every\s+\d)/i;
+ 
+                       function Ek(UU, pU) {
+ ... (15 more added lines; see GitHub link above)
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L24978-L25005` → after: `L26260-L26357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26260-L26357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26260-L26357) · [Before (L24978-L25005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L24978-L25005)

```diff
-                         }(dm, nm, "young" === gm).markdown,
-                         fm = function(mm, xm) {
-                           if (null === xm) return {
-                             markdown: mm,
-                             turned: 0
-                           };
-                           const Qm = new Map([...xm].filter((mm => {
-                             let [, xm] = mm;
-                             return qh(xm)
-                           })));
-                           if (0 === Qm.size) return {
-                             markdown: mm,
-                             turned: 0
-                           };
-                           const am = mm.split("\n").map((mm => mU(mm, Qm)));
-                           if (am.every((mm => 0 === mm.length)) || am.some((mm => mm.length > 1))) return {
- ... (12 more removed lines; see GitHub link above)
+                           const EU = Ly.flatMap((UU => {
+                             var pU, aU, EU;
+                             const cU = null !== (pU = null === (aU = UU.ideaPlace) || void 0 === aU ? void 0 : aU.exec(dU)) && void 0 !== pU ? pU : null;
+                             return null === cU ? [] : [{
+                               moment: UU,
+                               number: null !== (EU = cU[1]) && void 0 !== EU ? EU : null,
+                               length: cU[0].length
+                             }]
+                           }));
+                           if (1 !== EU.length || null !== HU) break;
+                           HU = {
+                             moment: EU[0].moment,
+                             number: EU[0].number
+                           }, dU = dU.slice(EU[0].length).replace(/^,\s*/, "")
+                         }
+                         const hU = null === HU ? null : qQ(dU),
+ ... (82 more added lines; see GitHub link above)
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25007` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26359) · [Before (L25007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25007)

```diff
-                               change: xm
+                               moment: pU
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25009-L25060` → after: `L26361-L26500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26361-L26500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26361-L26500) · [Before (L25009-L25060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25009-L25060)

```diff
-                             return {
-                               change: xm,
-                               max: null,
-                               isPositive: !0
-                             }
-                           }))));
-                           return 0 === Xm.turns.size ? {
-                             markdown: mm,
-                             turned: 0
-                           } : {
-                             markdown: Xm.markdown,
-                             turned: Xm.turns.size
-                           }
-                         }(RU(qw(Gm, Om).markdown, Om).markdown, um).markdown,
-                         hm = FT(fm, um),
-                         Um = "young" === gm ? function(mm) {
- ... (36 more removed lines; see GitHub link above)
+                             return "join" !== pU.kind
+                           })) : bU;
+                         if (1 !== CU.length || 1 !== CU[0].count) return null;
+                         const rU = CU[0].moment,
+                           TU = wy(pU, rU, KU);
+                         if (null === TU || TU.read.isMiddle !== MU.isMiddle || !vk(MU, TU.read, Ny(TU.message.where)[0], pU) || (0, CR.e)(MU.words, TU.message.text)) return null;
+                         const fU = null === rU.numberWord ? -1 : ky(TU.read.parts, rU.numberWord),
+                           WU = -1 === fU ? null : TU.read.parts[fU],
+                           qU = null !== WU && "code" in WU ? WU.code : null,
+                           lU = null === MU.condition ? null : /^\s*(.+?)\s*===?\s*(\d{1,3})\s*$/.exec(MU.condition),
+                           RU = null !== rU.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${rU.numberWord}s?\b`, "i").test(VU),
+                           FU = null === rU.numberWord || RU ? new Set : new Set((0, kd.r)(VU).filter((UU => !/\d\s*%/.test(UU))).flatMap((UU => [...UU.matchAll(new RegExp(String.raw`\b${rU.numberWord}\s*:?\s*(\d{1,3})\b${uy}`, "gi"))].map((UU => UU[1])))));
+                         if (null !== MU.condition && (null === lU || null === qU || Jy(lU[1]) !== Jy(qU))) return null;
+                         const PU = null !== (aU = null === lU || void 0 === lU ? void 0 : lU[2]) && void 0 !== aU ? aU : 1 === FU.size ? [...FU][0] : null;
+                         if (FU.size > 1 || null !== PU && (null === qU || MU.others.length > 0)) return null;
+                         const IU = my(TU.read, fU, PU, pU);
+ ... (124 more added lines; see GitHub link above)
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25062-L25072` → after: `L26502-L26506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26502-L26506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26502-L26506) · [Before (L25062-L25072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25062-L25072)

```diff
-                                 to: xA(mm)
-                               })
-                             }
-                           let Xm = mm;
-                           for (const {
-                               from: Om,
-                               to: nm
-                             }
-                             of Qm) Xm = (0, MO.v)(Xm, new RegExp(`(${(0,lO.h)(Om)})(?![\\w-])`, "gi"), (0, MO.k)("\\w-"), (mm => {
-                             let [xm] = mm;
-                             return /^T/.test(xm) ? `T${nm.slice(1)}` : nm
+                                 to: dU
+                               }), aU += dU
+                             };
+                             for (const pU of UU.matchAll(Kk)) cU(pU.index), aU += pU[0], EU = pU.index + pU[0].length;
+                             return cU(UU.length), aU
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25075-L25144` → after: `L26574-L26576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26574-L26576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26574-L26576) · [Before (L25075-L25144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25075-L25144)

```diff
-                             markdown: Xm,
-                             swaps: Qm
-                           }
-                         }(Um, Sm).markdown : Um,
-                         wm = [...null !== em && void 0 !== em ? em : [], ...null !== Fm && void 0 !== Fm ? Fm : []].flatMap((mm => "deaths" === mm.kind ? [mm.square] : [])),
-                         Im = HI(Nm, Om, Jm, wm, tm),
-                         Em = function(mm, xm) {
-                           if (null === xm || void 0 === xm || mm.length > lO.s) return {
-                             markdown: mm,
-                             RK: []
-                           };
-                           const Qm = mm.split("\n"),
-                             am = [],
-                             Xm = Uw(Qm, xm);
-                           null !== Xm && am.push(Xm);
-                           const Om = cV(Qm),
- ... (54 more removed lines; see GitHub link above)
+                             ...EU,
+                             markdown: hU.markdown,
+                             repairs: [...EU.repairs, ...sU.repairs, ...hU.repairs]
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25146-L25216` → after: `L26578-L26610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26578-L26610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26578-L26610) · [Before (L25146-L25216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25146-L25216)

```diff
-                         }(Em, Om, null !== (Xm = null === Sm || void 0 === Sm ? void 0 : Sm.text) && void 0 !== Xm ? Xm : null, Bm).markdown,
-                         lm = (mm => {
-                           const xm = function(mm, xm) {
-                               var Qm;
-                               if (null === xm || void 0 === xm || mm.length > lO.s || 0 === (null !== (Qm = xm.messages) && void 0 !== Qm ? Qm : []).length) return {
-                                 markdown: mm,
-                                 upgrades: []
-                               };
-                               const am = mm.split("\n"),
-                                 Xm = [],
-                                 Om = VB(am, xm);
-                               null !== Om && Xm.push(Om);
-                               const nm = cV(am),
-                                 gm = null === nm ? -1 : am.findIndex(((mm, xm) => xm > nm.start && xm < nm.end && eY.test(mm))),
-                                 Ym = null === nm ? -1 : -1 === gm ? nm.end : gm;
-                               let cm = !1,
- ... (55 more removed lines; see GitHub link above)
+                         })(), WU = (() => {
+                           if (null === hU) return null;
+                           const UU = [...(null !== vU && void 0 !== vU ? vU : []).flatMap((UU => [UU.reason, UU.typical])), ...fU.repairs.map((UU => UU.to))];
+                           return sC(hU, null === DU ? UU : [DU.change, ...UU])
+                         })(), qU = new Set((null !== vU && void 0 !== vU ? vU : []).flatMap((UU => "good" === UU.verdict ? [UU.key] : []))), lU = RV(HU), RU = wR(TU, XU), FU = fU.markdown, PU = null === sU ? FU : ZS(FU, sU, qU, "young" === HU, WU).markdown, IU = lU ? GI(PU, (ZU = … [truncated]
+                           const pU = UU.fromPlayers - UU.toPlayers;
+                           return pU > 0 ? [{
+                             from: nI(UU.from),
+                             to: nI(UU.to),
+                             lost: pU,
+                             lostShare: 100 - UU.share
+                           }] : []
+                         }))), sU, XU).markdown : PU;
+                         var ZU;
+                         const xU = CB(Xj(De(Wt(ly(IU, dU, "young" === HU).markdown, XU).markdown, XU).markdown, bU).markdown, bU),
+                           zU = "young" === HU ? Tk(xU.markdown).markdown : xU.markdown,
+ ... (17 more added lines; see GitHub link above)
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25219-L25264` → after: `L26613-L26624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26613-L26624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26613-L26624) · [Before (L25219-L25264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25219-L25264)

```diff
-                               }
-                             }(xm.markdown),
-                             am = null === Qm ? null : ah(Qm).layout,
-                             Xm = null === am || null === Om ? am : {
-                               ...am,
-                               sections: am.sections.flatMap((mm => {
-                                 if ("trackNext" === mm.key) return [mm];
-                                 const xm = function(mm, xm) {
-                                   if (null === xm || void 0 === xm) return {
-                                     markdown: mm,
-                                     hidden: []
-                                   };
-                                   const Qm = mm.split("\n"),
-                                     am = [];
-                                   let Xm = !1;
-                                   for (let Km = 0; Km < Qm.length;) {
- ... (30 more removed lines; see GitHub link above)
+                               };
+                             if (null === EU) return null;
+                             if (null === WU) return zz(EU, XU).layout;
+                             const cU = bT(null !== (UU = null === sU || void 0 === sU ? void 0 : sU.grounds) && void 0 !== UU ? UU : null, fU.repairs),
+                               dU = EU.sections.flatMap((UU => {
+                                 if ("fixFirst" === UU.key && null !== cU) return [{
+                                   ...UU,
+                                   markdown: Sr(UU.markdown, cU, WU).markdown
+                                 }];
+                                 if ("goingWell" !== UU.key && "tryNext" !== UU.key) return [UU];
+                                 const pU = uS(UU.markdown, WU).markdown,
+                                   aU = null === cU ? pU : Gr(pU, cU, WU).markdown;
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25285-L25324` → after: `L26630-L26656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26630-L26656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26630-L26656) · [Before (L25285-L25324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25285-L25324)

```diff
-                               return null === mm || 0 === Qm.length ? mm : {
-                                 ...mm,
-                                 places: [...mm.places, ...Qm]
-                               }
-                             }(null !== (mm = null === Ym || void 0 === Ym ? void 0 : Ym.grounds) && void 0 !== mm ? mm : null, Am.repairs),
-                             gm = Xm.sections.flatMap((mm => {
-                               if ("fixFirst" === mm.key && null !== nm) return [{
-                                 ...mm,
-                                 markdown: BV(mm.markdown, nm, Zm).markdown
-                               }];
-                               if ("goingWell" !== mm.key && "tryNext" !== mm.key) return [mm];
-                               const xm = function(mm, xm) {
-                                   const Qm = mm.split("\n"),
-                                     am = [],
-                                     Xm = [];
-                                   let Om = !1;
- ... (24 more removed lines; see GitHub link above)
+                             return zz({
+                               ...EU,
+                               sections: dU
+                             }, XU).layout
+                           })(),
+                           {
+                             layout: iU,
+                             fillerCount: jU
+                           } = (() => {
+                             if (null === SU) return {
+                               layout: SU,
+                               fillerCount: 0
+                             };
+                             const UU = {
+                               digest: XU,
+                               roles: MU,
+ ... (11 more added lines; see GitHub link above)
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25329-L25334` → after: `L26661-L26681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26661-L26681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26661-L26681) · [Before (L25329-L25334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25329-L25334)

```diff
-                           return dS({
-                             ...Xm,
-                             sections: gm
-                           }, Om).layout
-                         })(),
-                         {
+                             return {
+                               layout: 0 === pU ? SU : {
+                                 ...SU,
+                                 sections: aU
+                               },
+                               fillerCount: pU
+                             }
+                           })(),
+                           eU = null !== WU && YS(null === iU ? [GU] : [iU.summary, ...iU.sections.flatMap((UU => "trackNext" === UU.key ? [] : [UU.markdown]))], WU, qU),
+                           QU = null === iU ? null : HJ(ge(iU, ee(XU, TU)), (JU = TU, yU = "young" === HU, null === (tU = XU) || void 0 === tU ? [] : [...mt(tU), ...pJ(tU, JU), ...yU ? [] : cJ(tU, JU)]));
+                         var tU, JU, yU;
+                         const kU = null === QU ? null : Tj(it(QU, XU), {
+                             eventNotes: fU.sourceNotes,
+                             swaps: YU.swaps,
+                             codePlaces: null === XU ? [] : ZJ(XU),
+                             layers: rU
+ ... (5 more added lines; see GitHub link above)
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25336-L25346` → after: `L26683-L26749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26683-L26749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26683-L26749) · [Before (L25336-L25346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25336-L25346)

```diff
-                           fillerCount: im
-                         } = (() => {
-                           if (null === lm) return {
-                             layout: lm,
-                             fillerCount: 0
-                           };
-                           const mm = {
-                             digest: Om,
-                             roles: bm,
-                             grounds: Jm,
-                             infra: Vm
+                           shownLayout: kU,
+                           fillerCount: jU,
+                           isAllChecked: eU,
+                           checkedNumbers: gU,
+                           goodStages: qU,
+                           bumpNotes: oU,
+                           constantRoles: MU,
+                           constantDirections: VU,
+                           constantGoals: bU,
+                           turnedGoals: xU.turned,
+                           places: rU,
+                           placeGrounds: TU,
+                           knownGameText: RU
+                         }
+                       }
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25348-L25412` → after: `L26751-L26774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26751-L26774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26751-L26774) · [Before (L25348-L25412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25348-L25412)

```diff
-                           let xm = 0;
-                           const Qm = lm.sections.flatMap((Qm => {
-                             if ("tryNext" !== Qm.key) return [Qm];
-                             const {
-                               markdown: am,
-                               dropped: Xm
-                             } = function(mm, xm) {
-                               const Qm = mm.split("\n"),
-                                 am = [],
-                                 Xm = [];
-                               let Om = 0,
-                                 nm = !1;
-                               for (let Ym = 0; Ym < Qm.length;) {
-                                 const mm = Qm[Ym];
-                                 if (eY.test(mm) && (nm = !nm), nm || !mV.test(mm)) {
-                                   Xm.push(mm), Ym++;
- ... (49 more removed lines; see GitHub link above)
+                           else if (UU.startsWith(`${pU}: `) && UU.length > pU.length + 2) {
+                             const XU = UU.slice(pU.length + 2);
+                             aU = {
+                               event: EU,
+                               value: XU,
+                               phrase: XU,
+                               path: cU
+                             }
+                           } else null !== XU && (aU = {
+                             event: EU,
+                             value: XU[1],
+                             phrase: UU,
+                             path: cU
+                           })
+                         }
+                         return null === aU || null === aU.path ? null : {
+ ... (8 more added lines; see GitHub link above)
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25414-L25441` → after: `L26776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26776) · [Before (L25414-L25441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25414-L25441)

```diff
-                         }(Om, Jm)), (zm = Jm, Lm = "young" === gm, null === (qm = Om) || void 0 === qm ? [] : [...PI(qm), ...AI(qm, zm), ...Lm ? [] : oI(qm, zm)]));
-                       var qm, zm, Lm;
-                       const Cm = null === jm ? null : FU(vI(jm, Om), {
-                           eventNotes: Am.sourceNotes,
-                           swaps: Im.swaps,
-                           codePlaces: null === Om ? [] : qI(Om),
-                           layers: tm
-                         }),
-                         Rm = null === Cm ? [] : function(mm, xm) {
-                           return null === xm ? [] : ro([mm.summary, ...mm.sections.flatMap((mm => "trackNext" === mm.key ? [] : [mm.markdown]))], xm, 1)
-                         }(Cm, Pm),
-                         Hm = null === Zm || null === jm || null === Cm || Cm === jm ? Zm : tb(Zm, kB(jm, Cm));
-                       return {
-                         markdown: pm,
-                         layout: jm,
-                         shownLayout: Cm,
- ... (12 more removed lines; see GitHub link above)
+                         }))
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25468-L25470` → after: `L26779-L26809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26779-L26809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26779-L26809) · [Before (L25468-L25470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25468-L25470)

```diff
-                     function MB(mm, xm) {
-                       return new RegExp(`(?:^|[^\\w$])${(0,lO.h)(xm)}(?![\\w$])`, "i").test(mm)
-                     }
+                       function gk(UU, pU, aU) {
+                         var EU, cU, XU, dU, HU;
+                         if (null === pU) return null;
+                         let sU = null;
+                         const hU = null !== (EU = null === (cU = UU.valueExpression) || void 0 === cU ? void 0 : cU.trim()) && void 0 !== EU ? EU : null;
+                         if (/^\d+$/.test(pU) && null !== hU)
+                           for (const VU of Yk) {
+                             const UU = VU.exec(hU),
+                               aU = null === UU ? null : '"' === UU[1] || "'" === UU[1] ? UU[2] : UU[1],
+                               EU = null === aU ? null : (0, Qn.l)(aU),
+                               cU = VU === Yk[0] || VU === Yk[3] || EU !== aU || /^[A-Za-z_$][\w$.]*$/.test(null !== aU && void 0 !== aU ? aU : "");
+                             if (null !== EU && cU && Nk.test(EU) && /[A-Za-z_$]/.test(EU)) {
+                               sU = `${EU} === ${Number(pU)}`;
+                               break
+                             }
+                           }
+ ... (15 more added lines; see GitHub link above)
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25472-L25474` → after: `L26811-L26821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26811-L26821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26811-L26821) · [Before (L25472-L25474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25472-L25474)

```diff
-                     function iB(mm) {
-                       return mm.where.includes(";") || mm.where.includes("(+") || "" === mm.where.trim() ? null : mm.where.split(">").map((mm => mm.trim()))
-                     }
+                       function mk(UU) {
+                         var pU;
+                         const aU = String.raw`\(?\s*([A-Za-z_$][\w$]*)\s*(?:([+-])\s*(\d+))?\s*\)?`,
+                           EU = null !== (pU = new RegExp(String.raw`^\s*${aU}\s*===?\s*(-?\d+)\s*$`).exec(UU)) && void 0 !== pU ? pU : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${aU}\s*$`).exec(UU);
+                         if (null === EU) return null;
+                         const [cU, XU, dU, HU] = /^-?\d/.test(EU[1]) ? [EU[2], EU[3], EU[4], EU[1]] : [EU[1], EU[2], EU[3], EU[4]], sU = void 0 === dU ? 0 : Number(dU) * ("-" === XU ? -1 : 1);
+                         return {
+                           name: cU,
+                           value: Number(HU) - sU
+                         }
+                       }
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25476-L25481` → after: `L26823-L26846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26823-L26846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26823-L26846) · [Before (L25476-L25481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25476-L25481)

```diff
-                     function WB(mm) {
-                       return (0, MO.e)(mm, /[A-Za-z_$][\w$]*(?![\w$])/g, MO.n).map((mm => {
-                         let [xm] = mm;
-                         return xm
-                       }))
-                     }
+                       function wk(UU) {
+                         const pU = SF(UU);
+                         if (/\|\||\?(?!\.)/.test(pU)) return null;
+                         const aU = [];
+                         let EU = 0,
+                           cU = 0;
+                         for (let XU = 0; XU < pU.length; XU++) {
+                           const dU = pU[XU];
+                           "([{".includes(dU) ? EU++ : ")]}".includes(dU) ? EU-- : 0 === EU && pU.startsWith("&&", XU) && (aU.push(UU.slice(cU, XU).trim()), cU = XU + 2, XU++)
+                         }
+                         return aU.push(UU.slice(cU).trim()), aU
+                       }
+ 
+                       function Ok(UU, pU) {
+                         var aU;
+                         const EU = new Set([...pU.callbacks, ...null !== (aU = pU.functions) && void 0 !== aU ? aU : []].map((UU => {
+ ... (8 more added lines; see GitHub link above)
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25483-L25491` → after: `L26848-L26858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26848-L26858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26848-L26858) · [Before (L25483-L25491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25483-L25491)

```diff
-                     function jB(mm) {
-                       var xm;
-                       const Qm = String.raw`\(?\s*([A-Za-z_$][\w$]*)\s*(?:([+-])\s*(\d+))?\s*\)?`,
-                         am = null !== (xm = new RegExp(String.raw`^\s*${Qm}\s*===?\s*(-?\d+)\s*$`).exec(mm)) && void 0 !== xm ? xm : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Qm}\s*$`).exec(mm);
-                       if (null === am) return null;
-                       const [Xm, Om, nm, gm] = /^-?\d/.test(am[1]) ? [am[2], am[3], am[4], am[1]] : [am[1], am[2], am[3], am[4]], Ym = void 0 === nm ? 0 : Number(nm) * ("-" === Om ? -1 : 1);
-                       return {
-                         name: Xm,
-                         value: Number(gm) - Ym
+                       function Uo(UU, pU) {
+                         var aU;
+                         const EU = [...pU.callbacks, ...null !== (aU = pU.functions) && void 0 !== aU ? aU : []].filter((pU => pU.name === UU));
+                         return 1 === EU.length ? EU[0] : null
+                       }
+ 
+                       function po(UU, pU, aU) {
+                         return UU.flatMap((UU => {
+                           const EU = yk(UU, aU);
+                           return null !== EU && tk(pU, EU.phrase) ? [EU] : []
+                         }))
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25495-L25497` → after: `L26861-L26903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26861-L26903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26861-L26903) · [Before (L25495-L25497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25495-L25497)

```diff
-                     function qB(mm, xm) {
-                       var Qm;
-                       const am = new Set([...xm.callbacks, ...null !== (Qm = xm.functions) && void 0 !== Qm ? Qm : []].map((mm => {
+                       function ao(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU, sU;
+                         if (null === UU || null === aU || void 0 === aU || Zk.test(UU) || UU.length > 200) return null;
+                         const hU = UU.replace(/[`*_]/g, "").trim(),
+                           DU = null === aZ(UU, aU) ? Bk.exec(hU) : null;
+                         if (null !== DU) {
+                           var vU, AU;
+                           const UU = DU[1],
+                             pU = aU.events.filter((pU => pU.isLiteralType && null !== Jk(pU) && pU.eventType.length >= 3 && tk(UU, pU.eventType))),
+                             cU = 1 === new Set(pU.map((UU => {
+                               let {
+                                 eventType: pU
+                               } = UU;
+                               return pU
+                             }))).size ? pU[0] : null !== (vU = null === (AU = po(EU, UU, aU)[0]) || void 0 === AU ? void 0 : AU.event) && void 0 !== vU ? vU : null,
+                             XU = null === cU ? null : Jk(cU);
+ ... (27 more added lines; see GitHub link above)
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25502-L25544` → after: `L26908-L26909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26908-L26909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26908-L26909) · [Before (L25502-L25544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25502-L25544)

```diff
-                         }))),
-                         Xm = WB(mm.replace(/"[^"]*"|'[^']*'/g, " ").replace(/[`*]/g, " "));
-                       return new Set(Xm.filter((mm => am.has(mm))))
-                     }
- 
-                     function zB(mm, xm, Qm) {
-                       return mm.flatMap((mm => {
-                         const am = function(mm, xm) {
-                           let Qm = null;
-                           for (const am of xm.events) {
-                             const xm = am.eventType,
-                               Xm = iB(am);
-                             if (!am.isLiteralType || null !== Qm && Qm.event.eventType.length >= xm.length) continue;
-                             const Om = new RegExp(`^${(0,lO.h)(xm)} (\\d{1,4})$`).exec(mm);
-                             if (mm === xm) Qm = {
-                               event: am,
- ... (27 more removed lines; see GitHub link above)
+                         }))).size ? bU[0] : null
+                       }
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25546-L25548` → after: `L26911-L26913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26911-L26913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26911-L26913) · [Before (L25546-L25548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25546-L25548)

```diff
-                     function LB(mm) {
-                       return SB.has(mm) || NK.e.test(mm)
-                     }
+                       function Eo(UU) {
+                         return Pk.has(UU) || Qn.e.test(UU)
+                       }
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25550-L25639` → after: `L26915-L26960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26915-L26960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26915-L26960) · [Before (L25550-L25639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25550-L25639)

```diff
-                     function CB(mm, xm, Qm, am, Xm) {
-                       var Om;
-                       if (null === mm || null === xm || null === am || void 0 === am || mm.length > lO.w || "" === mm.trim()) return null;
-                       if (rB.test(xm) || !fb(mm).isBalanced) return null;
-                       const nm = zB(Xm, `${Qm}\n${xm}`, am)[0],
-                         gm = null === nm || void 0 === nm ? void 0 : nm.event.at;
-                       if (void 0 === nm || void 0 === gm || !SB.has(nm.path[0])) return null;
-                       const Ym = nm.path[nm.path.length - 1],
-                         cm = qB(xm, am),
-                         Km = cm.has(Ym) && [...cm].every((mm => nm.path.includes(mm))),
-                         ym = function(mm, xm) {
-                           var Qm;
-                           const am = [...xm.callbacks, ...null !== (Qm = xm.functions) && void 0 !== Qm ? Qm : []].filter((xm => xm.name === mm));
-                           return 1 === am.length ? am[0] : null
-                         }(Ym, am);
-                       if (!Km || null === ym || void 0 === ym.body) return null;
- ... (74 more removed lines; see GitHub link above)
+                       function co(UU, pU, aU, EU, cU) {
+                         var XU;
+                         if (null === UU || null === pU || null === EU || void 0 === EU || UU.length > kd.x || "" === UU.trim()) return null;
+                         if (Zk.test(pU) || !qC(UU).isBalanced) return null;
+                         const dU = po(cU, `${aU}\n${pU}`, EU)[0],
+                           HU = null === dU || void 0 === dU ? void 0 : dU.event.at;
+                         if (void 0 === dU || void 0 === HU || !Pk.has(dU.path[0])) return null;
+                         const sU = dU.path[dU.path.length - 1],
+                           hU = Ok(pU, EU),
+                           DU = hU.has(sU) && [...hU].every((UU => dU.path.includes(UU))),
+                           vU = Uo(sU, EU);
+                         if (!DU || null === vU || void 0 === vU.body) return null;
+                         const AU = Kn(UU);
+                         if (EZ(UU) || xk.test(AU)) return null;
+                         const nU = JF(UU, SF(UU)),
+                           MU = null === nU ? null : null === nU.cond ? [] : wk(nU.cond);
+ ... (30 more added lines; see GitHub link above)
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25641-L25662` → after: `L26962-L26970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26962-L26970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L26962-L26970) · [Before (L25641-L25662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25641-L25662)

```diff
-                     }
-                     const RB = [];
- 
-                     function HB(mm, xm, Qm) {
-                       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "prose";
-                       const {
-                         codeNames: Xm,
-                         apiNames: Om,
-                         t: nm
-                       } = Qm;
-                       if (null === Xm) return [mm];
-                       const gm = nm(null === Om ? "Not in your code or the game API calls Studio checked" : "Not one of Bloxd's game API calls");
-                       return function(mm, xm) {
-                         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "prose",
-                           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-                         const Xm = "prose" === Qm ? null : HF.exec(mm.trim());
- ... (6 more removed lines; see GitHub link above)
+ 
+                       function Xo(UU, pU) {
+                         if (null === pU.test) return UU;
+                         const aU = SF(UU),
+                           EU = JF(UU, aU);
+                         if (null !== EU && null !== EU.cond) {
+                           const cU = aU.indexOf("(", aU.search(/\bif\b/)),
+                             XU = UU.indexOf(EU.cond, cU);
+                           return `${UU.slice(0,XU)}${pU.test} && ${EU.cond}${UU.slice(XU+EU.cond.length)}`
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25666-L25679` → after: `L27057-L27063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27057-L27063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27057-L27063) · [Before (L25666-L25679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25666-L25679)

```diff
-                         for (const gm of (0, MO.e)(mm, RF, MO.n)) Xb(gm[0], xm, Qm, am) || (gm.index > nm && Om.push({
-                           text: mm.slice(nm, gm.index),
-                           isUnknown: !1
-                         }), Om.push(nb(gm[0], gm[0])), nm = gm.index + gm[0].length);
-                         return (nm < mm.length || 0 === Om.length) && Om.push({
-                           text: mm.slice(nm),
-                           isUnknown: !1
-                         }), Om
-                       }(mm, Xm, am, Om).map(((mm, Qm) => mm.isUnknown ? (0, Gm.jsx)("span", {
-                         className: "StudioAiUnknownCodeName",
-                         title: !0 === mm.isApiCall ? gm : nm("Not found in your code"),
-                         children: mm.text
-                       }, `${xm}-name-${Qm}`) : mm.text))
-                     }
+                         for (const hU of dU) HU.push(...ho(UU.slice(sU, hU.start), `${pU}-${sU}`, aU, EU)), HU.push((0, xU.jsx)("span", {
+                           className: "StudioAiUnknownItem",
+                           title: Ao(hU, XU),
+                           children: UU.slice(hU.start, hU.end)
+                         }, `${pU}-item-${hU.start}`)), sU = hU.end;
+                         return HU.push(...ho(UU.slice(sU), `${pU}-${sU}`, aU, EU)), HU
+                       }
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25681-L25687` → after: `L27065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27065) · [Before (L25681-L25687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25681-L25687)

```diff
-                     function mp(mm, xm, Qm, am) {
-                       const {
-                         checkedNumbers: Xm,
-                         t: Om
-                       } = am;
-                       return null === Xm ? HB(mm, Qm, am) : function(mm, xm) {
-                         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+                       function Mo(UU, pU, aU, EU, cU, XU) {
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25690-L25735` → after: `L27068-L27081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27068-L27081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27068-L27081) · [Before (L25690-L25735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25690-L25735)

```diff
-                         for (const Om of Sb(mm, xm, Qm)) Om.isChecked || (Om.index > Xm && am.push({
-                           text: mm.slice(Xm, Om.index),
-                           isUnchecked: !1
-                         }), am.push({
-                           text: Om.raw,
-                           isUnchecked: !0
-                         }), Xm = Om.index + Om.raw.length);
-                         return (Xm < mm.length || 0 === am.length) && am.push({
-                           text: mm.slice(Xm),
-                           isUnchecked: !1
-                         }), am
-                       }(mm, Xm, xm).flatMap(((mm, xm) => mm.isUnchecked ? [(0, Gm.jsx)("span", {
-                         className: "StudioAiUncheckedNumber",
-                         title: Om("Studio can't find this number in your stats"),
-                         children: mm.text
-                       }, `${Qm}-number-${xm}`)] : HB(mm.text, `${Qm}-${xm}`, am)))
- ... (30 more removed lines; see GitHub link above)
+                         for (const {
+                             start: sU,
+                             end: hU,
+                             className: DU,
+                             title: vU
+                           }
+                           of XU) {
+                           const XU = Math.max(sU - aU, HU),
+                             AU = Math.min(hU - aU, UU.length);
+                           AU <= XU || (XU > HU && dU.push(...Do(UU.slice(HU, XU), pU + UU.slice(0, HU), `${EU}-${HU}`, cU)), dU.push((0, xU.jsx)("span", {
+                             className: DU,
+                             title: vU,
+                             children: UU.slice(XU, AU)
+                           }, `${EU}-marked-${XU}`)), HU = AU)
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25737-L25744` → after: `L27083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27083) · [Before (L25737-L25744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25737-L25744)

```diff
-                         of Om) {
-                         const Om = Math.max(Ym - Qm, gm),
-                           em = Math.min(cm - Qm, mm.length);
-                         em <= Om || (Om > gm && nm.push(...mp(mm.slice(gm, Om), xm + mm.slice(0, gm), `${am}-${gm}`, Xm)), nm.push((0, Gm.jsx)("span", {
-                           className: Km,
-                           title: ym,
-                           children: mm.slice(Om, em)
-                         }, `${am}-marked-${Om}`)), gm = em)
+                         return 0 === HU ? Do(UU, pU, EU, cU) : (HU < UU.length && dU.push(...Do(UU.slice(HU), pU + UU.slice(0, HU), `${EU}-${HU}`, cU)), dU)
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L25749-L25762` → after: `L27086-L27099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR27086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L27086-L27099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/120.js#L27086-L27099) · [Before (L25749-L25762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/120.js#L25749-L25762)

```diff
-                     function Xp(mm) {
-                       let {
-                         note: xm,
-                         t: Qm
-                       } = mm;
-                       const am = xm.note.split("`");
-                       return (0, Gm.jsxs)("span", {
-                         className: "StudioAiConstantNote",
-                         title: `${Qm("What your code says")}: ${xm.hint}`,
-                         children: ["(", 1 === am.length ? Qm(xm.note) : am.map(((mm, xm) => xm % 2 === 1 ? (0, Gm.jsx)("code", {
-                           children: mm
-                         }, xm) : mm)), ")"]
-                       })
-                     }
+                       function Ko(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         const EU = pU.note.split("`");
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiConstantNote",
+                           title: `${aU("What your code says")}: ${pU.hint}`,
+                           children: ["(", 1 === EU.length ? aU(pU.note) : EU.map(((UU, pU) => pU % 2 === 1 ? (0, xU.jsx)("code", {
+                             children: UU
+                           }, pU) : UU)), ")"]
+                         })
+                       }
```
