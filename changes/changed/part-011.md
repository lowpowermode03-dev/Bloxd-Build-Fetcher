# Changed — Bundle Modifications Report (Part 011 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `11 / 210` (**213** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23375-L23399` → after: `L25038-L25067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25038-L25067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25038-L25067) · [Before (L23375-L23399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23375-L23399)

```diff
-                           const mD = uR(cD);
-                           return vD.test(mD) && !(null !== (ED = null === nD || void 0 === nD ? void 0 : nD.test(mD)) && void 0 !== ED && ED) && !aD.has(cD)
-                         }));
-                         if (1 !== sD.length || !vo.test(sD[0].value.trim())) return [];
-                         const {
-                           name: ID,
-                           value: uD
-                         } = sD[0], yD = ID.split(".").pop(), SD = /(?:ms|millis?)$/i.test(yD) || /\*\s*1000$/.test(uD) ? FR(/ms$/i.test(yD) ? yD : `${yD}_MS`, uD.trim()) : null, CD = null === SD ? null : /^[\d.]+/.exec(SD)[0];
-                         return [{
-                           kind: "tuning",
-                           topic: mD,
-                           phrase: kD,
-                           keep: TD,
-                           known: yo(ID),
-                           rewrite: (DD, aD, cD) => {
-                             const mD = cD.toLowerCase();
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

#### 1450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23401-L23402` → after: `L25069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25069) · [Before (L23401-L23402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23401-L23402)

```diff
-                     function jo(DD, ED) {
-                       const aD = function(DD, ED) {
+                       function UJ(UU, pU) {
```

#### 1451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23404` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25071) · [Before (L23404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23404)

```diff
-                         const cD = null !== (aD = DD.calls) && void 0 !== aD ? aD : null;
+                         const EU = null !== (aU = UU.calls) && void 0 !== aU ? aU : null;
```

#### 1452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23446-L23456` → after: `L25113-L25137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25113-L25137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25113-L25137) · [Before (L23446-L23456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23446-L23456)

```diff
-                       }(DD, ED);
-                       if (null === aD) return [];
-                       const cD = DD => DD.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
-                       return Co.split("|").flatMap((DD => {
-                         const ED = aD.filter((ED => {
-                             let {
-                               name: aD
-                             } = ED;
-                             return cD(aD).split(/\s+/).pop() === DD
-                           })),
-                           mD = [...new Set(ED.map((DD => {
+                       }
+ 
+                       function pJ(UU, pU) {
+                         const aU = UJ(UU, pU);
+                         if (null === aU) return [];
+                         const EU = UU => UU.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
+                         return wt.split("|").flatMap((UU => {
+                           const pU = aU.filter((pU => {
+                               let {
+                                 name: aU
+                               } = pU;
+                               return EU(aU).split(/\s+/).pop() === UU
+                             })),
+                             cU = [...new Set(pU.map((UU => {
+                               let {
+                                 name: pU
+ ... (9 more added lines; see GitHub link above)
```

#### 1453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23458` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25139) · [Before (L23458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23458)

```diff
-                               name: ED
+                               onBuying: pU
```

#### 1454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23460-L23467` → after: `L25141-L25196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25141-L25196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25141-L25196) · [Before (L23460-L23467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23460-L23467)

```diff
-                             return cD(ED)
-                           })))];
-                         if (1 !== mD.length) return [];
-                         const {
-                           name: kD
-                         } = ED[0];
-                         if (!/^[A-Za-z][A-Za-z' -]{2,30}$/.test(kD) || kD.trim().split(/\s+/).length < 2) return [];
-                         const TD = ED.some((DD => {
+                             return pU
+                           }));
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
+ ... (40 more added lines; see GitHub link above)
```

#### 1455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23469` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25198) · [Before (L23469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23469)

```diff
-                             onBuying: ED
+                             eventType: pU
```

#### 1456. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23471` → after: `L25200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25200) · [Before (L23471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23471)

```diff
-                           return ED
+                           return /wave/i.test(pU)
```

#### 1457. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23473-L23492` → after: `L25202-L25219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25202-L25219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25202-L25219) · [Before (L23473-L23492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23473-L23492)

```diff
-                         return [{
-                           kind: "item",
-                           topic: DD,
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${DD}\\b(?!\\s*-)`, "i"),
-                           known: [kD.toLowerCase()],
-                           rewrite: (DD, ED) => {
-                             if (Fo.test(ED) && !TD) return null;
-                             const aD = DD.split(/\s+/),
-                               cD = aD[0],
-                               mD = aD.slice(1, -1),
-                               vD = /^an?$/i.test(cD),
-                               nD = mD.length > 0 ? mD[0] : kD,
-                               sD = vD ? /^[aeiou]/i.test(nD) ? "an" : "a" : cD;
-                             return [/^[A-Z]/.test(cD) ? `${sD[0].toUpperCase()}${sD.slice(1)}` : sD, ...mD, kD].join(" ")
-                           }
-                         }]
- ... (4 more removed lines; see GitHub link above)
+                         if (1 === sU.length && "wave" !== sU[0].eventType.toLowerCase() && /^[\w-]+$/.test(sU[0].eventType)) {
+                           const {
+                             eventType: UU,
+                             values: pU
+                           } = sU[0];
+                           EU.push({
+                             kind: "step",
+                             topic: "wave",
+                             phrase: /\b(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|mak(?:e|es|ing)\s+it\s+to|surviv(?:e|es|ed|ing))\s+wave\s+(\d+)\b/i,
+                             known: [UU.toLowerCase()],
+                             rewrite: aU => {
+                               const EU = /(\d+)$/.exec(aU)[1];
+                               return pU.includes(EU) ? `${aU} (logged as \`${UU}: ${EU}\`)` : null
+                             }
+                           })
+                         }
+ ... (2 more added lines; see GitHub link above)
```

#### 1458. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23494-L23502` → after: `L25221-L25264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25221-L25264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25221-L25264) · [Before (L23494-L23502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23494-L23502)

```diff
-                     function bo(DD, ED) {
-                       const aD = kR(DD, ED),
-                         cD = [],
-                         mD = DD => {
-                           const ED = aD.filter((ED => {
-                             let {
-                               eventType: aD
-                             } = ED;
-                             return DD.test(aD)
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
+                       }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 1459. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23504-L23508` → after: `L25266-L25292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25266-L25292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25266-L25292) · [Before (L23504-L23508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23504-L23508)

```diff
-                           return 1 === ED.length && 0 === ED[0].values.length ? ED[0].eventType : null
-                         },
-                         kD = DD => {
-                           const ED = DD.toLowerCase();
-                           return [`\`${ED}\``, `${ED}:`, `"${ED}"`, `${ED} event`]
+                         return {
+                           texts: HU,
+                           quotes: dU
+                         }
+                       }
+ 
+                       function HJ(UU, pU) {
+                         return Oh(UU, (UU => {
+                           const {
+                             texts: aU,
+                             quotes: EU
+                           } = dJ(UU, pU, 1);
+                           return {
+                             texts: aU,
+                             isChanged: EU.length > 0
+                           }
+ ... (11 more added lines; see GitHub link above)
```

#### 1460. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23510-L23544` → after: `L25294-L25340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25294-L25340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25294-L25340) · [Before (L23510-L23544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23510-L23544)

```diff
-                         TD = mD(Vo);
-                       null !== TD && cD.push({
-                         kind: "step",
-                         topic: "finish",
-                         phrase: /\b(?:(?:finish(?:es|ed|ing)?|complet(?:e|es|ed|ing)|beat(?:s|ing)?)\s+(?:the|your)\s+(?:parkour|course|obby|map|level|run)|(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|cross(?:es|ed|ing)?|mak(?:e|es|ing)\s+it\s+to)\s+the\s+(?:end|finish(?:\s+(?:line … [truncated]
-                         known: kD(TD),
-                         rewrite: DD => `${DD} (logged as \`${TD}\`)`
-                       });
-                       const vD = mD(eo);
-                       null !== vD && cD.push({
-                         kind: "step",
-                         topic: "escape",
-                         phrase: /\bescap(?:e|es|ed|ing)\s+(?:from\s+)?the\s+(?:school|manor|house|building|prison|jail|room|map|maze|castle|mansion|dungeon|lab|facility|hotel|teacher|monster)\b/i,
-                         known: kD(vD),
-                         rewrite: DD => `${DD} (logged as \`${vD}\`)`
-                       });
- ... (19 more removed lines; see GitHub link above)
+                         KJ = /\b(?:move[sd]?|moving|change[sd]?|changing|set|setting|shift\w*|relocat\w*|pick\w*|choose)\b[^.\n]{0,30}?\b(?:spawn|start|position|spot)\b|\b(?:new|different|another|better)\s+(?:spawn|start|position|spot)\b|\b(?:spawn|start)(?:\s+(?:point|area|spot| … [truncated]
+                         VJ = /\binstead\s+of\s+(?:at\s+)?(?:the\s+)?(?:spawn|start|lobby)\b|\b(?:at|to|from|on)\s+(?:the\s+|their\s+|its\s+|a\s+)?(?:last\s+|latest\s+|nearest\s+|next\s+|saved\s+)?(?:checkpoints?|stages?|levels?|zones?)\b/i,
+                         bJ = /\bhot\s?spots?\b|\bwhere\s+(?:most\s+)?(?:players\s+)?(?:die|died|fall|fell)\b|\bdeath\s+(?:spot|area|zone)\b/i,
+                         CJ = /\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi,
+                         rJ = /escape|finish|win|won|complete|exit|goal/i,
+                         TJ = /^\s*[A-Za-z_$][\w$]*\s*===?\s*["']([^"']+)["']\s*$/,
+                         fJ = /"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g,
+                         WJ = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`\n]*`/g;
+ 
+                       function qJ(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z]+/).filter((UU => "" !== UU))
+                       }
+ 
+                       function lJ(UU, pU) {
+                         const aU = qJ(UU),
+                           EU = aU.some((UU => "spawn" === UU || "respawn" === UU || pU && "start" === UU));
+ ... (31 more added lines; see GitHub link above)
```

#### 1461. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23546` → after: `L25342-L25359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25342-L25359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25342-L25359) · [Before (L23546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23546)

```diff
-                         })
+                           of [...null !== (EU = UU.messages) && void 0 !== EU ? EU : [], ...null !== (cU = UU.calls) && void 0 !== cU ? cU : []]) {
+                           var EU, cU;
+                           void 0 !== XU && pU.push({
+                             text: XU,
+                             owner: dU.split(">").pop().trim(),
+                             condition: null
+                           })
+                         }
+                         for (const XU of UU.constants) pU.push({
+                           text: `${XU.name} = ${XU.value}`,
+                           owner: null,
+                           condition: null
+                         }), void 0 !== XU.usedIn && pU.push({
+                           text: XU.usedIn,
+                           owner: null,
+                           condition: null
+ ... (2 more added lines; see GitHub link above)
```

#### 1462. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23551-L23562` → after: `L25362-L25387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25362-L25387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25362-L25387) · [Before (L23551-L23562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23551-L23562)

```diff
-                     function Wo(DD, ED) {
-                       const aD = WR(DD);
-                       for (const cD of (0, lk.g)(DD, new RegExp(ED.phrase.source, "gi"), ED.keep)) {
-                         const mD = cD.index,
-                           kD = mD + cD[0].length,
-                           TD = DD.slice(kD);
-                         if (aD.some((DD => {
-                             let [ED, aD] = DD;
-                             return mD < aD && kD > ED
-                           })) || /^[\s*_]*[("\u201c'`[]/.test(TD) || no.test(TD)) continue;
-                         const vD = ED.rewrite(cD[0], DD.slice(0, mD), DD);
-                         if (null !== vD && vD !== cD[0]) return `${DD.slice(0,mD)}${vD}${DD.slice(kD)}`
+                       function PJ(UU) {
+                         const pU = new Map,
+                           aU = new Map;
+                         for (const {
+                             name: XU,
+                             value: dU
+                           }
+                           of UU.constants) {
+                           var EU, cU;
+                           const UU = /^(.*?)[_.]?([XYZxyz])$/.exec(XU);
+                           if (null === UU || "" === UU[1] || !new RegExp(`^${sJ}$`).test(dU)) continue;
+                           const HU = null !== (EU = pU.get(UU[1])) && void 0 !== EU ? EU : {};
+                           HU[UU[2].toLowerCase()] = dU, pU.set(UU[1], HU), aU.set(UU[1], [...null !== (cU = aU.get(UU[1])) && void 0 !== cU ? cU : [], XU])
+                         }
+                         return [...pU.entries()].flatMap((UU => {
+                           let [pU, {
+ ... (10 more added lines; see GitHub link above)
```

#### 1463. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23567-L23578` → after: `L25390-L25401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25390-L25401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25390-L25401) · [Before (L23567-L23578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23567-L23578)

```diff
-                     function wo(DD, ED) {
-                       return vn(DD, (DD => {
-                         const {
-                           texts: aD,
-                           quotes: cD
-                         } = function(DD, ED) {
-                           let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                           const cD = DD.join("\n").toLowerCase(),
-                             mD = ED.filter((DD => !DD.known.some((DD => uo(cD, DD)))));
-                           if (0 === mD.length) return {
-                             texts: [...DD],
-                             quotes: []
+                       function IJ(UU) {
+                         const pU = new Set,
+                           aU = new Map,
+                           EU = (UU, pU, EU) => {
+                             if (null !== UU) {
+                               var cU;
+                               const XU = null !== (cU = aU.get(UU)) && void 0 !== cU ? cU : new Map;
+                               XU.has(RJ(pU)) || XU.set(RJ(pU), {
+                                 position: pU,
+                                 from: EU
+                               }), aU.set(UU, XU)
+                             }
```

#### 1464. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23580-L23603` → after: `L25403-L25430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25403-L25430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25403-L25430) · [Before (L23580-L23603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23580-L23603)

```diff
-                           const kD = new Set,
-                             TD = [],
-                             vD = DD.map(((DD, ED) => {
-                               const cD = ED < aD;
-                               let vD = !1;
-                               return DD.split("\n").map((DD => {
-                                 if (/^\s*(?:```|~~~)/.test(DD)) return vD = !vD, DD;
-                                 if (vD || /^\s*#/.test(DD) || /^\s*(?:[-*+]\s+)?(?:\*\*)?(?:Where|Target)\b/i.test(DD)) return DD;
-                                 let ED = DD;
-                                 for (const aD of mD) {
-                                   const DD = kD.has(aD) ? null : Wo(ED, aD);
-                                   null !== DD && (kD.add(aD), cD || (TD.push({
-                                     kind: aD.kind,
-                                     topic: aD.topic,
-                                     from: ED,
-                                     to: DD
- ... (8 more removed lines; see GitHub link above)
+                         for (const {
+                             text: cU,
+                             owner: XU,
+                             condition: dU
+                           }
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
+ ... (12 more added lines; see GitHub link above)
```

#### 1465. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23605` → after: `L25432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25432) · [Before (L23605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23605)

```diff
-                         }(DD, ED, 1);
+                           of PJ(UU)) pU.add(RJ(cU)), EU(XU, cU, dU);
```

#### 1466. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23607-L23608` → after: `L25434-L25435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25434-L25435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25434-L25435) · [Before (L23607-L23608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23607-L23608)

```diff
-                           texts: aD,
-                           isChanged: cD.length > 0
+                           known: pU,
+                           places: aU
```

#### 1467. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23610-L23637` → after: `L25437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25437) · [Before (L23610-L23637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23610-L23637)

```diff
-                       }))
-                     }
-                     const Mo = String.raw`-?\d+(?:\.\d+)?`,
-                       Ao = new RegExp(String.raw`(${Mo})\s*,\s*(${Mo})\s*,\s*(${Mo})(?![\w.])`, "g"),
-                       Po = (0, lk.j)("\\w."),
-                       No = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Mo}|x)(\s*,\s*)(${Mo}|y)(\s*,\s*)(${Mo}|z)(\s*\]?\s*\))`, "g"),
-                       Go = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Mo}|x)(\s*,\s*)(${Mo}|y)(\s*,\s*)(${Mo}|z)(\s*\]?\s*,)`, "g"),
-                       to = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Mo})\s*,\s*(${Mo})\s*,\s*(${Mo})\s*\]`),
-                       Ko = {
-                         spawn: /\b(?:re)?spawn(?:s|ed|ing)?\b|\bstart(?:ing)?\s+(?:point|spot|area|position)\b|\bthe start\b(?!\s+of\s+(?:(?:each|every|a|the|their|your)\s+)?(?:new\s+)?(?:rounds?|games?|matche?s?|waves?|turns?|sessions?|plays?)\b)/i,
-                         lobby: /\blobby\b/i
-                       },
-                       Ho = /\b(?:move[sd]?|moving|change[sd]?|changing|set|setting|shift\w*|relocat\w*|pick\w*|choose)\b[^.\n]{0,30}?\b(?:spawn|start|position|spot)\b|\b(?:new|different|another|better)\s+(?:spawn|start|position|spot)\b|\b(?:spawn|start)(?:\s+(?:point|area|spot|po … [truncated]
-                       Qo = /\binstead\s+of\s+(?:at\s+)?(?:the\s+)?(?:spawn|start|lobby)\b|\b(?:at|to|from|on)\s+(?:the\s+|their\s+|its\s+|a\s+)?(?:last\s+|latest\s+|nearest\s+|next\s+|saved\s+)?(?:checkpoints?|stages?|levels?|zones?)\b/i,
-                       ro = /\bhot\s?spots?\b|\bwhere\s+(?:most\s+)?(?:players\s+)?(?:die|died|fall|fell)\b|\bdeath\s+(?:spot|area|zone)\b/i,
-                       qo = /\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi,
- ... (12 more removed lines; see GitHub link above)
+                       }
```

#### 1468. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23639-L23641` → after: `L25439-L25447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25439-L25447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25439-L25447) · [Before (L23639-L23641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23639-L23641)

```diff
-                     function Lo(DD) {
-                       return DD.map((DD => String(Number(DD)))).join(",")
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

#### 1469. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23643-L23683` → after: `L25449-L25454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25449-L25454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25449-L25454) · [Before (L23643-L23683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23643-L23683)

```diff
-                     function xo(DD) {
-                       const ED = new Set,
-                         aD = new Map,
-                         cD = (DD, ED, cD) => {
-                           if (null !== DD) {
-                             var mD;
-                             const kD = null !== (mD = aD.get(DD)) && void 0 !== mD ? mD : new Map;
-                             kD.has(Lo(ED)) || kD.set(Lo(ED), {
-                               position: ED,
-                               from: cD
-                             }), aD.set(DD, kD)
-                           }
-                         };
-                       for (const {
-                           text: mD,
-                           owner: kD,
- ... (25 more removed lines; see GitHub link above)
+                       function xJ(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU;
+                         if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${UU}\b|\{[^}]*\b${UU}\b|${UU}\b)|\(([^()]*\b)?${UU}\b[^()]*\)\s*=>`).test(pU)) return !0;
+                         const sU = new Set(null !== (cU = aU.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== cU ? cU : []),
+                           hU = [...null !== (XU = EU.messages) && void 0 !== XU ? XU : [], ...null !== (dU = EU.calls) && void 0 !== dU ? dU : []].flatMap((UU => {
+                             let {
```

#### 1470. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23686-L23759` → after: `L25457-L25463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25457-L25463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25457-L25463) · [Before (L23686-L23759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23686-L23759)

```diff
-                             }
-                             of [...null !== (cD = DD.messages) && void 0 !== cD ? cD : [], ...null !== (mD = DD.calls) && void 0 !== mD ? mD : []]) {
-                             var cD, mD;
-                             void 0 !== kD && ED.push({
-                               text: kD,
-                               owner: TD.split(">").pop().trim(),
-                               condition: null
-                             })
-                           }
-                           for (const kD of DD.constants) ED.push({
-                             text: `${kD.name} = ${kD.value}`,
-                             owner: null,
-                             condition: null
-                           }), void 0 !== kD.usedIn && ED.push({
-                             text: kD.usedIn,
-                             owner: null,
- ... (58 more removed lines; see GitHub link above)
+                             } = UU;
+                             return void 0 !== pU && aU.includes(pU) ? EU.split(">").map((UU => UU.trim())) : []
+                           }));
+                         return [...EU.callbacks, ...null !== (HU = EU.functions) && void 0 !== HU ? HU : []].some((pU => {
+                           var aU, EU, cU;
+                           return (sU.has(pU.name) || hU.includes(pU.name)) && ((null !== (aU = pU.params) && void 0 !== aU ? aU : []).includes(UU) || (null !== (EU = null === (cU = pU.body) || void 0 === cU ? void 0 : cU.locals) && void 0 !== EU ? EU : []).includes(UU))
+                         }))
```

#### 1471. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23763-L23793` → after: `L25466-L25469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25466-L25469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25466-L25469) · [Before (L23763-L23793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23763-L23793)

```diff
-                     function io(DD) {
-                       return [...xo(DD).places.entries()].flatMap((DD => {
-                         let [ED, aD] = DD;
-                         return 1 === aD.size ? [{
-                           place: ED,
-                           ...[...aD.values()][0]
-                         }] : []
-                       }))
-                     }
- 
-                     function zo(DD, ED, aD, cD) {
-                       var mD, kD, TD, vD;
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${DD}\b|\{[^}]*\b${DD}\b|${DD}\b)|\(([^()]*\b)?${DD}\b[^()]*\)\s*=>`).test(ED)) return !0;
-                       const nD = new Set(null !== (mD = aD.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== mD ? mD : []),
-                         sD = [...null !== (kD = cD.messages) && void 0 !== kD ? kD : [], ...null !== (TD = cD.calls) && void 0 !== TD ? TD : []].flatMap((DD => {
-                           let {
- ... (15 more removed lines; see GitHub link above)
+                       function zJ(UU) {
+                         const pU = Math.floor(wK / 2);
+                         return [String(UU.x + pU), String(UU.y), String(UU.z + pU)]
+                       }
```

#### 1472. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23795-L23799` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25471) · [Before (L23795-L23799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23795-L23799)

```diff
-                     function ho(DD, ED, aD, cD, mD, kD, TD) {
-                       const {
-                         known: vD,
-                         places: nD
-                       } = xo(cD), sD = function(DD, ED) {
+                       function BJ(UU, pU) {
```

#### 1473. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23862-L23917` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25487) · [Before (L23862-L23917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L23862-L23917)

```diff
-                     function Yo(DD, ED, aD, cD) {
-                       const mD = new RegExp(String.raw`\bthe\s+(?:${cD.join("|")})\b`, "gi");
-                       return DD.replace(ED ? Xo : Ro, (DD => DD.replace(mD, (DD => {
-                         const ED = `the ${aD}`;
-                         return DD === DD.toUpperCase() ? ED.toUpperCase() : /^The/.test(DD) ? `T${ED.slice(1)}` : ED
-                       }))))
-                     }
- 
-                     function Uo(DD, ED, aD, cD) {
-                       var mD;
-                       let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
-                       const TD = {
-                         markdown: DD,
-                         swaps: []
-                       };
-                       if (null === ED || void 0 === ED) return TD;
- ... (40 more removed lines; see GitHub link above)
+                       function uJ(UU) {
```

#### 1474. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24139-L24176` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25496) · [Before (L24139-L24176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24139-L24176)

```diff
-                     function rL(DD, ED, aD, cD, mD) {
-                       const kD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => ({
-                         start: DD.index,
-                         end: DD.index + DD[0].length
-                       })));
-                       let TD = "",
-                         vD = 0;
-                       for (const yD of DD.matchAll(VL)) {
-                         var nD, sD, ID, uD;
-                         const [SD, CD, FD, jD, VD] = yD, eD = yD.index, bD = eD + SD.length;
-                         if (kD.some((DD => eD < DD.end && bD > DD.start))) continue;
-                         const WD = UA(DD, eD),
-                           wD = /^drop/i.test(jD) && void 0 === CD && void 0 === FD && PL.test(DD.slice(0, eD)),
-                           MD = void 0 === CD && void 0 === FD ? bL.exec(DD.slice(0, eD)) : null;
-                         if (wD || null === MD && AL.test(WD)) continue;
-                         const AD = DD.slice(bD),
- ... (22 more removed lines; see GitHub link above)
+                       function YJ(UU, pU, aU, EU, cU, XU, dU) {
```

#### 1475. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24178-L24200` → after: `L25498-L25517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25498-L25517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25498-L25517) · [Before (L24178-L24200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24178-L24200)

```diff
-                           matched: qD,
-                           betweenEnd: BD
-                         } = KD.find((DD => {
-                           let {
-                             step: ED
-                           } = DD;
-                           return ED === rD
-                         })), JD = GL(NL(null === CD || void 0 === CD ? void 0 : CD.toLowerCase(), FD, jD), cD), RD = eD + SD.indexOf(jD) - (null !== (ID = null === MD || void 0 === MD || null === (uD = MD[1]) || void 0 === uD ? void 0 : uD.length) && void 0 !== ID ? ID : 0);
-                         let XD = `${JD} `,
-                           oD = bD + PD.length,
-                           LD = bD + PD.length + qD.length;
-                         if (null !== BD) XD = `${JD} ${BD.text} after ${ND.slice(0,qD.length)}`, oD = bD + PD.length + qD.length + BD.length, LD = oD;
-                         else if (!GD) {
-                           const DD = AD.slice(0, PD.length + qD.length),
-                             ED = ND.slice(qD.length),
-                             aD = /^\s*,?\s*(?:but\s+)?before\s+(?:(?:reaching|seeing|getting\s+to|hitting)\s+)?/i.exec(ED),
- ... (7 more removed lines; see GitHub link above)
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
+                           pattern: vJ,
+                           position: [...vU.values()][0].position,
+                           source: "code"
+                         };
+ ... (4 more added lines; see GitHub link above)
```

#### 1476. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24202-L24234` → after: `L25519-L25527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25519-L25527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25519-L25527) · [Before (L24202-L24234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24202-L24234)

```diff
-                         const xD = DD.slice(LD);
-                         wL.test(xD) || (mD.push({
-                           from: DD.slice(RD, oD),
-                           to: XD
-                         }), TD += DD.slice(vD, RD) + XD, vD = oD)
-                       }
-                       return function(DD, ED, aD, cD, mD) {
-                         const kD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => ({
-                           start: DD.index,
-                           end: DD.index + DD[0].length
-                         })));
-                         let TD = "",
-                           vD = 0;
-                         for (const uD of DD.matchAll(WL)) {
-                           var nD, sD, ID;
-                           const [yD, SD] = uD, CD = uD.index, FD = CD + yD.length, jD = nP(DD, CD);
- ... (17 more removed lines; see GitHub link above)
+                         const KU = null === cU ? null : {
+                             ...cU,
+                             codeLines: []
+                           },
+                           VU = new Set;
+                         for (const bU of UU.matchAll(new RegExp(nU.pattern.source, "g"))) {
+                           const aU = [bU[3], bU[5], bU[7]],
+                             cU = aU.filter((UU => /^[xyz]$/.test(UU)));
+                           (cU.length > 0 ? cU.every((aU => !xJ(aU, UU, pU, EU))) : "event" === nU.source ? !HU.has(RJ(aU)) && !AU.isAtEvent(Number(aU[0]), Number(aU[2])) : !HU.has(RJ(aU)) && (null === KU || !ir(Number(aU[0]), Number(aU[2]), KU))) && VU.add(aU.join(", "))
```

#### 1477. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24236-L24238` → after: `L25529-L25533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25529-L25533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25529-L25533) · [Before (L24236-L24238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24236-L24238)

```diff
-                         return TD + DD.slice(vD)
-                       }(TD + DD.slice(vD), ED, aD, cD, mD)
-                     }
+                         return 1 === VU.size ? {
+                           ...nU,
+                           madeUp: [...VU][0]
+                         } : null
+                       }
```

#### 1478. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24240-L24278` → after: `L25535-L25564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25535-L25564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25535-L25564) · [Before (L24240-L24278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24240-L24278)

```diff
-                     function qL(DD, ED) {
-                       return ED.filter((ED => {
-                         const aD = (0, lk.g)(DD, ED.from.anywhere, po).at(-1);
-                         return void 0 !== aD && null !== cL(aD, ED.from) && /^\s+$/.test(DD.slice(aD.index + aD[0].length)) && /\bat\s+(?:the\s+)?$/i.test(DD.slice(0, aD.index))
-                       }))
-                     }
-                     const BL = 15,
-                       JL = /\b(?:only|just|stop|stops|stopped|drop|drops|dropped|dropping|drop-off|dropoff|leave|leaves|left|leaving|quit|quits|lose|loses|lost|losing|loss|give up|gives up|gave up|don't reach|doesn't reach|didn't reach|not reaching|never reach|fail|fails|stall|st … [truncated]
-                       RL = 4e3;
- 
-                     function XL(DD, ED) {
-                       if (null === ED || DD.length > RL) return [];
-                       const aD = TL(ED.flowSteps.filter((DD => DD.isBranch)));
-                       if (0 === aD.length || !JL.test(DD)) return [];
-                       const cD = [];
-                       let mD = 0;
- ... (23 more removed lines; see GitHub link above)
+                       function NJ(UU, pU, aU, EU) {
+                         const cU = new RegExp(String.raw`\bthe\s+(?:${EU.join("|")})\b`, "gi");
+                         return UU.replace(pU ? WJ : fJ, (UU => UU.replace(cU, (UU => {
+                           const pU = `the ${aU}`;
+                           return UU === UU.toUpperCase() ? pU.toUpperCase() : /^The/.test(UU) ? `T${pU.slice(1)}` : pU
+                         }))))
+                       }
+ 
+                       function LJ(UU, pU, aU, EU) {
+                         var cU;
+                         let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
+                         const dU = {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         if (null === pU || void 0 === pU) return dU;
+ ... (14 more added lines; see GitHub link above)
```

#### 1479. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24282-L24295` → after: `L25614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25614) · [Before (L24282-L24295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24282-L24295)

```diff
-                       return cD
-                     }
-                     const oL = 60,
-                       LL = 50,
-                       xL = /\b(?:clear(?:ed)?|complete[ds]?|over|survived|ended|beat|won)\b/i,
-                       iL = String.raw`(?:a\s+player\s+|players\s+|they\s+|someone\s+)`,
-                       zL = String.raw`(?!\s*(?:\+|[-–]\s*\d|to\s+\d))`;
- 
-                     function fL(DD) {
-                       if (DD.length <= LL) return DD;
-                       const ED = (0, fk.n)(DD, LL - 1),
-                         aD = ED.lastIndexOf(" ");
-                       return `${(aD>LL/2?ED.slice(0,aD):ED).replace(/[\s,.;:!?-]+$/,"")}\u2026`
-                     }
+                       const GJ = (0, od.l)("\\w");
```

#### 1480. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24297-L24381` → after: `L25616-L25621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25616-L25621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25616-L25621) · [Before (L24297-L24381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24297-L24381)

```diff
-                     function lL(DD) {
-                       return DD.split(">").map((DD => DD.trim()))
-                     }
-                     const hL = [{
-                       kind: "join",
-                       noun: "welcome",
-                       numberWord: null,
-                       isMessage: DD => "onPlayerJoin" === lL(DD.where)[0],
-                       ideaPlace: null,
-                       mention: null
-                     }, {
-                       kind: "wave",
-                       noun: "wave",
-                       numberWord: "wave",
-                       isMessage: DD => {
-                         let {
- ... (69 more removed lines; see GitHub link above)
+                       function SJ() {
+                         return " "
+                       }
+                       const iJ = /^(?:minutes?|mins?|seconds?|secs?|hours?|days?|weeks?|times?|sessions?|plays?|players?|x|y|z)$/i,
+                         jJ = /^(?:leave|leaves|left|quit|quits|disconnect|disconnected|logout|exit|exits)$/,
+                         eJ = new Map;
```

#### 1481. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24383-L24385` → after: `L25623-L25644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25623-L25644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25623-L25644) · [Before (L24383-L24385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24383-L24385)

```diff
-                     function YL(DD) {
-                       return DD.map((DD => "literal" in DD ? DD.literal : "\u2026")).join("")
-                     }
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

#### 1482. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24387-L24390` → after: `L25646-L25649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25646-L25649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25646-L25649) · [Before (L24387-L24390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24387-L24390)

```diff
-                     function UL(DD) {
-                       const ED = (0, xu.l)(DD);
-                       return /[|&?=<>!,]/.test(ED) ? `(${ED})` : ED
-                     }
+                       function tJ(UU, pU) {
+                         const aU = UU.toLowerCase();
+                         return !iJ.test(UU) && pU.parts.some((UU => UU.length >= 3 && !/^\d/.test(UU) && (aU.length >= 3 && UU.startsWith(aU) || aU.startsWith(UU))))
+                       }
```

#### 1483. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24392-L24396` → after: `L25651-L25666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25651-L25666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25651-L25666) · [Before (L24392-L24396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24392-L24396)

```diff
-                     function pL(DD) {
-                       var ED, aD, cD, mD;
-                       const kD = (0, xu.l)(DD);
-                       return null !== (ED = null !== (aD = null === (cD = /^(.+)\.toString\(\)$/.exec(kD)) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : null === (mD = /^String\((.+)\)$/.exec(kD)) || void 0 === mD ? void 0 : mD[1]) && void 0 !== ED ? ED : DD
-                     }
+                       function JJ(UU, pU) {
+                         if (void 0 !== UU[1]) {
+                           const aU = UU[1].toLowerCase(),
+                             EU = null !== pU.value && pU.value !== pU.plain && (aU === pU.value.toLowerCase() || aU === pU.value.replace(/_/g, " ").toLowerCase());
+                           return {
+                             length: UU[0].length,
+                             word: null,
+                             isValue: EU
+                           }
+                         }
+                         return tJ(UU[2], pU) ? {
+                           length: UU[0].length,
+                           word: UU[2],
+                           isValue: !1
+                         } : null
+                       }
```

#### 1484. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24398-L24400` → after: `L25668-L25671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25668-L25671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25668-L25671) · [Before (L24398-L24400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24398-L24400)

```diff
-                     function gL(DD) {
-                       return (0, xu.l)(DD).replace(/\s+/g, "")
-                     }
+                       function yJ(UU, pU) {
+                         const aU = pU.atStart.exec(UU);
+                         return null === aU ? null : JJ(aU, pU)
+                       }
```

#### 1485. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24402-L24408` → after: `L25673-L25679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25673-L25679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25673-L25679) · [Before (L24402-L24408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24402-L24408)

```diff
-                     function ZL(DD, ED) {
-                       const aD = DD.findIndex(((aD, cD) => {
-                         const mD = DD[cD + 1];
-                         return "literal" in aD && new RegExp(String.raw`\b${ED}\s*[:#]?\s*$`, "i").test(aD.literal) && void 0 !== mD && "code" in mD
-                       }));
-                       return -1 === aD ? -1 : aD + 1
-                     }
+                       function kJ(UU, pU) {
+                         for (const aU of (0, od.e)(UU, pU.anywhere, GJ)) {
+                           const UU = JJ(aU, pU);
+                           if (null !== UU) return UU
+                         }
+                         return null
+                       }
```

#### 1486. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24410-L24414` → after: `L25681-L25692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25681-L25692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25681-L25692) · [Before (L24410-L24414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24410-L24414)

```diff
-                     function OL(DD, ED, aD) {
-                       return DD.map(((DD, cD) => cD === ED ? {
-                         literal: aD
-                       } : DD))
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

#### 1487. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24416-L24435` → after: `L25694-L25700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25694-L25700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25694-L25700) · [Before (L24416-L24435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24416-L24435)

```diff
-                     function dL(DD, ED, aD, cD) {
-                       const mD = YL((null === aD || -1 === ED ? DD.parts : OL(DD.parts, ED, aD)).map((DD => {
-                         var ED;
-                         const aD = "code" in DD ? null === (ED = cD.constants.find((ED => {
-                           let {
-                             name: aD,
-                             declaredWith: cD
-                           } = ED;
-                           return aD === DD.code && ("const" === cD || /^[A-Z][A-Z0-9_]*$/.test(aD))
-                         }))) || void 0 === ED ? void 0 : ED.value : void 0;
-                         return void 0 !== aD && /^\d+(?:\.\d+)?$/.test(aD) ? {
-                           literal: aD
-                         } : DD
-                       })));
-                       if (OJ(mD) && /\p{L}{2}/u.test(mD)) return `"${fL(mD)}"`;
-                       const kD = DD.line.slice(DD.start, DD.end);
- ... (4 more removed lines; see GitHub link above)
+                       function gJ(UU, pU) {
+                         return [UU, ...pU.flowSteps].some((pU => pU.from === UU.from && (0, kd.D)(pU.to).some((UU => jJ.test(UU)))))
+                       }
+                       const mJ = /(\d[\d,]*(?:\.\d+)?)(%|\s+(?:in|of every)\s+100\b)?/g,
+                         wJ = /^\s*(?:of\s+(?:all\s+|your\s+|the\s+)?)?(?:sessions?|plays?|minutes?|mins?|min|seconds?|s|times|deaths?)\b/i,
+                         OJ = /^\s+(?:players|people|kids)\b/i,
+                         Uy = /\b(?:only|about|around|roughly|nearly|almost|over|under|just|of|and|than|to|lose|loses|lost|losing|all|every|those|these|with|but|so|while|whereas|another|other|the|by|has|have|had|are|were|is|was|shows|show|reach|reaches|reached|reaching)\s*$/i;
```

#### 1488. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24437-L24493` → after: `L25702-L25715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25702-L25715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25702-L25715) · [Before (L24437-L24493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24437-L24493)

```diff
-                     function Dx(DD, ED, aD) {
-                       var cD;
-                       const mD = (null !== (cD = DD.messages) && void 0 !== cD ? cD : []).filter((DD => ED.isMessage(DD) && (null === aD || lL(DD.where).includes(aD)))),
-                         kD = 1 === mD.length ? function(DD) {
-                           var ED, aD;
-                           const cD = DD.line,
-                             mD = void 0 === cD || cD.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(cD),
-                             kD = null === mD ? null : (0, bw.z)(cD, mD[0].length);
-                           if (null === mD || null === kD) return null;
-                           const TD = kD.flatMap((ED => {
-                             var aD;
-                             const cD = /^\[\s*(.*?)\s*\]$/.exec(ED),
-                               mD = function(DD) {
-                                 var ED, aD;
-                                 return null !== (ED = null === (aD = function(DD) {
-                                   const ED = [];
- ... (41 more removed lines; see GitHub link above)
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
```

#### 1489. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24495-L24498` → after: `L25717-L25724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25717-L25724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25717-L25724) · [Before (L24495-L24498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24495-L24498)

```diff
-                         }(mD[0]) : null;
-                       return null === kD ? null : {
-                         message: mD[0],
-                         read: kD
+                           const dU = Number(aU[1].replace(/,/g, ""));
+                           (EU || dU >= 10) && pU.push({
+                             value: dU,
+                             isShare: EU,
+                             isOnly: /\b(?:only|just)\s+(?:\w+\s+)?$/i.test(cU)
+                           })
+                         }
+                         return pU
```

#### 1490. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24502-L24718` → after: `L25727-L25728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25727-L25728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25727-L25728) · [Before (L24502-L24718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24502-L24718)

```diff
-                     function Ex(DD) {
-                       var ED;
-                       return new Set([...DD.callbacks, ...null !== (ED = DD.functions) && void 0 !== ED ? ED : []].map((DD => {
-                         let {
-                           name: ED
-                         } = DD;
-                         return ED
-                       })))
-                     }
-                     const ax = /^(?:add|send|show|display|put|broadcast|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:[\w-]+\s+){0,3}?)(?:message|tip|hint|warning|reminder)\s+/i,
-                       cx = /^(?:right\s+)?(?:in|inside|from)\s+(?:the\s+|your\s+)?(?:existing\s+)?`?([A-Za-z_$][\w$]*(?:\s*>\s*[A-Za-z_$][\w$]*)?)`?(?:\s*\([^)]*\))?(?:\s+(?:callback|function|handler|loop|logic|code))?(?!\w)\s*/i,
-                       mx = /\b(?:after\s+\d+\s+(?:seconds?|minutes?)|(?:seconds?|minutes?)\s+(?:after|before|later)|later|if\s+(?:they|the\s+player|players)\s+(?:hasn't|haven't|has\s+not|have\s+not|didn't|don't)|every\s+\d)/i;
- 
-                     function kx(DD, ED) {
-                       var aD;
-                       const cD = OR(DD),
- ... (201 more removed lines; see GitHub link above)
+                       function ay(UU, pU) {
+                         return cy(UU, pU) || UU.isShare && Ey(UU.value, pU.step.share)
```

#### 1491. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24722-L24734` → after: `L25731-L25733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25731-L25733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25731-L25733) · [Before (L24722-L24734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24722-L24734)

```diff
-                     function Sx(DD, ED) {
-                       var aD;
-                       const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.messages) && void 0 !== aD ? aD : [];
-                       if (0 === cD.length) return DD;
-                       const mD = cD.flatMap((DD => [...DD.text.split("\u2026"), fL(DD.text).replace(/\u2026$/, "")].map((DD => DD.trim())).filter((DD => DD.length >= 4))));
-                       return [...cD.flatMap((DD => {
-                         let {
-                           line: ED
-                         } = DD;
-                         return void 0 !== ED && ED.length >= 4 ? [ED] : []
-                       })), ...mD.filter((DD => /\S\s+\S/.test(DD)))].sort(((DD, ED) => ED.length - DD.length)).reduce(((DD, ED) => DD.split(ED).join(" ")), DD).replace(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g, (DD => mD.some((ED => DD.includes(ED))) ? " " : DD))
-                     }
-                     const Cx = /\[\[[^\]\n]*\]\]|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|\b(?:Session Dropoff|Sessions Per Player|Average Session Length)\b/g;
+                       function Ey(UU, pU) {
+                         return Math.abs(UU - pU) <= .6
+                       }
```

#### 1492. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24736-L24780` → after: `L25735-L25738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25735-L25738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25735-L25738) · [Before (L24736-L24780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24736-L24780)

```diff
-                     function Fx(DD, ED) {
-                       return DD.length > 1 && DD === DD.toUpperCase() ? ED.toUpperCase() : /^[A-Z]/.test(DD) ? ED[0].toUpperCase() + ED.slice(1) : ED
-                     }
-                     const jx = /\b(?:come|comes|coming|came) back\b|\breturn\w*\b|\bplay(?:ed|s)? again\b|\bper player\b|\btimes\b/i;
- 
-                     function Vx(DD, ED, aD) {
-                       return DD.replace(/\b(?:play )?(sessions?)\b|\b(?:(your|the|player|players')\s+)?(retention)(\s+rates?)?\b/gi, ((DD, cD, mD, kD, TD, vD) => {
-                         if (void 0 !== cD) return Fx(DD, cD.toLowerCase().endsWith("s") ? "plays" : "play");
-                         const nD = jx.test(function(DD, ED) {
-                           const aD = Math.max(DD.lastIndexOf(". ", ED), DD.lastIndexOf("! ", ED), DD.lastIndexOf("? ", ED)),
-                             cD = DD.slice(ED).search(/[.!?](?:\s|$)/);
-                           return DD.slice(-1 === aD ? 0 : aD + 2, -1 === cD ? DD.length : ED + cD + 1)
-                         }(aD, ED + vD));
-                         return Fx(null !== mD && void 0 !== mD ? mD : kD, void 0 === TD ? nD ? "players coming back" : "keeping players" : nD ? "how many players come back" : "how many players stay")
-                       }))
-                     }
- ... (29 more removed lines; see GitHub link above)
+                       function cy(UU, pU) {
+                         return UU.isShare ? Ey(UU.value, pU.lostShare) || UU.isOnly && Ey(UU.value, pU.step.share) : Math.abs(UU.value - pU.lost) <= Math.max(1, .03 * pU.lost)
+                       }
+                       const Xy = /\b(?:many|most|lots|a lot|half|majority|plenty)\b/i;
```

#### 1493. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24782-L24794` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25740) · [Before (L24782-L24794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24782-L24794)

```diff
-                     function wx(DD, ED) {
-                       var aD, cD, mD;
-                       const {
-                         worldCode: kD,
-                         checkData: TD,
-                         ageBand: vD,
-                         numberFacts: nD,
-                         checkedNumbers: sD,
-                         nextChangeTarget: ID,
-                         journey: uD,
-                         dataFacts: yD,
-                         moreDataFacts: SD
-                       } = ED, CD = WI(kD), FD = RI(kD, CD), jD = XI(zs(kD), FD), VD = XI(function(DD) {
+                       function dy(UU, pU, aU) {
```

#### 1494. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24796-L24827` → after: `L25742-L25771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25742-L25771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25742-L25771) · [Before (L24796-L24827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24796-L24827)

```diff
-                         if (null === DD || void 0 === DD || null === ED) return null;
-                         const aD = new Map,
-                           cD = (0, ts.d)(DD.constants),
-                           mD = new Map;
-                         for (const ID of DD.constants) {
-                           var kD;
-                           mD.set(ID.name, (null !== (kD = mD.get(ID.name)) && void 0 !== kD ? kD : 0) + 1)
-                         }
-                         for (const ID of DD.constants) {
-                           var TD, vD, nD, sD;
-                           if (mD.get(ID.name) > 1) continue;
-                           const DD = (0, ts.t)(ID.value),
-                             kD = ED.get(ID.name),
-                             uD = (0, fk.t)(ID.name),
-                             yD = null !== (TD = ID.usedIn) && void 0 !== TD ? TD : "",
-                             SD = void 0 === kD ? null : null !== (vD = TI(kD)) && void 0 !== vD ? vD : null;
- ... (16 more removed lines; see GitHub link above)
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
+                         return void 0 !== pU ? "infinitive" : /ing$/.test(EU) ? "ing" : /^(?:dropped|stopped|left|gave)$/.test(EU) || "were" === UU || "was" === UU ? "past" : /^(?:drops|stops|quits|leaves|gives)$/.test(EU) ? "singular" : "plural"
+                       }
+ ... (14 more added lines; see GitHub link above)
```

#### 1495. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24829-L24913` → after: `L25773-L25792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25773-L25792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25773-L25792) · [Before (L24829-L24913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24829-L24913)

```diff
-                         return aD
-                       }(kD), FD), eD = XI(wN(kD), FD), bD = null !== (aD = null === TD || void 0 === TD ? void 0 : TD.places) && void 0 !== aD ? aD : ex, WD = null !== (cD = null === nD || void 0 === nD ? void 0 : nD.grounds) && void 0 !== cD ? cD : null, wD = (() => {
-                         const ED = bV(DD, bD, WD, "young" === vD),
-                           aD = BJ(ED.markdown, bD, "young" === vD),
-                           cD = {
-                             markdown: aD.markdown,
-                             repairs: [...ED.repairs, ...aD.repairs],
-                             sourceNotes: aD.notes
-                           };
-                         if ("young" === vD) return cD;
-                         const mD = {
-                             digest: kD,
-                             loggedValues: null === TD || void 0 === TD ? void 0 : TD.loggedValues,
-                             heatmapEvents: null === TD || void 0 === TD ? void 0 : TD.heatmapEvents
-                           },
-                           nD = ZK(cD.markdown, bD, mD),
- ... (69 more removed lines; see GitHub link above)
+                       }
+ 
+                       function by(UU, pU) {
+                         return null !== pU.word && null !== UU.number && tJ(pU.word, UU) ? `${pU.word} ${UU.number}` : pU.isValue && null !== UU.value ? UU.value : UU.plain
+                       }
+                       const Cy = /^\s+and\s+/i;
+ 
+                       function ry(UU, pU, aU) {
+                         const EU = Cy.exec(UU);
+                         if (null === EU) return null;
+                         const cU = UU.slice(EU[0].length),
+                           XU = yJ(cU, pU.to);
+                         if (null !== XU) return {
+                           text: cU.slice(0, XU.length),
+                           length: EU[0].length + XU.length
+                         };
+ ... (4 more added lines; see GitHub link above)
```

#### 1496. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24915-L24954` → after: `L25794-L25801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25794-L25801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25794-L25801) · [Before (L24915-L24954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24915-L24954)

```diff
-                       })(), MD = (() => {
-                         if (null === sD) return null;
-                         const DD = [...(null !== uD && void 0 !== uD ? uD : []).flatMap((DD => [DD.reason, DD.typical])), ...wD.repairs.map((DD => DD.to))];
-                         return PF(sD, null === ID ? DD : [ID.change, ...DD])
-                       })(), AD = new Set((null !== uD && void 0 !== uD ? uD : []).flatMap((DD => "good" === DD.verdict ? [DD.key] : []))), PD = mC(vD), ND = function(DD, ED) {
-                         var aD, cD, mD;
-                         if (null === DD || DD.gameText.length < Uw) return null;
-                         const kD = (null === ED || void 0 === ED ? [] : [...ED.constants.map((DD => {
-                             let {
-                               name: ED,
-                               value: aD
-                             } = DD;
-                             return `${ED} ${aD}`
-                           })), ...(null !== (aD = ED.calls) && void 0 !== aD ? aD : []).flatMap((DD => {
-                             let {
-                               strings: ED
- ... (24 more removed lines; see GitHub link above)
+                       }
+ 
+                       function Ty(UU, pU) {
+                         if (UU.length < 2) return [...UU];
+                         if (pU) {
+                           return 1 === new Set(UU.map((UU => UU.step.to))).size ? [
+                             [...UU].sort(((UU, pU) => pU.lost - UU.lost))[0]
+                           ] : [...UU]
```

#### 1497. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24956-L25005` → after: `L25803-L25848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25803-L25848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25803-L25848) · [Before (L24956-L25005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L24956-L25005)

```diff
-                       }(WD, kD), GD = wD.markdown, tD = null === nD ? GD : lq(GD, nD, AD, "young" === vD, MD).markdown, KD = PD ? sP(tD, (HD = TD, null === HD ? [] : [...HD.flowSteps, ...HD.progressSteps].flatMap((DD => {
-                         const ED = DD.fromPlayers - DD.toPlayers;
-                         return ED > 0 ? [{
-                           from: xA(DD.from),
-                           to: xA(DD.to),
-                           lost: ED,
-                           lostShare: 100 - DD.share
-                         }] : []
-                       }))), nD, kD).markdown : tD;
-                       var HD;
-                       const QD = function(DD, ED, aD) {
-                           const cD = null === ED ? [] : TL([...ED.flowSteps, ...ED.progressSteps]);
-                           if (null === ED || 0 === cD.length) return {
-                             markdown: DD,
-                             repairs: []
-                           };
- ... (34 more removed lines; see GitHub link above)
+                         const aU = UU.filter((UU => !UU.step.isBranch));
+                         return 0 === aU.length ? [...UU] : aU
+                       }
+ 
+                       function fy(UU, pU, aU, EU, cU) {
+                         const XU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => ({
+                           start: UU.index,
+                           end: UU.index + UU[0].length
+                         })));
+                         let dU = "",
+                           HU = 0;
+                         for (const AU of UU.matchAll(Hy)) {
+                           var sU, hU, DU, vU;
+                           const [nU, MU, KU, VU, bU] = AU, CU = AU.index, rU = CU + nU.length;
+                           if (XU.some((UU => CU < UU.end && rU > UU.start))) continue;
+                           const TU = TI(UU, CU),
+ ... (30 more added lines; see GitHub link above)
```

#### 1498. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25007` → after: `L25850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25850) · [Before (L25007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25007)

```diff
-                               change: ED
+                               step: pU
```

#### 1499. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25009-L25068` → after: `L25852-L25867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25852-L25867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25852-L25867) · [Before (L25009-L25068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25009-L25068)

```diff
-                             return {
-                               change: ED,
-                               max: null,
-                               isPositive: !0
-                             }
-                           }))));
-                           return 0 === mD.turns.size ? {
-                             markdown: DD,
-                             turned: 0
-                           } : {
-                             markdown: mD.markdown,
-                             turned: mD.turns.size
-                           }
-                         }(YJ(iX(QD, kD).markdown, kD).markdown, VD).markdown,
-                         qD = jt(rD, VD),
-                         BD = "young" === vD ? function(DD) {
- ... (44 more removed lines; see GitHub link above)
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
```

#### 1500. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25078-L25089` → after: `L25870-L25901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25870-L25901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25870-L25901) · [Before (L25078-L25089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25078-L25089)

```diff
-                         }(BD, ND).markdown : BD,
-                         RD = [...null !== yD && void 0 !== yD ? yD : [], ...null !== SD && void 0 !== SD ? SD : []].flatMap((DD => "deaths" === DD.kind ? [DD.square] : [])),
-                         XD = Uo(JD, kD, WD, RD, bD),
-                         oD = function(DD, ED) {
-                           if (null === ED || void 0 === ED || DD.length > fk.q) return {
-                             markdown: DD,
-                             Dy: []
-                           };
-                           const aD = DD.split("\n"),
-                             cD = [],
-                             mD = KX(aD, ED);
-                           null !== mD && cD.push(mD);
+                           const iU = UU.slice(SU);
+                           vy.test(iU) || (cU.push({
+                             from: UU.slice(NU, GU),
+                             to: LU
+                           }), dU += UU.slice(HU, NU) + LU, HU = GU)
+                         }
+                         return qy(dU + UU.slice(HU), pU, aU, EU, cU)
+                       }
+ 
+                       function Wy(UU, pU) {
+                         return pU.filter((pU => {
+                           const aU = (0, od.e)(UU, pU.from.anywhere, GJ).at(-1);
+                           return void 0 !== aU && null !== JJ(aU, pU.from) && /^\s+$/.test(UU.slice(aU.index + aU[0].length)) && /\bat\s+(?:the\s+)?$/i.test(UU.slice(0, aU.index))
+                         }))
+                       }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 1501. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25091-L25144` → after: `L25903-L25963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25903-L25963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25903-L25963) · [Before (L25091-L25144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25091-L25144)

```diff
-                             TD = null === kD ? -1 : aD.findIndex(((DD, ED) => ED > kD.start && ED < kD.end && Tj.test(DD)));
-                           let vD = !1;
-                           for (let nD = 0; nD < aD.length; nD++) {
-                             if (un.test(aD[nD])) {
-                               vD = !vD;
-                               continue
-                             }
-                             const DD = null !== kD && nD > kD.start && nD < kD.end && (/^\s*\d+[.)]/.test(aD[nD]) || /^\s*[-*+]\s/.test(aD[nD]) && (-1 === TD || nD < TD));
-                             if (vD || DD) continue;
-                             const mD = QX(aD[nD], ED);
-                             null !== mD && (cD.push({
-                               kind: "idea",
-                               feature: mD.feature,
-                               from: aD[nD],
-                               to: mD.to
-                             }), aD[nD] = mD.to)
- ... (38 more removed lines; see GitHub link above)
+                             WU = null === rU ? dy(VU, CU, TU) : null !== (sU = pU.find((UU => fU.some((pU => cy(pU, UU)))))) && void 0 !== sU ? sU : null;
+                           if (null === WU || gJ(WU.step, aU)) continue;
+                           const qU = kJ(UU, WU.from),
+                             lU = /[_:]/.test(WU.to.plain) ? `\`${WU.step.to}\`` : WU.to.plain,
+                             RU = `${Vy(Ky(void 0,void 0,nU),EU)} ${null===qU?lU:by(WU.to,qU)}`,
+                             FU = MU - (null !== (hU = null === rU || void 0 === rU || null === (DU = rU[1]) || void 0 === DU ? void 0 : DU.length) && void 0 !== hU ? hU : 0);
+                           cU.push({
+                             from: UU.slice(FU, KU),
+                             to: RU
+                           }), dU += UU.slice(HU, FU) + RU, HU = KU
+                         }
+                         return dU + UU.slice(HU)
+                       }
+ 
+                       function ly(UU, pU, aU) {
+                         const EU = null === pU ? [] : oJ([...pU.flowSteps, ...pU.progressSteps]);
+ ... (45 more added lines; see GitHub link above)
```

#### 1502. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25146-L25394` → after: `L25965-L26077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25965-L26077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25965-L26077) · [Before (L25146-L25394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25146-L25394)

```diff
-                         }(oD, kD, null !== (mD = null === ND || void 0 === ND ? void 0 : ND.text) && void 0 !== mD ? mD : null, LD).markdown,
-                         iD = (DD => {
-                           const ED = function(DD, ED) {
-                               var aD;
-                               if (null === ED || void 0 === ED || DD.length > fk.q || 0 === (null !== (aD = ED.messages) && void 0 !== aD ? aD : []).length) return {
-                                 markdown: DD,
-                                 upgrades: []
-                               };
-                               const cD = DD.split("\n"),
-                                 mD = [],
-                                 kD = yx(cD, ED);
-                               null !== kD && mD.push(kD);
-                               const TD = Cj(cD),
-                                 vD = null === TD ? -1 : cD.findIndex(((DD, ED) => ED > TD.start && ED < TD.end && un.test(DD))),
-                                 nD = null === TD ? -1 : -1 === vD ? TD.end : vD;
-                               let sD = !1,
- ... (233 more removed lines; see GitHub link above)
+                         }
+                         return EU
+                       }
+                       const Zy = 60,
+                         xy = 50,
+                         zy = /\b(?:clear(?:ed)?|complete[ds]?|over|survived|ended|beat|won)\b/i,
+                         By = String.raw`(?:a\s+player\s+|players\s+|they\s+|someone\s+)`,
+                         uy = String.raw`(?!\s*(?:\+|[-–]\s*\d|to\s+\d))`;
+ 
+                       function Yy(UU) {
+                         if (UU.length <= xy) return UU;
+                         const pU = (0, kd.o)(UU, xy - 1),
+                           aU = pU.lastIndexOf(" ");
+                         return `${(aU>xy/2?pU.slice(0,aU):pU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       }
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 1503. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25396-L25441` → after: `L26079-L26080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26079-L26080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26079-L26080) · [Before (L25396-L25441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25396-L25441)

```diff
-                         })(),
-                         lD = null !== MD && function(DD, ED, aD) {
-                           const cD = DD.flatMap((DD => Uq(DD, ED)));
-                           return !DD.some((DD => DD.split("\n").some((DD => sw(DD, aD).length > 0)))) && cD.length > 0 && cD.every((DD => DD.isChecked))
-                         }(null === zD ? [xD] : [zD.summary, ...zD.sections.flatMap((DD => "trackNext" === DD.key ? [] : [DD.markdown]))], MD, AD),
-                         hD = null === zD ? null : wo(MR(zD, function(DD, ED) {
-                           if (null === DD || void 0 === DD) return {};
-                           const aD = [
-                               ["welcome", ER(DD)],
-                               ["shop", vR(DD, ED)],
-                               ["boss", IR(DD, ED)],
-                               ["roundTime", jR(DD)],
-                               ["winMessage", aR(DD)],
-                               ["deathMessage", mR(DD)]
-                             ],
-                             cD = {};
- ... (30 more removed lines; see GitHub link above)
+                         }
+                         return pU.push(UU.slice(cU).trim()), pU.every((UU => "" !== UU)) ? pU : null
```

#### 1504. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25468-L25470` → after: `L26083-L26093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26083-L26093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26083-L26093) · [Before (L25468-L25470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25468-L25470)

```diff
-                     function Lx(DD, ED) {
-                       return new RegExp(`(?:^|[^\\w$])${(0,fk.g)(ED)}(?![\\w$])`, "i").test(DD)
-                     }
+                       function Sy(UU) {
+                         var pU, aU;
+                         return null !== (pU = null === (aU = Gy(UU)) || void 0 === aU ? void 0 : aU.map((UU => {
+                           const pU = /^(["'])((?:(?!\1)[^\\]|\\.)*)\1$/.exec(UU);
+                           return null === pU ? {
+                             code: UU
+                           } : {
+                             literal: pU[2].replace(/\\(.)/g, "$1")
+                           }
+                         }))) && void 0 !== pU ? pU : null
+                       }
```

#### 1505. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25472-L25474` → after: `L26095-L26097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26095-L26097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26095-L26097) · [Before (L25472-L25474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25472-L25474)

```diff
-                     function xx(DD) {
-                       return DD.where.includes(";") || DD.where.includes("(+") || "" === DD.where.trim() ? null : DD.where.split(">").map((DD => DD.trim()))
-                     }
+                       function iy(UU) {
+                         return UU.map((UU => "literal" in UU ? UU.literal : "\u2026")).join("")
+                       }
```

#### 1506. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25476-L25481` → after: `L26099-L26108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26099-L26108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26099-L26108) · [Before (L25476-L25481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25476-L25481)

```diff
-                     function ix(DD) {
-                       return (0, lk.g)(DD, /[A-Za-z_$][\w$]*(?![\w$])/g, lk.l).map((DD => {
-                         let [ED] = DD;
-                         return ED
-                       }))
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

#### 1507. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25483-L25491` → after: `L26110-L26112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26110-L26112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26110-L26112) · [Before (L25483-L25491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25483-L25491)

```diff
-                     function zx(DD) {
-                       var ED;
-                       const aD = String.raw`\(?\s*([A-Za-z_$][\w$]*)\s*(?:([+-])\s*(\d+))?\s*\)?`,
-                         cD = null !== (ED = new RegExp(String.raw`^\s*${aD}\s*===?\s*(-?\d+)\s*$`).exec(DD)) && void 0 !== ED ? ED : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${aD}\s*$`).exec(DD);
-                       if (null === cD) return null;
-                       const [mD, kD, TD, vD] = /^-?\d/.test(cD[1]) ? [cD[2], cD[3], cD[4], cD[1]] : [cD[1], cD[2], cD[3], cD[4]], nD = void 0 === TD ? 0 : Number(TD) * ("-" === kD ? -1 : 1);
-                       return {
-                         name: mD,
-                         value: Number(vD) - nD
+                       function ey(UU) {
+                         const pU = (0, Qn.l)(UU);
+                         return /[|&?=<>!,]/.test(pU) ? `(${pU})` : pU
```

#### 1508. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25495-L25505` → after: `L26115-L26119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26115-L26119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26115-L26119) · [Before (L25495-L25505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25495-L25505)

```diff
-                     function fx(DD, ED) {
-                       var aD;
-                       const cD = new Set([...ED.callbacks, ...null !== (aD = ED.functions) && void 0 !== aD ? aD : []].map((DD => {
-                           let {
-                             name: ED
-                           } = DD;
-                           return ED
-                         }))),
-                         mD = ix(DD.replace(/"[^"]*"|'[^']*'/g, " ").replace(/[`*]/g, " "));
-                       return new Set(mD.filter((DD => cD.has(DD))))
-                     }
+                       function Qy(UU) {
+                         var pU, aU, EU, cU;
+                         const XU = (0, Qn.l)(UU);
+                         return null !== (pU = null !== (aU = null === (EU = /^(.+)\.toString\(\)$/.exec(XU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : null === (cU = /^String\((.+)\)$/.exec(XU)) || void 0 === cU ? void 0 : cU[1]) && void 0 !== pU ? pU : UU
+                       }
```

#### 1509. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25507-L25539` → after: `L26121-L26131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26121-L26131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26121-L26131) · [Before (L25507-L25539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25507-L25539)

```diff
-                     function lx(DD, ED, aD) {
-                       return DD.flatMap((DD => {
-                         const cD = function(DD, ED) {
-                           let aD = null;
-                           for (const cD of ED.events) {
-                             const ED = cD.eventType,
-                               mD = xx(cD);
-                             if (!cD.isLiteralType || null !== aD && aD.event.eventType.length >= ED.length) continue;
-                             const kD = new RegExp(`^${(0,fk.g)(ED)} (\\d{1,4})$`).exec(DD);
-                             if (DD === ED) aD = {
-                               event: cD,
-                               value: null,
-                               phrase: ED,
-                               path: mD
-                             };
-                             else if (DD.startsWith(`${ED}: `) && DD.length > ED.length + 2) {
- ... (17 more removed lines; see GitHub link above)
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
```

#### 1510. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25541-L25544` → after: `L26133-L26135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26133-L26135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26133-L26135) · [Before (L25541-L25544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25541-L25544)

```diff
-                         }(DD, aD);
-                         return null !== cD && Lx(ED, cD.phrase) ? [cD] : []
-                       }))
-                     }
+                         }
+                         return -1
+                       }
```

#### 1511. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25546-L25548` → after: `L26137-L26139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26137-L26139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26137-L26139) · [Before (L25546-L25548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25546-L25548)

```diff
-                     function hx(DD) {
-                       return Mx.has(DD) || xu.c.test(DD)
-                     }
+                       function Jy(UU) {
+                         return (0, Qn.l)(UU).replace(/\s+/g, "")
+                       }
```

#### 1512. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25550-L25560` → after: `L26141-L26147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26141-L26147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26141-L26147) · [Before (L25550-L25560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25550-L25560)

```diff
-                     function Yx(DD, ED, aD, cD, mD) {
-                       var kD;
-                       if (null === DD || null === ED || null === cD || void 0 === cD || DD.length > fk.r || "" === DD.trim()) return null;
-                       if (Px.test(ED) || !XF(DD).isBalanced) return null;
-                       const TD = lx(mD, `${aD}\n${ED}`, cD)[0],
-                         vD = null === TD || void 0 === TD ? void 0 : TD.event.at;
-                       if (void 0 === TD || void 0 === vD || !Mx.has(TD.path[0])) return null;
-                       const nD = TD.path[TD.path.length - 1],
-                         sD = fx(ED, cD),
-                         ID = sD.has(nD) && [...sD].every((DD => TD.path.includes(DD))),
-                         uD = function(DD, ED) {
+                       function yy(UU) {
+                         var pU, aU;
+                         const EU = UU.line,
+                           cU = void 0 === EU || EU.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(EU),
+                           XU = null === cU ? null : (0, CR.z)(EU, cU[0].length);
+                         if (null === cU || null === XU) return null;
+                         const dU = XU.flatMap((pU => {
```

#### 1513. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25562-L25639` → after: `L26149-L26171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26149-L26171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26149-L26171) · [Before (L25562-L25639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25562-L25639)

```diff
-                           const cD = [...ED.callbacks, ...null !== (aD = ED.functions) && void 0 !== aD ? aD : []].filter((ED => ED.name === DD));
-                           return 1 === cD.length ? cD[0] : null
-                         }(nD, cD);
-                       if (!ID || null === uD || void 0 === uD.body) return null;
-                       const yD = Cu(DD);
-                       if (NP(DD) || Nx.test(yD)) return null;
-                       const SD = oM(DD, rM(DD)),
-                         CD = null === SD ? null : null === SD.cond ? [] : function(DD) {
-                           const ED = rM(DD);
-                           if (/\|\||\?(?!\.)/.test(ED)) return null;
-                           const aD = [];
-                           let cD = 0,
-                             mD = 0;
-                           for (let kD = 0; kD < ED.length; kD++) {
-                             const TD = ED[kD];
-                             "([{".includes(TD) ? cD++ : ")]}".includes(TD) ? cD-- : 0 === cD && ED.startsWith("&&", kD) && (aD.push(DD.slice(mD, kD).trim()), mD = kD + 2, kD++)
- ... (62 more removed lines; see GitHub link above)
+                           const EU = /^\[\s*(.*?)\s*\]$/.exec(pU),
+                             cU = Sy(null !== (aU = null === EU || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : pU);
+                           return null !== cU && iy(cU) === UU.text ? [{
+                             arg: pU,
+                             parts: cU,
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
+ ... (7 more added lines; see GitHub link above)
```

#### 1514. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25641-L25661` → after: `L26173-L26193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26173-L26193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26173-L26193) · [Before (L25641-L25661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25641-L25661)

```diff
-                     }
-                     const Ux = [];
- 
-                     function px(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "prose";
-                       const {
-                         codeNames: mD,
-                         apiNames: kD,
-                         t: TD
-                       } = aD;
-                       if (null === mD) return [DD];
-                       const vD = TD(null === kD ? "Not in your code or the game API calls Studio checked" : "Not one of Bloxd's game API calls");
-                       return function(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "prose",
-                           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-                         const mD = "prose" === aD ? null : cF.exec(DD.trim());
- ... (5 more removed lines; see GitHub link above)
+ 
+                       function ky(UU, pU) {
+                         const aU = UU.findIndex(((aU, EU) => {
+                           const cU = UU[EU + 1];
+                           return "literal" in aU && new RegExp(String.raw`\b${pU}\s*[:#]?\s*$`, "i").test(aU.literal) && void 0 !== cU && "code" in cU
+                         }));
+                         return -1 === aU ? -1 : aU + 1
+                       }
+ 
+                       function oy(UU, pU, aU) {
+                         return UU.map(((UU, EU) => EU === pU ? {
+                           literal: aU
+                         } : UU))
+                       }
+ 
+                       function gy(UU, pU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 1515. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25664-L25679` → after: `L26196-L26199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26196-L26199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26196-L26199) · [Before (L25664-L25679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25664-L25679)

```diff
-                         const kD = [];
-                         let TD = 0;
-                         for (const vD of (0, lk.g)(DD, aF, lk.l)) nF(vD[0], ED, aD, cD) || (vD.index > TD && kD.push({
-                           text: DD.slice(TD, vD.index),
-                           isUnknown: !1
-                         }), kD.push(IF(vD[0], vD[0])), TD = vD.index + vD[0].length);
-                         return (TD < DD.length || 0 === kD.length) && kD.push({
-                           text: DD.slice(TD),
-                           isUnknown: !1
-                         }), kD
-                       }(DD, mD, cD, kD).map(((DD, aD) => DD.isUnknown ? (0, QD.jsx)("span", {
-                         className: "StudioAiUnknownCodeName",
-                         title: !0 === DD.isApiCall ? vD : TD("Not found in your code"),
-                         children: DD.text
-                       }, `${ED}-name-${aD}`) : DD.text))
-                     }
+                         return [...UU, {
+                           literal: `. ${pU}`
+                         }]
+                       }
```

#### 1516. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25681-L25706` → after: `L26201-L26218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26201-L26218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26201-L26218) · [Before (L25681-L25706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25681-L25706)

```diff
-                     function gx(DD, ED, aD, cD) {
-                       const {
-                         checkedNumbers: mD,
-                         t: kD
-                       } = cD;
-                       return null === mD ? px(DD, aD, cD) : function(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-                         const cD = [];
-                         let mD = 0;
-                         for (const kD of QF(DD, ED, aD)) kD.isChecked || (kD.index > mD && cD.push({
-                           text: DD.slice(mD, kD.index),
-                           isUnchecked: !1
-                         }), cD.push({
-                           text: kD.raw,
-                           isUnchecked: !0
-                         }), mD = kD.index + kD.raw.length);
- ... (10 more removed lines; see GitHub link above)
+                       function my(UU, pU, aU, EU) {
+                         const cU = iy((null === aU || -1 === pU ? UU.parts : oy(UU.parts, pU, aU)).map((UU => {
+                           var pU;
+                           const aU = "code" in UU ? null === (pU = EU.constants.find((pU => {
+                             let {
+                               name: aU,
+                               declaredWith: EU
+                             } = pU;
+                             return aU === UU.code && ("const" === EU || /^[A-Z][A-Z0-9_]*$/.test(aU))
+                           }))) || void 0 === pU ? void 0 : pU.value : void 0;
+                           return void 0 !== aU && /^\d+(?:\.\d+)?$/.test(aU) ? {
+                             literal: aU
+                           } : UU
+                         })));
+                         if (be(cU) && /\p{L}{2}/u.test(cU)) return `"${Yy(cU)}"`;
+                         const XU = UU.line.slice(UU.start, UU.end);
+ ... (2 more added lines; see GitHub link above)
```

#### 1517. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25708-L25710` → after: `L26220-L26228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26220-L26228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26220-L26228) · [Before (L25708-L25710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25708-L25710)

```diff
-                     function Zx(DD, ED) {
-                       return null === DD.suggestion ? ED("Not a Bloxd item") : `${ED("Not a Bloxd item")}: ${ED("Bloxd writes it")} "${DD.suggestion}"`
-                     }
+                       function wy(UU, pU, aU) {
+                         var EU;
+                         const cU = (null !== (EU = UU.messages) && void 0 !== EU ? EU : []).filter((UU => pU.isMessage(UU) && (null === aU || Ny(UU.where).includes(aU)))),
+                           XU = 1 === cU.length ? yy(cU[0]) : null;
+                         return null === XU ? null : {
+                           message: cU[0],
+                           read: XU
+                         }
+                       }
```

#### 1518. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25712-L25726` → after: `L26230-L26241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26230-L26241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26230-L26241) · [Before (L25712-L25726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25712-L25726)

```diff
-                     function Ox(DD, ED, aD, cD) {
-                       const {
-                         itemNames: mD,
-                         t: kD
-                       } = aD, TD = null === mD ? [] : ew(DD, mD.bloxd, mD.game, "code");
-                       if (0 === TD.length) return px(DD, ED, aD, cD);
-                       const vD = [];
-                       let nD = 0;
-                       for (const sD of TD) vD.push(...px(DD.slice(nD, sD.start), `${ED}-${nD}`, aD, cD)), vD.push((0, QD.jsx)("span", {
-                         className: "StudioAiUnknownItem",
-                         title: Zx(sD, kD),
-                         children: DD.slice(sD.start, sD.end)
-                       }, `${ED}-item-${sD.start}`)), nD = sD.end;
-                       return vD.push(...px(DD.slice(nD), `${ED}-${nD}`, aD, cD)), vD
-                     }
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
```

#### 1519. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25728-L25735` → after: `L26243-L26273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26243-L26273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26243-L26273) · [Before (L25728-L25735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25728-L25735)

```diff
-                     function dx(DD, ED, aD, cD, mD, kD) {
-                       const TD = [];
-                       let vD = 0;
-                       for (const {
-                           start: nD,
-                           end: sD,
-                           className: ID,
-                           title: uD
+                       function Ek(UU, pU) {
+                         var aU;
+                         const EU = FQ(UU),
+                           cU = null === EU || "" !== EU.joinStep ? null : Uk.exec(EU.text);
+                         if (null === EU || null === cU || VQ.test(null !== (aU = cU[1]) && void 0 !== aU ? aU : "") || ak.test(EU.text)) return null;
+                         const XU = Oy(pU);
+                         let dU = EU.text.slice(cU[0].length),
+                           HU = null,
+                           sU = null;
+                         for (let bU = 0; bU < 3; bU++) {
+                           const UU = pk.exec(dU),
+                             pU = null === UU ? [] : Ny(UU[1]),
+                             aU = pU.every((UU => XU.has(UU)));
+                           if (null !== UU && null === sU && aU) {
+                             sU = pU[pU.length - 1], dU = dU.slice(UU[0].length).replace(/^,\s*/, "");
+                             continue
+ ... (15 more added lines; see GitHub link above)
```

#### 1520. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25737-L25744` → after: `L26275-L26285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26275-L26285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26275-L26285) · [Before (L25737-L25744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25737-L25744)

```diff
-                         of kD) {
-                         const kD = Math.max(nD - aD, vD),
-                           yD = Math.min(sD - aD, DD.length);
-                         yD <= kD || (kD > vD && TD.push(...gx(DD.slice(vD, kD), ED + DD.slice(0, vD), `${cD}-${vD}`, mD)), TD.push((0, QD.jsx)("span", {
-                           className: ID,
-                           title: uD,
-                           children: DD.slice(kD, yD)
-                         }, `${cD}-marked-${kD}`)), vD = yD)
+                         const hU = null === HU ? null : qQ(dU),
+                           DU = null === HU ? null : wy(pU, HU.moment, sU);
+                         if (null === HU || null === hU || null === DU || /\bapi\.\w|\b(?:sendMessage|broadcastMessage|sendFlyingMiddleMessage)\b/.test(hU.after)) return null;
+                         const {
+                           moment: vU,
+                           number: AU
+                         } = HU, nU = null === vU.numberWord ? -1 : ky(DU.read.parts, vU.numberWord), MU = my(DU.read, nU, AU, pU);
+                         if (null === MU) return null;
+                         const KU = null === AU ? "" : `at ${vU.numberWord} ${AU} `,
+                           VU = `hange your ${vU.noun} message (${MU}) so ${KU}it also ${hU.verb} ${hU.after}`;
+                         return `${EU.head}${/^[A-Z]/.test(EU.text)?"C":"c"}${VU}`
```

#### 1521. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25746-L25747` → after: `L26287-L26296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26287-L26296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26287-L26296) · [Before (L25746-L25747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25746-L25747)

```diff
-                       return 0 === vD ? gx(DD, ED, cD, mD) : (vD < DD.length && TD.push(...gx(DD.slice(vD), ED + DD.slice(0, vD), `${cD}-${vD}`, mD)), TD)
-                     }
+                       const ck = {
+                           sendMessage: 1,
+                           broadcastMessage: 0,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         Xk = /^(\s*)(?:if\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*)?api\.(\w+)\s*\(/,
+                         dk = /^\s*api\.\w+\s*\([^{};]*\)\s*;?\s*$/,
+                         Hk = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using|tell|tells)\b[^.!?]*\b(?:message|text|tip|hint|warning|chat)\b/i,
+                         sk = /\b(?:place|put|paste|add)\s+(?:this|the)\s+(?:code|line)\b|\bchange\s+the\s+(?:message\s+)?text\s+to\b/i,
+                         hk = /\b(?:check it worked|how to check|target)\b/i;
```

#### 1522. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25749-L25762` → after: `L26298-L26322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26298-L26322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26298-L26322) · [Before (L25749-L25762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25749-L25762)

```diff
-                     function Di(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       const cD = ED.note.split("`");
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiConstantNote",
-                         title: `${aD("What your code says")}: ${ED.hint}`,
-                         children: ["(", 1 === cD.length ? aD(ED.note) : cD.map(((DD, ED) => ED % 2 === 1 ? (0, QD.jsx)("code", {
-                           children: DD
-                         }, ED) : DD)), ")"]
-                       })
-                     }
+                       function Dk(UU) {
+                         var pU, aU;
+                         const EU = UU.filter((UU => {
+                             const pU = Xk.exec(UU);
+                             return null !== pU && Object.hasOwn(ck, pU[3])
+                           })),
+                           cU = 1 === EU.length ? EU[0] : null,
+                           XU = null === cU ? null : Xk.exec(cU),
+                           dU = null === XU ? null : (0, CR.z)(cU, XU[0].length),
+                           HU = null === XU ? -1 : ty(cU, XU[0].length);
+                         if (null === XU || null === dU || -1 === HU || !/^\s*;?\s*(?:\/\/.*)?$/.test(cU.slice(HU + 1))) return null;
+                         const sU = UU.filter((UU => UU !== cU)),
+                           hU = (0, CR.g)(dU[ck[XU[3]]], new Map),
+                           DU = sU.every((UU => dk.test(UU)));
+                         return null === hU || "" === hU.trim() || hU.includes("\\") || !DU || void 0 !== XU[2] && sU.length > 0 ? null : {
+                           line: cU,
+ ... (9 more added lines; see GitHub link above)
```

#### 1523. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25764-L25774` → after: `L26324-L26328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26324-L26328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26324-L26328) · [Before (L25764-L25774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25764-L25774)

```diff
-                     function Ei(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiBumpNote",
-                         title: `${aD("Worked out by Studio from your code")}:\n${ED.hint}`,
-                         children: ["(", ED.text, ")"]
-                       })
-                     }
+                       function vk(UU, pU, aU, EU) {
+                         var cU;
+                         const XU = null === (cU = /^\s*api\.(\w+)\s*\(/.exec(pU.line)) || void 0 === cU ? void 0 : cU[1];
+                         return void 0 === XU || "broadcastMessage" === XU === (null === UU.player) && (null === UU.player || (0, CR.w)(UU.player, pU.line, aU, EU))
+                       }
```

#### 1524. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25776-L25796` → after: `L26330-L26357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26330-L26357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26330-L26357) · [Before (L25776-L25796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25776-L25796)

```diff
-                     function ai(DD, ED, aD) {
-                       const cD = [],
-                         mD = function(DD, ED) {
-                           const {
-                             t: aD,
-                             itemNames: cD
-                           } = ED, mD = sw(DD, ED.goodStages).map((DD => ({
-                             ...DD,
-                             className: "StudioAiOverstatement",
-                             title: aD("Studio's numbers say otherwise")
-                           }))), kD = null === cD ? [] : ew(DD, cD.bloxd, cD.game).map((DD => ({
-                             start: DD.start,
-                             end: DD.end,
-                             className: "StudioAiUnknownItem",
-                             title: Zx(DD, aD)
-                           }))), TD = [];
- ... (5 more removed lines; see GitHub link above)
+                       function Ak(UU, pU) {
+                         var aU, EU, cU, XU;
+                         const dU = cr(UU),
+                           HU = null === dU ? -1 : UU.findIndex(((UU, pU) => pU > dU.start && pU < dU.end && ED.test(UU))),
+                           sU = -1 === HU ? -1 : UU.findIndex(((UU, pU) => pU > HU && pU < dU.end && /^\s*```\s*$/.test(UU))),
+                           hU = -1 === sU ? -1 : UU.findIndex(((UU, pU) => pU > sU && pU < dU.end && gC.test(UU)));
+                         if (null === dU || -1 === hU) return null;
+                         const DU = gC.exec(UU[hU])[2].replace(/[`*]/g, ""),
+                           vU = Oy(pU),
+                           AU = [...DU.matchAll(/[A-Za-z_$][\w$]*/g)].flatMap((UU => {
+                             let [pU] = UU;
+                             return vU.has(pU) ? [pU] : []
+                           })),
+                           nU = UU.slice(HU + 1, sU).filter((UU => "" !== UU.trim() && !/^\s*\/\//.test(UU))),
+                           MU = Dk(nU);
+                         if (0 === AU.length || null === MU || /\b(?:replace|instead)\b/i.test(DU)) return null;
+ ... (12 more added lines; see GitHub link above)
```

#### 1525. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25798-L25801` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26359) · [Before (L25798-L25801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25798-L25801)

```diff
-                               constant: ED,
-                               from: aD,
-                               to: cD,
-                               end: mD
+                               moment: pU
```

#### 1526. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25803-L25819` → after: `L26361-L26423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26361-L26423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26361-L26423) · [Before (L25803-L25819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25803-L25819)

```diff
-                             return fs(ED, aD, cD, mD)
-                           }))
-                         }(DD, aD.constantDirections);
-                       let TD = 0;
-                       const vD = DD => {
-                           for (; TD < kD.length && kD[TD].end <= DD; TD++) cD.push(" ", (0, QD.jsx)(Di, {
-                             note: kD[TD],
-                             t: aD.t
-                           }, `${ED}-note-${TD}`))
-                         },
-                         nD = (nD, sD) => {
-                           let ID = nD;
-                           for (; ID < sD;) {
-                             var uD, yD;
-                             const nD = Math.min(sD, Math.max(ID, null !== (uD = null === (yD = kD[TD]) || void 0 === yD ? void 0 : yD.end) && void 0 !== uD ? uD : sD));
-                             nD > ID && cD.push(...dx(DD.slice(ID, nD), DD.slice(0, ID), ID, `${ED}-${ID}`, aD, mD)), ID = nD, vD(ID)
- ... (1 more removed lines; see GitHub link above)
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
+ ... (47 more added lines; see GitHub link above)
```

#### 1527. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25821-L25854` → after: `L26425-L26454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26425-L26454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26425-L26454) · [Before (L25821-L25854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25821-L25854)

```diff
-                       let sD = 0;
-                       for (const SD of DD.matchAll(KH.h)) {
-                         SD.index > sD && nD(sD, SD.index);
-                         const [, kD, TD, CD, FD, jD, VD] = SD, eD = `${ED}-${SD.index}`, bD = DD.slice(0, SD.index);
-                         if (void 0 !== kD) cD.push((0, KH.i)(kD, TD));
-                         else if (void 0 !== CD || void 0 !== FD) {
-                           var ID;
-                           cD.push((0, QD.jsx)("strong", {
-                             children: dx(null !== (ID = null !== CD && void 0 !== CD ? CD : FD) && void 0 !== ID ? ID : "", bD, SD.index + 2, eD, aD, mD)
-                           }, eD))
-                         } else if (void 0 !== jD) cD.push((0, QD.jsx)("em", {
-                           children: dx(jD, bD, SD.index + 1, eD, aD, mD)
-                         }, eD));
-                         else {
-                           const DD = mD.find((DD => {
-                               let {
- ... (18 more removed lines; see GitHub link above)
+                         const EU = UU.split("\n"),
+                           cU = [],
+                           XU = Ak(EU, pU);
+                         null !== XU && cU.push(XU);
+                         const dU = cr(EU),
+                           HU = null === dU ? -1 : EU.findIndex(((UU, pU) => pU > dU.start && pU < dU.end && ED.test(UU))),
+                           sU = null === dU ? -1 : -1 === HU ? dU.end : HU;
+                         let hU = !1,
+                           DU = !1;
+                         for (let vU = 0; vU < EU.length; vU++) {
+                           const UU = EU[vU];
+                           if (ED.test(UU)) {
+                             DU = !DU;
+                             continue
+                           }!DU && /^##\s/.test(UU) && (hU = /track|measure/i.test(UU));
+                           const aU = null !== dU && vU > dU.start && vU < dU.end && (/^\s*\d+[.)]/.test(UU) || vU < sU);
+ ... (14 more added lines; see GitHub link above)
```

#### 1528. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25862-L25901` → after: `L26458-L26470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26458-L26470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26458-L26470) · [Before (L25862-L25901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25862-L25901)

```diff
-                     function ci(DD) {
-                       let {
-                         link: ED,
-                         context: aD,
-                         selection: cD = null
-                       } = DD;
-                       const {
-                         onOpenStat: mD,
-                         days: kD,
-                         t: TD
-                       } = aD, vD = TD(ED.labelKey, {
-                         days: kD
-                       }), nD = aD.isKid ? gt[ED.key] : void 0, sD = (0, QD.jsxs)(QD.Fragment, {
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: ED.icon,
-                           "aria-hidden": !0
- ... (24 more removed lines; see GitHub link above)
+                       function Mk(UU, pU) {
+                         var aU;
+                         const EU = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.messages) && void 0 !== aU ? aU : [];
+                         if (0 === EU.length) return UU;
+                         const cU = EU.flatMap((UU => [...UU.text.split("\u2026"), Yy(UU.text).replace(/\u2026$/, "")].map((UU => UU.trim())).filter((UU => UU.length >= 4))));
+                         return [...EU.flatMap((UU => {
+                           let {
+                             line: pU
+                           } = UU;
+                           return void 0 !== pU && pU.length >= 4 ? [pU] : []
+                         })), ...cU.filter((UU => /\S\s+\S/.test(UU)))].sort(((UU, pU) => pU.length - UU.length)).reduce(((UU, pU) => UU.split(pU).join(" ")), UU).replace(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g, (UU => cU.some((pU => UU.includes(pU))) ? " " : UU))
+                       }
+                       const Kk = /\[\[[^\]\n]*\]\]|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|\b(?:Session Dropoff|Sessions Per Player|Average Session Length)\b/g;
```

#### 1529. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25903-L25968` → after: `L26472-L26473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26472-L26473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26472-L26473) · [Before (L25903-L25968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25903-L25968)

```diff
-                     function si(DD, ED) {
-                       const aD = [],
-                         cD = DD.replace(mi, ((DD, ED) => ki.test(ED) ? DD : ED.startsWith("[[") && ED.endsWith("]]") && null !== Ka(ED.slice(2, -2)) ? ED : (aD.push(DD), Ti + String.fromCharCode(vi + aD.length - 1)))),
-                         mD = function(DD) {
-                           const ED = [],
-                             aD = [];
-                           let cD = 0;
-                           const mD = DD => {
-                             const aD = ED[ED.length - 1];
-                             "" !== DD && ("text" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.text += DD : ED.push({
-                               kind: "text",
-                               text: DD
-                             }))
-                           };
-                           for (const vD of DD.matchAll(Pa)) {
-                             var kD, TD;
- ... (50 more removed lines; see GitHub link above)
+                       function Vk(UU, pU) {
+                         return UU.length > 1 && UU === UU.toUpperCase() ? pU.toUpperCase() : /^[A-Z]/.test(UU) ? pU[0].toUpperCase() + pU.slice(1) : pU
```

#### 1530. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25970` → after: `L26475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26475) · [Before (L25970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25970)

```diff
-                     }
+                       const bk = /\b(?:come|comes|coming|came) back\b|\breturn\w*\b|\bplay(?:ed|s)? again\b|\bper player\b|\btimes\b/i;
```

#### 1531. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25972-L25975` → after: `L26477-L26483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26477-L26483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26477-L26483) · [Before (L25972-L25975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25972-L25975)

```diff
-                     function Ii(DD) {
-                       return si(DD, !1).parts.map((DD => "text" === DD.kind ? DD.text : "")).join("")
-                     }
-                     const ui = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
+                       function Ck(UU, pU, aU) {
+                         return UU.replace(/\b(?:play )?(sessions?)\b|\b(?:(your|the|player|players')\s+)?(retention)(\s+rates?)?\b/gi, ((UU, EU, cU, XU, dU, HU) => {
+                           if (void 0 !== EU) return Vk(UU, EU.toLowerCase().endsWith("s") ? "plays" : "play");
+                           const sU = bk.test(rk(aU, pU + HU));
+                           return Vk(null !== cU && void 0 !== cU ? cU : XU, void 0 === dU ? sU ? "players coming back" : "keeping players" : sU ? "how many players come back" : "how many players stay")
+                         }))
+                       }
```

#### 1532. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25977-L25979` → after: `L26485-L26489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26485-L26489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26485-L26489) · [Before (L25977-L25979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25977-L25979)

```diff
-                     function yi(DD) {
-                       return void 0 === DD[3] || !(0, lk.c)(DD, "*\\w")
-                     }
+                       function rk(UU, pU) {
+                         const aU = Math.max(UU.lastIndexOf(". ", pU), UU.lastIndexOf("! ", pU), UU.lastIndexOf("? ", pU)),
+                           EU = UU.slice(pU).search(/[.!?](?:\s|$)/);
+                         return UU.slice(-1 === aU ? 0 : aU + 2, -1 === EU ? UU.length : pU + EU + 1)
+                       }
```

#### 1533. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25981-L26021` → after: `L26491-L26510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26491-L26510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26491-L26510) · [Before (L25981-L26021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L25981-L26021)

```diff
-                     function Si(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
-                         mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
-                       const {
-                         parts: kD
-                       } = si(function(DD) {
-                         const ED = [...DD.matchAll(mi)].map((DD => [DD.index, DD.index + DD[0].length]));
-                         return (0, lk.v)(DD, ui, yi, (DD => {
-                           const [aD, cD, mD, kD] = DD;
-                           if (ED.some((ED => {
-                               let [cD, mD] = ED;
-                               return DD.index < mD && DD.index + aD.length > cD
-                             }))) return aD;
-                           const TD = null !== cD && void 0 !== cD ? cD : "*";
-                           return (null !== mD && void 0 !== mD ? mD : kD).split(/(\[\[[^\]\n]+\]\])/).map(((DD, ED) => {
-                             if (ED % 2 === 1 || "" === DD.trim()) return DD;
- ... (25 more removed lines; see GitHub link above)
+                       function Tk(UU) {
+                         const pU = [],
+                           aU = ar(UU, (UU => {
+                             if (!/\b(?:sessions?|retention)\b/i.test(UU)) return UU;
+                             let aU = "",
+                               EU = 0;
+                             const cU = cU => {
+                               const XU = UU.slice(EU, cU),
+                                 dU = Ck(XU, EU, UU);
+                               dU !== XU && pU.push({
+                                 from: XU,
+                                 to: dU
+                               }), aU += dU
+                             };
+                             for (const pU of UU.matchAll(Kk)) cU(pU.index), aU += pU[0], EU = pU.index + pU[0].length;
+                             return cU(UU.length), aU
+ ... (4 more added lines; see GitHub link above)
```

#### 1534. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26023-L26025` → after: `L26512-L26514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26512-L26514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26512-L26514) · [Before (L26023-L26025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26023-L26025)

```diff
-                         return ai(DD.text, `${ED}${cD}`, aD)
-                       }))
-                     }
+                       }
+                       const fk = [],
+                         Wk = /\d+(?:[.,]\d+)*|\p{L}+|\s+|./gu;
```

#### 1535. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26027-L26040` → after: `L26516-L26533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26516-L26533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26516-L26533) · [Before (L26027-L26040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26027-L26040)

```diff
-                     function Ci(DD) {
-                       let {
-                         fewPlayers: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiGuessMark",
-                         title: aD("Nothing in your Studio data says why players do this: test it before building on it"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "circle-question",
-                           "aria-hidden": !0
-                         }), null === ED ? aD("Studio has no data on this: a guess") : `${aD("Only")} ${ED} ${aD("players so far: a guess")}`]
-                       })
-                     }
+                       function qk(UU, pU) {
+                         var aU, EU;
+                         const cU = null !== (aU = UU.match(Wk)) && void 0 !== aU ? aU : [],
+                           XU = null !== (EU = pU.match(Wk)) && void 0 !== EU ? EU : [],
+                           dU = Array.from({
+                             length: cU.length + 1
+                           }, (() => new Array(XU.length + 1).fill(0)));
+                         for (let DU = cU.length - 1; DU >= 0; DU--)
+                           for (let UU = XU.length - 1; UU >= 0; UU--) dU[DU][UU] = cU[DU] === XU[UU] ? dU[DU + 1][UU + 1] + 1 : Math.max(dU[DU + 1][UU], dU[DU][UU + 1]);
+                         const HU = [];
+                         let sU = "",
+                           hU = 0;
+                         for (let DU = 0; DU < XU.length; DU++) {
+                           for (; hU < cU.length && cU[hU] !== XU[DU] && dU[hU + 1][DU] >= dU[hU][DU + 1];) hU++;
+                           hU < cU.length && cU[hU] === XU[DU] ? (hU++, "" !== sU && HU.push(sU), sU = "") : sU += XU[DU]
+                         }
+ ... (2 more added lines; see GitHub link above)
```

#### 1536. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26042-L26057` → after: `L26535-L26543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26535-L26543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26535-L26543) · [Before (L26042-L26057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26042-L26057)

```diff
-                     function Fi(DD) {
-                       let {
-                         check: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: TD()("StudioAiConstantCheck", {
-                           StudioAiConstantCheckDirection: "direction" === ED.kind
-                         }),
-                         title: `${aD("What your code says")}: ${ED.hint}`,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "direction" === ED.kind ? "triangle-exclamation" : "circle-info",
-                           "aria-hidden": !0
-                         }), Vi(ED.text)]
-                       })
-                     }
+                       function lk(UU, pU) {
+                         const aU = UU => [UU.summary, ...UU.sections.map((UU => UU.markdown))].join("\n").split("\n"),
+                           EU = aU(UU),
+                           cU = aU(pU);
+                         return cU.length !== EU.length ? [] : cU.flatMap(((UU, pU) => {
+                           const aU = EU[pU];
+                           return UU === aU ? [] : qk(aU, UU)
+                         }))
+                       }
```

#### 1537. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26059-L26082` → after: `L26545-L26696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26545-L26696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26545-L26696) · [Before (L26059-L26082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26059-L26082)

```diff
-                     function ji(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       const {
-                         claim: cD
-                       } = ED;
-                       let mD;
-                       if ("noData" === cD.kind) mD = aD("Studio has no data for this spot");
-                       else if ("loggingOnly" === cD.kind) mD = (0, QD.jsxs)(QD.Fragment, {
-                         children: [aD("Studio only sees"), " ", (0, QD.jsx)("code", {
-                           children: cD.event
-                         }), " ", aD("logged at this spot, not what players do there")]
-                       });
-                       else {
- ... (8 more removed lines; see GitHub link above)
+                       function Rk(UU, pU) {
+                         var aU, EU, cU;
+                         const {
+                           worldCode: XU,
+                           checkData: dU,
+                           ageBand: HU,
+                           numberFacts: sU,
+                           checkedNumbers: hU,
+                           nextChangeTarget: DU,
+                           journey: vU,
+                           dataFacts: AU,
+                           moreDataFacts: nU
+                         } = pU, MU = VA(XU), KU = zA(XU, MU), VU = BA(Bv(XU), KU), bU = BA(gz(XU), KU), CU = BA(Ax(XU), KU), rU = null !== (aU = null === dU || void 0 === dU ? void 0 : dU.places) && void 0 !== aU ? aU : fk, TU = null !== (EU = null === sU || void 0 === sU ? void  … [truncated]
+                           const pU = KT(UU, rU, TU, "young" === HU),
+                             aU = kj(pU.markdown, rU, "young" === HU),
+                             EU = {
+ ... (136 more added lines; see GitHub link above)
```

#### 1538. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26094-L26098` → after: `L26699-L26728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26699-L26728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26699-L26728) · [Before (L26094-L26098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26094-L26098)

```diff
-                     function Vi(DD) {
-                       return DD.split("`").map(((DD, ED) => ED % 2 === 1 ? (0, QD.jsx)("code", {
-                         children: DD
-                       }, ED) : DD))
-                     }
+                       function Fk(UU, pU) {
+                         const aU = [],
+                           EU = null === UU || void 0 === UU ? void 0 : UU.measure;
+                         "flowStep" !== (null === EU || void 0 === EU ? void 0 : EU.kind) && "progressStep" !== (null === EU || void 0 === EU ? void 0 : EU.kind) || aU.push(EU.from);
+                         const cU = null === pU || void 0 === pU ? void 0 : pU.problem;
+                         return "flowStep" !== (null === cU || void 0 === cU ? void 0 : cU.kind) && "progressStep" !== (null === cU || void 0 === cU ? void 0 : cU.kind) || aU.includes(cU.from) || aU.push(cU.from), aU
+                       }
+                       const Pk = new Set(["tick", "onBlockStand"]),
+                         Ik = /\blog(?:s|ged|ging)?\b/i,
+                         Zk = /\breplac|\binstead\b/i,
+                         xk = /(?:^|[^\w$.])(?:return|break|continue|yield|await|function|setTimeout|setInterval)(?![\w$])|=>/,
+                         zk = /^!\s*[A-Za-z_$][\w$]*\s*(?:\[\s*[A-Za-z_$][\w$]*\s*\]|\.\s*(?:has|includes)\s*\(\s*[A-Za-z_$][\w$]*\s*\))$/,
+                         Bk = /\b(?:the\s+)?(?:callback|function|code|handler|part|place)\s+(?:that\s+|which\s+)?(?:handl(?:es|ing)|logs?|logging|sends?|sending|fires?|runs?\s+(?:on|at|for)|for)\s+(.+)$/i,
+                         uk = /^\s*(?:(?:inside|in)\s+)?(?:the\s+)?([A-Za-z_$][\w$]*)\s*(?:\([^()]*\))?\s*(?:callback|function)?\s*\.?\s*$/i,
+                         Yk = [/^String\((.+)\)$/, /^(["'])\1\s*\+\s*(.+)$/, /^(.+?)\s*\+\s*(["'])\2$/, /^`\$\{([^{}]+)\}`$/],
+                         Nk = /^[\w$.\s+\-*]+$/,
+ ... (14 more added lines; see GitHub link above)
```

#### 1539. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26100-L26114` → after: `L26730-L26732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26730-L26732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26730-L26732) · [Before (L26100-L26114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26100-L26114)

```diff
-                     function ei(DD) {
-                       let {
-                         note: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiBranchNote",
-                         title: cD("Event Flow counts each way on from an event on its own, so it can't tell who took another way from who stopped"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "circle-info",
-                           "aria-hidden": !0
-                         }), aD ? `${ED.from} ${cD("also leads to")} ${ED.other}, ${cD("so players who didn't get to")} ${ED.to} ${cD("may have gone there instead")}.` : `${ED.from} ${cD("also leads on to")} ${ED.other} (${ED.otherShare}% ${cD("of its players")}), ${cD("so the")}  … [truncated]
-                       })
-                     }
+                       function tk(UU, pU) {
+                         return new RegExp(`(?:^|[^\\w$])${(0,kd.j)(pU)}(?![\\w$])`, "i").test(UU)
+                       }
```

#### 1540. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26116-L26125` → after: `L26734-L26757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26734-L26757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26734-L26757) · [Before (L26116-L26125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26116-L26125)

```diff
-                     function bi(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.bumpNotes;
-                       const mD = II(DD, ED.constantDirections, ED.constantRoles, ED.isKid),
-                         kD = function(DD, ED, aD, cD) {
-                           if (null === ED) return [];
-                           const mD = [];
-                           for (const {
-                               change: kD,
-                               verdict: TD,
-                               isChecked: vD
+                       function Jk(UU) {
+                         return UU.where.includes(";") || UU.where.includes("(+") || "" === UU.where.trim() ? null : UU.where.split(">").map((UU => UU.trim()))
+                       }
+ 
+                       function yk(UU, pU) {
+                         let aU = null;
+                         for (const EU of pU.events) {
+                           const pU = EU.eventType,
+                             cU = Jk(EU);
+                           if (!EU.isLiteralType || null !== aU && aU.event.eventType.length >= pU.length) continue;
+                           const XU = new RegExp(`^${(0,kd.j)(pU)} (\\d{1,4})$`).exec(UU);
+                           if (UU === pU) aU = {
+                             event: EU,
+                             value: null,
+                             phrase: pU,
+                             path: cU
+ ... (8 more added lines; see GitHub link above)
```

#### 1541. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26127-L26211` → after: `L26759-L26770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26759-L26770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26759-L26770) · [Before (L26127-L26211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26127-L26211)

```diff
-                             of ut(DD, ED)) {
-                             const {
-                               constant: ED
-                             } = kD, nD = aD.find((DD => DD.goal.name === ED.name)), sD = void 0 !== nD && "fits" === TD && kD.to > kD.from === nD.turned > nD.from && bt(nD, Vt(DD, kD)) && !cD ? "turned" : "backwards" !== TD || vD ? null : "direction";
-                             if (null === sD || mD.some((DD => DD.name === ED.name && DD.kind === sD))) continue;
-                             const ID = yt(ED, kD.key, kD.to > kD.from ? "bigger" : "smaller"),
-                               uD = (0, fk.J)(DD, kD.end);
-                             mD.push({
-                               at: uD + /^[*_]*/.exec(DD.slice(uD))[0].length,
-                               name: ED.name,
-                               kind: sD,
-                               text: "turned" === sD ? `Studio turned this round: in your code ${ID}.` : `${cD?"Careful":"Check the direction"}: in your code ${ID}.`,
-                               hint: "" === ED.usedIn ? `its name, ${ED.name}` : ED.usedIn
-                             })
-                           }
-                           return mD
- ... (69 more removed lines; see GitHub link above)
+                           } else null !== XU && (aU = {
+                             event: EU,
+                             value: XU[1],
+                             phrase: UU,
+                             path: cU
+                           })
+                         }
+                         return null === aU || null === aU.path ? null : {
+                           ...aU,
+                           path: aU.path
+                         }
+                       }
```

#### 1542. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26213-L26223` → after: `L26772-L26774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26772-L26774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26772-L26774) · [Before (L26213-L26223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26213-L26223)

```diff
-                     function Wi(DD) {
-                       let {
-                         text: ED,
-                         context: aD
-                       } = DD;
-                       const {
-                         t: mD,
-                         worldCode: kD
-                       } = aD, TD = (0, bw.m)(ED, kD), vD = Xu(function(DD) {
-                         const ED = [...DD.matchAll(/`([^`\n]+)`/g)].map((DD => {
-                           let [, ED] = DD;
+                       function kk(UU) {
+                         return (0, od.e)(UU, /[A-Za-z_$][\w$]*(?![\w$])/g, od.n).map((UU => {
+                           let [pU] = UU;
```

#### 1543. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26225-L26264` → after: `L26776-L26809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26776-L26809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26776-L26809) · [Before (L26225-L26264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26225-L26264)

```diff
-                         }));
-                         return 0 === ED.length ? null : ED.join("\n")
-                       }(ED), null, kD), nD = tw(ED, kD), sD = mM(ED, aD.knownGameText), ID = IM(ED, aD.placeGrounds, kD);
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [sD.length > 0 && (0, QD.jsxs)(QD.Fragment, {
-                           children: [" ", (0, QD.jsx)(Ni, {
-                             names: sD,
-                             isOlder: aD.isOlder,
-                             t: mD
-                           })]
-                         }), null !== ID && (0, QD.jsxs)(QD.Fragment, {
-                           children: [" ", (0, QD.jsx)(Gi, {
-                             awarded: ID,
-                             isOlder: aD.isOlder,
-                             t: mD
-                           })]
- ... (24 more removed lines; see GitHub link above)
+                         }))
+                       }
+ 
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
+ ... (18 more added lines; see GitHub link above)
```

#### 1544. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26266-L26276` → after: `L26811-L26821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26811-L26821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26811-L26821) · [Before (L26266-L26276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26266-L26276)

```diff
-                     function Mi(DD) {
-                       let {
-                         command: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [aD("Your game has no"), " ", (0, QD.jsx)("code", {
-                           children: ED
-                         }), " ", aD("command yet"), "."]
-                       })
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

#### 1545. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26278-L26294` → after: `L26823-L26834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26823-L26834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26823-L26834) · [Before (L26278-L26294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26278-L26294)

```diff
-                     function Ai(DD) {
-                       let {
-                         command: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiMissingCommand",
-                         title: aD(wi),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "triangle-exclamation",
-                           "aria-hidden": !0
-                         }), " ", (0, QD.jsx)(Mi, {
-                           command: ED,
-                           t: aD
-                         })]
-                       })
- ... (1 more removed lines; see GitHub link above)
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
```

#### 1546. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26296-L26312` → after: `L26836-L26846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26836-L26846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26836-L26846) · [Before (L26296-L26312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26296-L26312)

```diff
-                     function Pi(DD) {
-                       var ED;
-                       let {
-                         given: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiAlreadyGiven",
-                         title: null !== (ED = aD.line) && void 0 !== ED ? ED : `"${aD.text}"`,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "layer-group",
-                           "aria-hidden": !0
-                         }), " ", cD("Your code already gives this in"), " ", (0, QD.jsx)("code", {
-                           children: aD.where
-                         })]
-                       })
- ... (1 more removed lines; see GitHub link above)
+                       function Ok(UU, pU) {
+                         var aU;
+                         const EU = new Set([...pU.callbacks, ...null !== (aU = pU.functions) && void 0 !== aU ? aU : []].map((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return pU
+                           }))),
+                           cU = kk(UU.replace(/"[^"]*"|'[^']*'/g, " ").replace(/[`*]/g, " "));
+                         return new Set(cU.filter((UU => EU.has(UU))))
+                       }
```

#### 1547. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26314-L26320` → after: `L26848-L26903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26848-L26903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26848-L26903) · [Before (L26314-L26320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26314-L26320)

```diff
-                     function Ni(DD) {
-                       let {
-                         names: ED,
-                         isOlder: aD,
-                         t: cD
-                       } = DD;
-                       const mD = Oi(ED.map((DD => {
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
+                       }
+ 
+                       function ao(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU, sU;
+                         if (null === UU || null === aU || void 0 === aU || Zk.test(UU) || UU.length > 200) return null;
+ ... (40 more added lines; see GitHub link above)
```

#### 1548. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26331-L26340` → after: `L26908-L26909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26908-L26909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26908-L26909) · [Before (L26331-L26340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26331-L26340)

```diff
-                         }));
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiInventedName",
-                         title: cD("Studio checks names against your code, events and description; it can't see your map"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "location-xmark",
-                           "aria-hidden": !0
-                         }), " ", aD ? `${cD("Studio can't find")} ${mD} ${cD("in your game")}: ${cD(kD?"use your own place's name":"use one your game has")}.` : `${cD("Is")} ${mD} ${cD("in your game? If not, use one that is.")}`]
-                       })
-                     }
+                         }))).size ? bU[0] : null
+                       }
```

#### 1549. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26342-L26356` → after: `L26911-L26913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26911-L26913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26911-L26913) · [Before (L26342-L26356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26342-L26356)

```diff
-                     function Gi(DD) {
-                       let {
-                         awarded: ED,
-                         isOlder: aD,
-                         t: cD
-                       } = DD;
-                       const mD = aD ? "badge" === ED.kind ? `${cD("Your game already has the")} "${ED.name}" ${cD("badge")}` : `${cD("Your game already sends")} "${ED.name}"` : "badge" === ED.kind ? cD("You already have this badge.") : cD("You already have this message.");
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiAlreadyGiven",
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "layer-group",
-                           "aria-hidden": !0
-                         }), " ", mD]
-                       })
-                     }
+                       function Eo(UU) {
+                         return Pk.has(UU) || Qn.e.test(UU)
+                       }
```

#### 1550. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26358-L26372` → after: `L26915-L26961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26915-L26961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26915-L26961) · [Before (L26358-L26372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26358-L26372)

```diff
-                     function ti(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-                       const mD = DD.map(((DD, ED) => (0, QD.jsxs)("li", {
-                         children: [bi(DD.text, aD), (0, QD.jsx)(Wi, {
-                           text: DD.text,
-                           context: aD
-                         }), DD.children.length > 0 && ti(DD.children, !1, aD)]
-                       }, ED)));
-                       return ED ? (0, QD.jsx)("ol", {
-                         start: cD,
-                         children: mD
-                       }) : (0, QD.jsx)("ul", {
-                         children: mD
-                       })
-                     }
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
+ ... (31 more added lines; see GitHub link above)
```

#### 1551. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26374-L26412` → after: `L26963-L26970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26963-L26970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26963-L26970) · [Before (L26374-L26412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26374-L26412)

```diff
-                     function Ki(DD, ED, aD) {
-                       switch (DD.kind) {
-                         case "heading":
-                           return DD.level <= 2 ? (0, QD.jsx)("h3", {
-                             children: bi(DD.text, aD)
-                           }, ED) : (0, QD.jsx)("h4", {
-                             children: bi(DD.text, aD)
-                           }, ED);
-                         case "paragraph":
-                           return (0, QD.jsx)("p", {
-                             children: bi(DD.text, aD)
-                           }, ED);
-                         case "list":
-                           return (0, QD.jsx)(cD.Fragment, {
-                             children: ti(DD.items, DD.ordered, aD)
-                           }, ED);
- ... (23 more removed lines; see GitHub link above)
+                       function Xo(UU, pU) {
+                         if (null === pU.test) return UU;
+                         const aU = SF(UU),
+                           EU = JF(UU, aU);
+                         if (null !== EU && null !== EU.cond) {
+                           const cU = aU.indexOf("(", aU.search(/\bif\b/)),
+                             XU = UU.indexOf(EU.cond, cU);
+                           return `${UU.slice(0,XU)}${pU.test} && ${EU.cond}${UU.slice(XU+EU.cond.length)}`
```

#### 1552. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26414-L26435` → after: `L26972-L26974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26972-L26974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26972-L26974) · [Before (L26414-L26435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26414-L26435)

```diff
-                         case "table":
-                           return (0, QD.jsxs)("table", {
-                             children: [(0, QD.jsx)("thead", {
-                               children: (0, QD.jsx)("tr", {
-                                 children: DD.header.map(((DD, ED) => (0, QD.jsx)("th", {
-                                   children: bi(DD, aD)
-                                 }, ED)))
-                               })
-                             }), (0, QD.jsx)("tbody", {
-                               children: DD.rows.map(((DD, ED) => (0, QD.jsx)("tr", {
-                                 children: DD.map(((DD, ED) => (0, QD.jsx)("td", {
-                                   children: bi(DD, aD)
-                                 }, ED)))
-                               }, ED)))
-                             })]
-                           }, ED);
- ... (6 more removed lines; see GitHub link above)
+                         const cU = UU.split("\n").filter((UU => "" !== UU.trim())),
+                           XU = 1 === cU.length ? cU[0].trim() : null;
+                         return null === XU || /^(?:const|let|var|class|function)\b/.test(XU) || /;\s*\S/.test(SF(XU)) ? [`if (${pU.test}) {`, ...cU.map((UU => `  ${UU}`)), "}"].join("\n") : `if (${pU.test}) ${XU}`
```

#### 1553. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26439-L26449` → after: `L26977-L26997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26977-L26997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26977-L26997) · [Before (L26439-L26449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26439-L26449)

```diff
-                     function Hi(DD, ED, aD) {
-                       let mD = 0;
-                       return DD.map(((DD, kD) => {
-                         if ("list" !== DD.kind || !DD.ordered) return mD = 0, Ki(DD, kD, ED);
-                         kD === (null === aD || void 0 === aD ? void 0 : aD.index) && (mD = aD.count);
-                         const TD = mD + 1;
-                         return mD += DD.items.length, (0, QD.jsx)(cD.Fragment, {
-                           children: ti(DD.items, !0, ED, TD)
-                         }, kD)
-                       }))
-                     }
+                       function Ho(UU, pU, aU, EU) {
+                         var cU, XU;
+                         const dU = null === aU ? null : Sk.exec(aU);
+                         if (null === dU || null === UU || null === pU || null === EU || void 0 === EU || void 0 === EU.declaredNames) return null;
+                         const HU = null !== (cU = ik[dU[1].toLowerCase()]) && void 0 !== cU ? cU : Number(dU[1]),
+                           sU = Kn(UU);
+                         if (HU < 1 || UU.length > kd.x || Zk.test(pU) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(sU)) return null;
+                         const hU = UU.split(/\n|;(?=\s*api\b)/).map((UU => UU.trim())).filter((UU => "" !== UU)),
+                           DU = new Set(hU.map((UU => {
+                             var pU, aU;
+                             return null !== (pU = null === (aU = jk.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+                           }))),
+                           vU = 1 === DU.size ? [...DU][0] : null,
+                           AU = Ok(pU, EU),
+                           nU = null !== (XU = pU.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== XU ? XU : [],
+                           MU = [...AU, ...nU].every((UU => Qk.has(UU))) && new Set([...AU, ...nU]).size <= 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 1554. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26451-L26453` → after: `L26999-L27013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26999-L27013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26999-L27013) · [Before (L26451-L26453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26451-L26453)

```diff
-                     function Qi(DD, ED) {
-                       return Hi((0, rF.E)(DD), ED)
-                     }
+                       function ho(UU, pU, aU) {
+                         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "prose";
+                         const {
+                           codeNames: cU,
+                           apiNames: XU,
+                           t: dU
+                         } = aU;
+                         if (null === cU) return [UU];
+                         const HU = dU(null === XU ? "Not in your code or the game API calls Studio checked" : "Not one of Bloxd's game API calls");
+                         return kb(UU, cU, EU, XU).map(((UU, aU) => UU.isUnknown ? (0, xU.jsx)("span", {
+                           className: "StudioAiUnknownCodeName",
+                           title: !0 === UU.isApiCall ? HU : dU("Not found in your code"),
+                           children: UU.text
+                         }, `${pU}-name-${aU}`) : UU.text))
+                       }
```

#### 1555. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26455-L26465` → after: `L27015-L27025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27015-L27025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27015-L27025) · [Before (L26455-L26465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26455-L26465)

```diff
-                     function ri(DD) {
-                       let {
-                         target: ED,
-                         text: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiNextChangeBasis",
-                         children: [aD.includes(ED.counts) ? "" : `${ED.counts}. `, cD("Why this number"), ": ", ED.basis]
-                       })
-                     }
+                       function Do(UU, pU, aU, EU) {
+                         const {
+                           checkedNumbers: cU,
+                           t: XU
+                         } = EU;
+                         return null === cU ? ho(UU, aU, EU) : VC(UU, cU, pU).flatMap(((UU, pU) => UU.isUnchecked ? [(0, xU.jsx)("span", {
+                           className: "StudioAiUncheckedNumber",
+                           title: XU("Studio can't find this number in your stats"),
+                           children: UU.text
+                         }, `${aU}-number-${pU}`)] : ho(UU.text, `${aU}-${pU}`, EU)))
+                       }
```

#### 1556. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26467-L26469` → after: `L27027-L27043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27027-L27043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27027-L27043) · [Before (L26467-L26469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26467-L26469)

```diff
-                     function qi(DD, ED) {
-                       return `${ED("Target")}: ${DD.change} ${DD.counts}`
-                     }
+                       function vo(UU, pU) {
+                         const {
+                           t: aU,
+                           itemNames: EU
+                         } = pU, cU = cR(UU, pU.goodStages).map((UU => ({
+                           ...UU,
+                           className: "StudioAiOverstatement",
+                           title: aU("Studio's numbers say otherwise")
+                         }))), XU = null === EU ? [] : bR(UU, EU.bloxd, EU.game).map((UU => ({
+                           start: UU.start,
+                           end: UU.end,
+                           className: "StudioAiUnknownItem",
+                           title: Ao(UU, aU)
+                         }))), dU = [];
+                         for (const HU of [...XU, ...cU].sort(((UU, pU) => UU.start - pU.start)))(0 === dU.length || dU[dU.length - 1].end <= HU.start) && dU.push(HU);
+                         return dU
+ ... (1 more added lines; see GitHub link above)
```

#### 1557. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26471-L26490` → after: `L27045-L27047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27045-L27047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27045-L27047) · [Before (L26471-L26490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26471-L26490)

```diff
-                     function Bi(DD) {
-                       let {
-                         parts: ED,
-                         context: aD
-                       } = DD;
-                       return (0, QD.jsx)(QD.Fragment, {
-                         children: ED.map(((DD, ED) => {
-                           if ("string" === typeof DD) return DD;
-                           if ("code" in DD) return (0, QD.jsx)("code", {
-                             children: DD.code
-                           }, ED);
-                           const cD = ta(DD.stat);
-                           return null === cD ? null : (0, QD.jsx)(ci, {
-                             link: cD,
-                             context: aD,
-                             selection: DD.selection
- ... (4 more removed lines; see GitHub link above)
+                       function Ao(UU, pU) {
+                         return null === UU.suggestion ? pU("Not a Bloxd item") : `${pU("Not a Bloxd item")}: ${pU("Bloxd writes it")} "${UU.suggestion}"`
+                       }
```

#### 1558. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26492-L26503` → after: `L27049-L27095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27049-L27095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27049-L27095) · [Before (L26492-L26503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26492-L26503)

```diff
-                     function Ji(DD) {
-                       let {
-                         children: ED
-                       } = DD;
-                       return (0, QD.jsx)("div", {
-                         className: "StudioAiCheckPlan",
-                         children: (0, QD.jsxs)("p", {
-                           className: "StudioAiCheckPlanTitle StudioAiCheckPlanOneLine",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "circle-check",
-                             "aria-hidden": !0
-                           }), (0, QD.jsx)("span", {
+                       function no(UU, pU, aU, EU) {
+                         const {
+                           itemNames: cU,
+                           t: XU
+                         } = aU, dU = null === cU ? [] : bR(UU, cU.bloxd, cU.game, "code");
+                         if (0 === dU.length) return ho(UU, pU, aU, EU);
+                         const HU = [];
+                         let sU = 0;
+                         for (const hU of dU) HU.push(...ho(UU.slice(sU, hU.start), `${pU}-${sU}`, aU, EU)), HU.push((0, xU.jsx)("span", {
+                           className: "StudioAiUnknownItem",
+                           title: Ao(hU, XU),
+                           children: UU.slice(hU.start, hU.end)
+                         }, `${pU}-item-${hU.start}`)), sU = hU.end;
+                         return HU.push(...ho(UU.slice(sU), `${pU}-${sU}`, aU, EU)), HU
+                       }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 1559. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26505` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27097) · [Before (L26505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26505)

```diff
-                           })]
+                           }, pU) : UU)), ")"]
```

#### 1560. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26507-L26508` → after: `L27099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27099) · [Before (L26507-L26508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26507-L26508)

```diff
-                       })
-                     }
+                       }
```

#### 1561. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26510-L26589` → after: `L27101-L27165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27101-L27165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27101-L27165) · [Before (L26510-L26589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26510-L26589)

```diff
-                     function Ri(DD) {
-                       let {
-                         plan: ED,
-                         context: aD
-                       } = DD;
-                       const {
-                         t: cD
-                       } = aD, mD = function(DD, ED, aD) {
-                         if ("young" === ED) return {
-                           isOneSentence: !0,
-                           check: He(DD, aD),
-                           undo: null
-                         };
-                         const cD = "medium" === ED,
-                           {
-                             measure: mD,
- ... (64 more removed lines; see GitHub link above)
+                       function Vo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiBumpNote",
+                           title: `${aU("Worked out by Studio from your code")}:\n${pU.hint}`,
+                           children: ["(", pU.text, ")"]
+                         })
+                       }
+ 
+                       function bo(UU, pU, aU) {
+                         const EU = [],
+                           cU = vo(UU, aU),
+                           XU = null === aU.constantDirections ? [] : Sv(UU, aU.constantDirections);
+ ... (49 more added lines; see GitHub link above)
```

#### 1562. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26591` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27167) · [Before (L26591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26591)

```diff
-                           bD = [`${"sessionsLasting"===mD.kind&&void 0!==mD.after?`${aD("Your change starts at")} ${mD.after} ${aD("minutes, so this checks the")} ${mD.minutes}${aD("-minute mark")}. `:""}${aD("Now")}: `, ...yD, ". ", ...ED, jD, eD]
+                           hU = nU.index + nU[0].length, HU(hU)
```

#### 1563. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26593-L26613` → after: `L27169-L27187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27169-L27187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27169-L27187) · [Before (L26593-L26613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26593-L26613)

```diff
-                         return {
-                           isOneSentence: !1,
-                           check: bD,
-                           undo: null === DD.undo ? null : [`${aD("If it got worse, put back")} `, {
-                             code: DD.undo.line
-                           }, ...null === DD.undo.inside ? [] : [` ${aD("inside")} `, {
-                             code: DD.undo.inside
-                           }], "."]
-                         }
-                       }(ED, aD.ageBand, cD);
-                       return mD.isOneSentence ? (0, QD.jsx)(Ji, {
-                         children: (0, QD.jsx)(Bi, {
-                           parts: mD.check,
-                           context: aD
-                         })
-                       }) : (0, QD.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+                         var vU, AU;
+                         return sU(hU, UU.length), EU
+                       }
+ 
+                       function Co(UU) {
+                         let {
+                           link: pU,
+                           context: aU,
+                           selection: EU = null
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           days: XU,
+                           t: dU
+                         } = aU, HU = dU(pU.labelKey, {
+                           days: XU
+ ... (3 more added lines; see GitHub link above)
```

#### 1564. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26615-L26631` → after: `L27189-L27212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27189-L27212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27189-L27212) · [Before (L26615-L26631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26615-L26631)

```diff
-                           }), cD("How to check it worked")]
-                         }), (0, QD.jsx)("p", {
-                           children: (0, QD.jsx)(Bi, {
-                             parts: mD.check,
-                             context: aD
-                           })
-                         }), null !== mD.undo && (0, QD.jsx)("p", {
-                           className: "StudioAiCheckPlanUndo",
-                           children: (0, QD.jsx)(Bi, {
-                             parts: mD.undo,
-                             context: aD
-                           })
-                         })]
-                       })
-                     }
-                     const Xi = new Map,
- ... (1 more removed lines; see GitHub link above)
+                           }), void 0 === sU ? HU : (0, xU.jsxs)(xU.Fragment, {
+                             children: [dU(sU), (0, xU.jsxs)("span", {
+                               className: "StudioAiStatChipName",
+                               children: [" \xb7 ", HU]
+                             })]
+                           })]
+                         });
+                         return void 0 === cU ? (0, xU.jsx)("span", {
+                           className: "StudioAiStatChip",
+                           children: hU
+                         }) : (0, xU.jsx)("button", {
+                           type: "button",
+                           className: "StudioAiStatChip",
+                           onClick: () => {
+                             cU(pU.key, EU)
+                           },
+ ... (8 more added lines; see GitHub link above)
```

#### 1565. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26633-L26647` → after: `L27214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27214) · [Before (L26633-L26647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26633-L26647)

```diff
-                     function Li(DD) {
-                       var ED;
-                       let {
-                         nextChange: aD,
-                         storageKey: mD,
-                         target: kD,
-                         checkData: vD,
-                         weeklyPlayers: nD,
-                         answerText: sD,
-                         then: ID = null,
-                         context: uD
-                       } = DD;
-                       const {
-                         t: yD
-                       } = (0, FD.H)(), SD = null === vD ? null : Ae(aD, vD, kD, uD.constantLines), CD = function(DD, ED) {
+                       function Ro(UU, pU) {
```

#### 1566. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26649-L26665` → after: `L27216-L27228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27216-L27228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27216-L27228) · [Before (L26649-L26665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26649-L26665)

```diff
-                           cD = null === DD || void 0 === DD ? void 0 : DD.measure;
-                         "flowStep" !== (null === cD || void 0 === cD ? void 0 : cD.kind) && "progressStep" !== (null === cD || void 0 === cD ? void 0 : cD.kind) || aD.push(cD.from);
-                         const mD = null === ED || void 0 === ED ? void 0 : ED.problem;
-                         return "flowStep" !== (null === mD || void 0 === mD ? void 0 : mD.kind) && "progressStep" !== (null === mD || void 0 === mD ? void 0 : mD.kind) || aD.includes(mD.from) || aD.push(mD.from), aD
-                       }(SD, vD).join("\n"), jD = (0, cD.useMemo)((() => "" === CD ? oi : CD.split("\n")), [CD]), VD = null !== SD && null !== vD && uD.isOlder ? wt(SD, vD, nD) : null, {
-                         isKid: eD
-                       } = uD, bD = WM(aD.title, lF(aD), aD.code, null === vD || void 0 === vD ? void 0 : vD.deaths), WD = null !== SD ? Je(aD) : eD ? Je(aD, !0) : aD, MD = eD && null === SD ? function(DD, ED) {
-                         const aD = DD.steps[DD.steps.length - 1];
-                         if (void 0 === aD || DD.steps.length < 2 || aD.children.length > 0 || !ED(aD.text)) return null;
-                         const cD = DD.blocks.flatMap((DD => {
-                           if ("list" !== DD.kind || !DD.items.includes(aD)) return [DD];
-                           const ED = DD.items.filter((DD => DD !== aD));
-                           return 0 === ED.length ? [] : [{
-                             ...DD,
-                             items: ED
-                           }]
- ... (1 more removed lines; see GitHub link above)
+                           EU = UU.replace(ro, ((UU, pU) => To.test(pU) ? UU : pU.startsWith("[[") && pU.endsWith("]]") && null !== ka(pU.slice(2, -2)) ? pU : (aU.push(UU), fo + String.fromCharCode(Wo + aU.length - 1)))),
+                           cU = wa(pU ? EU.replace(hv, ((UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) => {
+                             var AU;
+                             if (/\b(?:the|a|an|its|their|your|my)\s+$/i.test(vU.slice(0, DU)) || Dv.test(aU) || void 0 !== dU && vv.test(aU) || Av.test(vU.slice(DU + UU.length).replace(/^`/, ""))) return UU;
+                             const nU = Kv(Number((null !== (AU = null !== cU && void 0 !== cU ? cU : dU) && void 0 !== AU ? AU : "").replace(/,/g, "")), null !== XU && void 0 !== XU ? XU : HU, Number(sU.replace(/,/g, "")), hU);
+                             if (null === nU) return UU;
+                             const [MU, KU] = nU, VU = pU.toLowerCase();
+                             if (!Number.isFinite(MU) || !Number.isFinite(KU) || MU === KU) return UU;
+                             const bU = VU in Ev ? KU > MU ? Ev[VU] : void 0 : KU < MU ? cv[VU] : void 0;
+                             return void 0 === bU ? UU : `${Cv(bU,pU)}${UU.slice(pU.length)}`
+                           })) : EU);
+                         if (0 === aU.length) return cU;
+                         const XU = UU => UU.replace(qo, ((UU, pU) => aU[pU.charCodeAt(0) - Wo]));
```

#### 1567. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26667-L26672` → after: `L27230-L27234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27230-L27234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27230-L27234) · [Before (L26667-L26672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26667-L26672)

```diff
-                           nextChange: {
-                             ...DD,
-                             blocks: cD,
-                             steps: DD.steps.slice(0, -1)
-                           },
-                           check: aD
+                           parts: cU.parts.map((UU => "text" === UU.kind ? {
+                             kind: "text",
+                             text: XU(UU.text)
+                           } : UU)),
+                           unknown: cU.unknown.map(XU)
```

#### 1568. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26674-L26682` → after: `L27236-L27273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27236-L27273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27236-L27273) · [Before (L26674-L26682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26674-L26682)

```diff
-                       }(WD, Be) : null, {
-                         nextChange: AD,
-                         origins: PD
-                       } = eD ? function(DD) {
-                         const ED = DD.code,
-                           aD = new Map;
-                         if (null === ED || "" === ED.trim()) return {
-                           nextChange: DD,
-                           origins: aD
+                       }
+ 
+                       function Fo(UU) {
+                         return Ro(UU, !1).parts.map((UU => "text" === UU.kind ? UU.text : "")).join("")
+                       }
+                       const Po = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
+ 
+                       function Io(UU) {
+                         return void 0 === UU[3] || !(0, od.c)(UU, "*\\w")
+                       }
+ 
+                       function Zo(UU) {
+                         const pU = [...UU.matchAll(ro)].map((UU => [UU.index, UU.index + UU[0].length]));
+                         return (0, od.x)(UU, Po, Io, (UU => {
+                           const [aU, EU, cU, XU] = UU;
+                           if (pU.some((pU => {
+ ... (22 more added lines; see GitHub link above)
```

#### 1569. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26684-L26702` → after: `L27275-L27289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27275-L27289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27275-L27289) · [Before (L26684-L26702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26684-L26702)

```diff
-                         let cD = !1;
-                         const mD = DD.blocks.map((DD => {
-                           if ("list" !== DD.kind) return DD;
-                           const mD = [];
-                           let kD = null;
-                           for (const TD of DD.items)
-                             if (null !== kD && NK(TD, ED)) {
-                               const DD = {
-                                 ...mD[kD.index],
-                                 text: tK(mD[kD.index].text, TD.text)
-                               };
-                               aD.delete(mD[kD.index]), aD.set(DD, kD.origin), mD[kD.index] = DD, cD = !0
-                             } else mD.push(TD), kD = 0 === TD.children.length && GK(TD, ED) ? {
-                               index: mD.length - 1,
-                               origin: TD
-                             } : null;
- ... (3 more removed lines; see GitHub link above)
+                         return XU.flatMap(((UU, EU) => {
+                           if ("stat" === UU.kind) {
+                             var sU, hU, DU;
+                             const vU = null === (sU = aU.checkData) || void 0 === sU ? void 0 : sU.loggedValues,
+                               AU = hH.has(UU.link.key) ? lH(HU(EU), dU(EU + 1, XU.length) + cU, aU.worldCode, vU) : null,
+                               nU = null === AU || "heatmap" !== UU.link.key ? AU : sH(MH(AU, null === (hU = aU.checkData) || void 0 === hU ? void 0 : hU.heatmapEvents), vU),
+                               MU = null !== nU || "heatmap" !== UU.link.key ? nU : nY(CH(HU(EU), dU(EU + 1, XU.length) + cU), {
+                                 heatmapEvents: null === (DU = aU.checkData) || void 0 === DU ? void 0 : DU.heatmapEvents,
+                                 loggedValues: vU
+                               });
+                             return [(0, xU.jsx)(Co, {
+                               link: UU.link,
+                               context: aU,
+                               selection: MU
+                             }, `${pU}stat-${EU}`)]
```

#### 1570. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26704-L26769` → after: `L27291-L27304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27291-L27304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27291-L27304) · [Before (L26704-L26769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26704-L26769)

```diff
-                         }));
-                         if (!cD) return {
-                           nextChange: DD,
-                           origins: aD
-                         };
-                         const kD = mD.flatMap((DD => "list" === DD.kind ? DD.items : []));
-                         return {
-                           nextChange: {
-                             ...DD,
-                             blocks: mD,
-                             steps: kD
-                           },
-                           origins: aD
-                         }
-                       }(null !== (ED = null === MD || void 0 === MD ? void 0 : MD.nextChange) && void 0 !== ED ? ED : WD) : {
-                         nextChange: WD,
- ... (50 more removed lines; see GitHub link above)
+                           return bo(UU.text, `${pU}${EU}`, aU)
+                         }))
+                       }
+ 
+                       function zo(UU) {
+                         let {
+                           fewPlayers: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Nothing in your Studio data says why players do this: test it before building on it"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "circle-question",
```

#### 1571. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26771-L26783` → after: `L27306-L27311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27306-L27311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27306-L27311) · [Before (L26771-L26783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26771-L26783)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             className: "StudioAiNextChangeHeading",
-                             children: [null === AD.title ? yD(mn) : `${yD(mn)}:`, null !== AD.title && (0, QD.jsxs)("span", {
-                               className: "StudioAiNextChangeTitle",
-                               children: [" ", bi(AD.title, uD)]
-                             })]
-                           }), KD > 0 && (0, QD.jsx)("span", {
-                             className: TD()("StudioAiNextChangeProgress", {
-                               StudioAiNextChangeProgressDone: HD === KD
-                             }),
-                             children: `${HD}/${KD}`
-                           })]
-                         }), XD, null !== bD && (0, QD.jsx)(xi, {
+                           }), null === pU ? aU("Studio has no data on this: a guess") : `${aU("Only")} ${pU} ${aU("players so far: a guess")}`]
+                         })
+                       }
+ 
+                       function Bo(UU) {
+                         let {
```

#### 1572. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26787-L26797` → after: `L27314-L27321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27314-L27321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27314-L27321) · [Before (L26787-L26797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26787-L26797)

```diff
-                         }), (0, QD.jsx)(Yi, {
-                           code: AD.code,
-                           where: AD.where,
-                           title: AD.title,
-                           cardText: lF(AD),
-                           steps: jD,
-                           context: uD
-                         }), null !== JD && (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeTarget",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "crosshairs",
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: dU()("StudioAiConstantCheck", {
+                             StudioAiConstantCheckDirection: "direction" === pU.kind
+                           }),
+                           title: `${aU("What your code says")}: ${pU.hint}`,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "direction" === pU.kind ? "triangle-exclamation" : "circle-info",
```

#### 1573. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26799-L26810` → after: `L27323-L27348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27323-L27348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27323-L27348) · [Before (L26799-L26810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26799-L26810)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             children: [bi(Dj(JD), uD), null !== RD && (0, QD.jsxs)(QD.Fragment, {
-                               children: [" ", (0, QD.jsx)(ci, {
-                                 link: RD,
-                                 context: uD
-                               })]
-                             }), !eD && null !== kD && (rD || JD !== AD.target) && (0, QD.jsxs)(QD.Fragment, {
-                               children: [" ", (0, QD.jsx)(ri, {
-                                 target: kD,
-                                 text: JD,
-                                 t: yD
-                               })]
+                           }), Yo(pU.text)]
+                         })
+                       }
+ 
+                       function uo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           claim: EU
+                         } = pU;
+                         let cU;
+                         if ("noData" === EU.kind) cU = aU("Studio has no data for this spot");
+                         else if ("loggingOnly" === EU.kind) cU = (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Studio only sees"), " ", (0, xU.jsx)("code", {
+ ... (10 more added lines; see GitHub link above)
```

#### 1574. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26812-L26816` → after: `L27350-L27356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27350-L27356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27350-L27356) · [Before (L26812-L26816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26812-L26816)

```diff
-                           })]
-                         }), null !== VD && (0, QD.jsxs)("p", {
-                           className: "StudioAiEffectSize",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "user-plus",
+                           })
+                         }
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Checked against your Studio heatmaps"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "location-xmark",
```

#### 1575. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26818-L26832` → after: `L27358-L27378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27358-L27378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27358-L27378) · [Before (L26818-L26832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26818-L26832)

```diff
-                           }), (0, QD.jsx)("span", {
-                             children: (0, QD.jsx)(Bi, {
-                               parts: ko(Gt(VD, yD, sD), mo(uD.worldCode, yD)),
-                               context: uD
-                             })
-                           })]
-                         }), null !== SD && (0, QD.jsx)(Ri, {
-                           plan: SD,
-                           context: uD
-                         }), null !== MD && (0, QD.jsx)(Ji, {
-                           children: bi(Dj(MD.check.text), uD)
-                         }), null !== ID && (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeThen",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "lightbulb",
+                           }), cU]
+                         })
+                       }
+ 
+                       function Yo(UU) {
+                         return UU.split("`").map(((UU, pU) => pU % 2 === 1 ? (0, xU.jsx)("code", {
+                           children: UU
+                         }, pU) : UU))
+                       }
+ 
+                       function No(UU) {
+                         let {
+                           note: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+ ... (5 more added lines; see GitHub link above)
```

#### 1576. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26834-L26841` → after: `L27380-L27382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27380-L27382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27380-L27382) · [Before (L26834-L26841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26834-L26841)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             children: [(0, QD.jsxs)("strong", {
-                               children: [yD("Then"), ":"]
-                             }), " ", bi(ID, uD)]
-                           })]
-                         })]
-                       })
-                     }
+                           }), aU ? `${pU.from} ${EU("also leads to")} ${pU.other}, ${EU("so players who didn't get to")} ${pU.to} ${EU("may have gone there instead")}.` : `${pU.from} ${EU("also leads on to")} ${pU.other} (${pU.otherShare}% ${EU("of its players")}), ${EU("so the") … [truncated]
+                         })
+                       }
```

#### 1577. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26843-L26857` → after: `L27384-L27455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27384-L27455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27384-L27455) · [Before (L26843-L26857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26843-L26857)

```diff
-                     function xi(DD) {
-                       let {
-                         check: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       const mD = Math.round(10 * ED.minutes) / 10,
-                         kD = 1 === mD ? cD("in the first minute") : mD < 1 ? cD("this early") : `${cD("in the first")} ${mD} ${cD("minutes")}`,
-                         TD = (Math.round(ED.earliest.timeMs / 6e4 * 10) / 10).toFixed(1);
-                       return (0, QD.jsx)(Ui, {
-                         icon: "skull",
-                         className: "StudioAiDeathFixCheck",
-                         children: aD ? `${cD("Nobody dies")} ${kD} ${cD("in your game, so this may not help")}.` : `${cD("Studio sees no deaths")} ${kD} (${cD("the earliest")}, ${ED.earliest.name}, ${cD("comes at")} ${TD} ${cD("min on average")}), ${cD("so this may not be why pla … [truncated]
-                       })
-                     }
+                       function Lo(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.bumpNotes;
+                         const cU = XA(UU, pU.constantDirections, pU.constantRoles, pU.isKid),
+                           XU = lB(UU, pU.constantGoals, pU.turnedGoals, pU.isKid).filter((UU => "direction" !== UU.kind || !cU.some((pU => "direction" === pU.kind && pU.name === UU.name && pU.at === UU.at)))),
+                           dU = new Set,
+                           HU = [...Zx(UU, aU).map(((aU, cU) => {
+                             let {
+                               at: XU,
+                               note: HU
+                             } = aU;
+                             const sU = /^\s*\[\[[^\]\n]{1,80}\]\]([.!?;])/.exec(UU.slice(XU));
+                             return null !== sU && dU.add(XU + sU[0].length - 1), {
+                               at: XU,
+                               node: (0, xU.jsxs)(EU.Fragment, {
+                                 children: [(0, xU.jsx)(Vo, {
+                                   note: HU,
+ ... (56 more added lines; see GitHub link above)
```

#### 1578. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26859-L26885` → after: `L27457-L27510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27457-L27510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27457-L27510) · [Before (L26859-L26885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26859-L26885)

```diff
-                     function ii(DD) {
-                       var ED, aD, cD, mD;
-                       let {
-                         nextChange: kD,
-                         target: TD,
-                         context: vD
-                       } = DD;
-                       const {
-                         t: nD
-                       } = (0, FD.H)(), sD = kD.blocks.flatMap((DD => {
-                         var ED, aD;
-                         return "list" === DD.kind ? [null !== (ED = null === (aD = DD.items[0]) || void 0 === aD ? void 0 : aD.text) && void 0 !== ED ? ED : ""] : "paragraph" === DD.kind ? [DD.text] : []
-                       }))[0], ID = null !== (ED = null !== (aD = null !== (cD = null !== (mD = kD.title) && void 0 !== mD ? mD : null === TD ? null : qi(TD, nD)) && void 0 !== cD ? cD : kD.target) && void 0 !== aD ? aD : sD) && void 0 !== ED ? ED : null;
-                       return (0, QD.jsxs)("p", {
-                         className: "StudioAiNextChangePeek",
-                         children: [(0, QD.jsx)(wD.e, {
- ... (11 more removed lines; see GitHub link above)
+                       function Go(UU) {
+                         const pU = [...UU.matchAll(/`([^`\n]+)`/g)].map((UU => {
+                           let [, pU] = UU;
+                           return pU
+                         }));
+                         return 0 === pU.length ? null : pU.join("\n")
+                       }
+ 
+                       function So(UU) {
+                         let {
+                           text: pU,
+                           context: aU
+                         } = UU;
+                         const {
+                           t: cU,
+                           worldCode: XU
+ ... (38 more added lines; see GitHub link above)
```

#### 1579. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26887-L26916` → after: `L27512-L27522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27512-L27522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27512-L27522) · [Before (L26887-L26916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26887-L26916)

```diff
-                     function fi(DD) {
-                       let {
-                         code: ED,
-                         t: aD
-                       } = DD;
-                       const [mD, kD] = (0, cD.useState)(!1);
-                       return (0, cD.useEffect)((() => {
-                         if (!mD) return;
-                         const DD = setTimeout((() => {
-                           kD(!1)
-                         }), zi);
-                         return () => {
-                           clearTimeout(DD)
-                         }
-                       }), [mD]), (0, QD.jsxs)("button", {
-                         type: "button",
- ... (14 more removed lines; see GitHub link above)
+                       function jo(UU) {
+                         let {
+                           command: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)("code", {
+                             children: pU
+                           }), " ", aU("command yet"), "."]
+                         })
+                       }
```

#### 1580. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26918-L26938` → after: `L27524-L27536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27524-L27536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27524-L27536) · [Before (L26918-L26938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26918-L26938)

```diff
-                     function li(DD) {
-                       let {
-                         line: ED,
-                         isGentle: aD,
-                         t: cD
-                       } = DD;
-                       const mD = aD ? bn.l.get(ED.callback) : void 0;
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioAiTrackLine",
-                         children: [(0, QD.jsxs)("div", {
-                           className: "StudioAiTrackLineHeader",
-                           children: [void 0 === mD ? (0, QD.jsxs)("span", {
-                             children: [cD("Paste as the first line inside"), " ", (0, QD.jsx)("code", {
-                               children: ED.callback
-                             })]
-                           }) : (0, QD.jsxs)("span", {
- ... (5 more removed lines; see GitHub link above)
+                       function eo(UU) {
+                         let {
+                           command: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiMissingCommand",
+                           title: aU(io),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "triangle-exclamation",
+                             "aria-hidden": !0
+                           }), " ", (0, xU.jsx)(jo, {
+                             command: pU,
```

#### 1581. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26941-L26947` → after: `L27539-L27540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27539-L27540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27539-L27540) · [Before (L26941-L26947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26941-L26947)

```diff
-                         }), (0, QD.jsx)("pre", {
-                           children: (0, QD.jsx)("code", {
-                             children: ED.code
-                           })
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1582. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26949-L26967` → after: `L27542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27542) · [Before (L26949-L26967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26949-L26967)

```diff
-                     function Yi(DD) {
-                       var ED, aD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD;
-                       let {
-                         code: FD,
-                         where: jD,
-                         title: VD,
-                         cardText: eD,
-                         steps: bD = oi,
-                         context: WD
-                       } = DD;
-                       const {
-                         t: MD,
-                         codeNames: AD,
-                         constantLines: PD,
-                         constantDirections: ND,
-                         worldCode: GD,
- ... (3 more removed lines; see GitHub link above)
+                       function Qo(UU) {
```

#### 1583. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26969-L27010` → after: `L27544-L27566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27544-L27566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27544-L27566) · [Before (L26969-L27010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L26969-L27010)

```diff
-                         return null !== (DD = eA(FD, jD, GD)) && void 0 !== DD ? DD : function(DD, ED, aD, cD) {
-                           var mD, kD;
-                           const TD = null === aD ? null : Bx.exec(aD);
-                           if (null === TD || null === DD || null === ED || null === cD || void 0 === cD || void 0 === cD.declaredNames) return null;
-                           const vD = null !== (mD = Jx[TD[1].toLowerCase()]) && void 0 !== mD ? mD : Number(TD[1]),
-                             nD = Cu(DD);
-                           if (vD < 1 || DD.length > fk.r || Px.test(ED) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(nD)) return null;
-                           const sD = DD.split(/\n|;(?=\s*api\b)/).map((DD => DD.trim())).filter((DD => "" !== DD)),
-                             ID = new Set(sD.map((DD => {
-                               var ED, aD;
-                               return null !== (ED = null === (aD = Rx.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
-                             }))),
-                             uD = 1 === ID.size ? [...ID][0] : null,
-                             yD = fx(ED, cD),
-                             SD = null !== (kD = ED.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== kD ? kD : [],
-                             CD = [...yD, ...SD].every((DD => ox.has(DD))) && new Set([...yD, ...SD]).size <= 1,
- ... (26 more removed lines; see GitHub link above)
+                         let {
+                           given: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiAlreadyGiven",
+                           title: null !== (pU = aU.line) && void 0 !== pU ? pU : `"${aU.text}"`,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "layer-group",
+                             "aria-hidden": !0
+                           }), " ", EU("Your code already gives this in"), " ", (0, xU.jsx)("code", {
+                             children: aU.where
+                           })]
+                         })
+                       }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 1584. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27014-L27112` → after: `L27570-L27572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27570-L27572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27570-L27572) · [Before (L27014-L27112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27014-L27112)

```diff
-                             return ED === SD
-                           }));
-                         if (void 0 === CD || null === ED || ED.length > fk.r) return null;
-                         const FD = Cu(ED),
-                           jD = new Set([...null !== (kD = CD.params) && void 0 !== kD ? kD : [], ...null !== (TD = CD.idNames) && void 0 !== TD ? TD : [], ...null !== (vD = null === (nD = CD.body) || void 0 === nD ? void 0 : nD.locals) && void 0 !== vD ? vD : []]),
-                           VD = aD.events.flatMap((DD => {
-                             var ED, cD, mD;
-                             const kD = xx(DD),
-                               TD = null !== (ED = null === (cD = DD.numberExpression) || void 0 === cD ? void 0 : cD.trim()) && void 0 !== ED ? ED : "",
-                               vD = null === kD ? void 0 : (null !== (mD = aD.functions) && void 0 !== mD ? mD : []).find((DD => DD.name === kD[kD.length - 1])),
-                               nD = /^[A-Za-z_$][\w$]*$/.test(TD) && !jD.has(TD) && Ku(FD, TD) && !tu(FD, TD) && !aD.constants.some((DD => DD.name === TD));
-                             return null !== kD && kD.length >= 2 && kD[0] === CD.name && void 0 !== vD && vD.params.includes(TD) && nD ? [{
-                               name: vD.name,
-                               event: DD.eventType
-                             }] : []
-                           }));
- ... (83 more removed lines; see GitHub link above)
+                             return `"${pU}"`
+                           })), EU),
+                           XU = pU.every((UU => {
```

#### 1585. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27114` → after: `L27574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27574) · [Before (L27114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27114)

```diff
-                               line: ED
+                               isPlace: pU
```

#### 1586. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27117-L27145` → after: `L27577-L27681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27577-L27681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27577-L27681) · [Before (L27117-L27145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27117-L27145)

```diff
-                           })),
-                           join: ED.flatMap((DD => {
-                             let {
-                               joinLine: ED
-                             } = DD;
-                             return void 0 === ED ? [] : [ED]
-                           }))
-                         }
-                       }), [XD, RD, oD, BD, GD, LD]), mE = null === EE ? dD : 0 === cE.top.length ? MD("Paste at the bottom of your World Code") : cE.join.length > 0 ? MD("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === cE.top.length ? MD( … [truncated]
-                         const DD = null !== XD ? XD.unresolved : ou(oD, BD, GD, LD);
-                         return null === EE ? DD : DD.filter((DD => !EE.params.includes(DD)))
-                       }), [XD, oD, BD, GD, LD, EE]), TE = null === lD && null === hD && 0 === UD.length && 0 === YD.length && (null !== XD || 0 === kE.length) && !zD, vE = TE && (null === (null === RD || void 0 === RD ? void 0 : RD.once) || null !== (null === RD || void 0 === RD  … [truncated]
-                         if (null === ED.test) return DD;
-                         const aD = rM(DD),
-                           cD = oM(DD, aD);
-                         if (null !== cD && null !== cD.cond) {
- ... (13 more removed lines; see GitHub link above)
+                           }));
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiInventedName",
+                           title: EU("Studio checks names against your code, events and description; it can't see your map"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "location-xmark",
+                             "aria-hidden": !0
+                           }), " ", aU ? `${EU("Studio can't find")} ${cU} ${EU("in your game")}: ${EU(XU?"use your own place's name":"use one your game has")}.` : `${EU("Is")} ${cU} ${EU("in your game? If not, use one that is.")}`]
+                         })
+                       }
+ 
+                       function Jo(UU) {
+                         let {
+                           awarded: pU,
+                           isOlder: aU,
+                           t: EU
+ ... (89 more added lines; see GitHub link above)
```

#### 1587. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27147-L27168` → after: `L27683-L27794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27683-L27794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27683-L27794) · [Before (L27147-L27168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27147-L27168)

```diff
-                       }(nE.after, sE) : IE ? null : vE && null === EE ? Yt(GP(OD, dD, GD, eD), eD, GD) : null), [nE, sE, IE, vE, EE, OD, dD, GD, eD]), yE = null !== (TD = null === XD || void 0 === XD ? void 0 : XD.added) && void 0 !== TD ? TD : null, SE = (0, cD.useMemo)((() => n … [truncated]
-                         ["unmadeNames", null !== XD && kE.length > 0],
-                         ["undefinedPlayerId", null !== hD],
-                         ["repeats", !0 === (null === RD || void 0 === RD ? void 0 : RD.repeats) && null === nE],
-                         ["missingGlobal", null !== lD],
-                         ["unknownApi", UD.length > 0],
-                         ["undefinedCalls", YD.length > 0],
-                         ["unbalanced", !DE],
-                         ["missingCommands", pD.length > 0],
-                         ["joinTiming", zD],
-                         ["alreadyDone", null !== xD],
-                         ["leftOut", (null !== (vD = null === JD || void 0 === JD ? void 0 : JD.leftOut.length) && void 0 !== vD ? vD : 0) > 0],
-                         ["alreadySaid", null !== iD],
-                         ["inventedNames", ZD.length > 0]
-                       ].find((DD => {
-                         let [, ED] = DD;
- ... (6 more removed lines; see GitHub link above)
+                       }
+ 
+                       function oo(UU, pU, aU) {
+                         let cU = 0;
+                         return UU.map(((UU, XU) => {
+                           if ("list" !== UU.kind || !UU.ordered) return cU = 0, ko(UU, XU, pU);
+                           XU === (null === aU || void 0 === aU ? void 0 : aU.index) && (cU = aU.count);
+                           const dU = cU + 1;
+                           return cU += UU.items.length, (0, xU.jsx)(EU.Fragment, {
+                             children: yo(UU.items, !0, pU, dU)
+                           }, XU)
+                         }))
+                       }
+ 
+                       function go(UU, pU) {
+                         return oo((0, bC.D)(UU), pU)
+ ... (96 more added lines; see GitHub link above)
```

#### 1588. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27170-L27199` → after: `L27796-L27935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27796-L27935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27796-L27935) · [Before (L27170-L27199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27170-L27199)

```diff
-                         if (null === DD || null === ED || null === aD || void 0 === aD || "" === DD.trim()) return null;
-                         if ((null !== (cD = ED.match(/\([^()]*\)/g)) && void 0 !== cD ? cD : []).some((DD => !kH.test(DD))) || mH.test(ED) || NP(DD)) return null;
-                         const mD = PP(ED, aD),
-                           kD = null === mD || void 0 === mD ? void 0 : mD.body.last;
-                         if (null === mD || void 0 === kD) return null;
-                         const TD = Cu(DD);
-                         return (0, lk.g)(TD, /return(?![\w$])/, lk.l).length > 0 || mD.body.locals.some((DD => Ku(TD, DD) && !tu(TD, DD))) ? null : {
-                           name: mD.name,
-                           after: kD,
-                           shown: TH(kD.text)
-                         }
-                       }(OD, dD, GD)), [nE, uE, IE, OD, dD, GD]), eE = DD => {
-                         const ED = DD === dD ? VE : null,
-                           aD = DD === dD && null !== rD && dD === rD.name ? rD : null;
-                         return null === DD ? null : (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeWhere",
- ... (14 more removed lines; see GitHub link above)
+                         let {
+                           nextChange: aU,
+                           storageKey: cU,
+                           target: XU,
+                           checkData: HU,
+                           weeklyPlayers: sU,
+                           answerText: hU,
+                           then: DU = null,
+                           context: vU
+                         } = UU;
+                         const {
+                           t: AU
+                         } = (0, KU.J)(), nU = null === HU ? null : xf(aU, HU, XU, vU.constantLines), MU = Fk(nU, HU).join("\n"), VU = (0, EU.useMemo)((() => "" === MU ? Eg : MU.split("\n")), [MU]), bU = null !== nU && null !== HU && vU.isOlder ? FB(nU, HU, sU) : null, {
+                           isKid: CU
+                         } = vU, rU = PF(aU.title, BC(aU), aU.code, null === HU || void 0 === HU ? void 0 : HU.deaths), TU = null !== nU ? Jf(aU) : CU ? Jf(aU, !0) : aU, WU = CU && null === nU ? tu(TU, tf) : null, {
+                           nextChange: qU,
+ ... (124 more added lines; see GitHub link above)
```

#### 1589. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27203-L27207` → after: `L27939-L27944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27939-L27944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27939-L27944) · [Before (L27203-L27207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27203-L27207)

```diff
-                       }, bE = null === XD && kE.length > 0 || YD.length > 0 || null !== lD || null !== hD && null === hD.alias, WE = ZD.length > 0 && FE("inventedNames") ? (0, QD.jsx)("p", {
-                         className: "StudioAiNextChangeCodeCheck",
-                         children: (0, QD.jsx)(Ni, {
-                           names: ZD,
-                           isOlder: WD.isOlder,
+                       }
+ 
+                       function Xg(UU) {
+                         let {
+                           check: pU,
+                           isKid: aU,
```

#### 1590. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27210-L27217` → after: `L27955-L28019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27955-L28019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27955-L28019) · [Before (L27210-L27217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27210-L27217)

```diff
-                       }) : null;
-                       return null === OD || tD && bE ? (0, QD.jsxs)(QD.Fragment, {
-                         children: [WE, eE(dD)]
-                       }) : (0, QD.jsxs)(QD.Fragment, {
-                         children: [cE.top.length > 0 && (0, QD.jsx)(vz, {
-                           top: cE.top,
-                           join: cE.join,
-                           isKid: tD,
+                       }
+ 
+                       function dg(UU) {
+                         var pU, aU, EU, cU;
+                         let {
+                           nextChange: XU,
+                           target: dU,
+                           context: HU
+                         } = UU;
+                         const {
+                           t: sU
+                         } = (0, KU.J)(), hU = XU.blocks.flatMap((UU => {
+                           var pU, aU;
+                           return "list" === UU.kind ? [null !== (pU = null === (aU = UU.items[0]) || void 0 === aU ? void 0 : aU.text) && void 0 !== pU ? pU : ""] : "paragraph" === UU.kind ? [UU.text] : []
+                         }))[0], DU = null !== (pU = null !== (aU = null !== (EU = null !== (cU = XU.title) && void 0 !== cU ? cU : null === dU ? null : wo(dU, sU)) && void 0 !== EU ? EU : XU.target) && void 0 !== aU ? aU : hU) && void 0 !== pU ? pU : null;
+                         return (0, xU.jsxs)("p", {
+ ... (49 more added lines; see GitHub link above)
```

#### 1591. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27219-L27220` → after: `L28021-L28024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28021-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28021-L28024) · [Before (L27219-L27220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27219-L27220)

```diff
-                         }), (0, QD.jsxs)("div", {
-                           className: "StudioAiTrackLine StudioAiNextChangeCode",
+                         } = UU;
+                         const cU = aU ? AD.s.get(pU.callback) : void 0;
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine",
```

#### 1592. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27223-L27227` → after: `L28027-L28034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28027-L28034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28027-L28034) · [Before (L27223-L27227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27223-L27227)

```diff
-                             children: [(0, QD.jsxs)("span", {
-                               children: [(0, QD.jsx)(wD.e, {
-                                 name: "terminal",
-                                 "aria-hidden": !0
-                               }), " ", MD("Code")]
+                             children: [void 0 === cU ? (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               })]
+                             }) : (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", EU("the code that runs"), " ", cU, " (", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               }), ")"]
```

#### 1593. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27229` → after: `L28036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28036) · [Before (L27229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27229)

```diff
-                               code: null !== (uD = null !== (yD = null === EE || void 0 === EE ? void 0 : EE.code) && void 0 !== yD ? yD : sE) && void 0 !== uD ? uD : OD,
+                               code: pU.code,
```

#### 1594. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27234` → after: `L28041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28041) · [Before (L27234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27234)

```diff
-                               children: Ox(null !== (SD = null !== (CD = null === EE || void 0 === EE ? void 0 : EE.code) && void 0 !== CD ? CD : sE) && void 0 !== SD ? SD : OD, "next-change-code", WD, "pasteCode")
+                               children: pU.code
```

#### 1595. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27236-L27266` → after: `L28043-L28170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28043-L28170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28043-L28170) · [Before (L27236-L27266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27236-L27266)

```diff
-                           }), null !== RD && (0, QD.jsx)(az, {
-                             runnable: RD,
-                             young: XD,
-                             t: MD
-                           }), null === yE && null !== uE && (0, QD.jsx)(sz, {
-                             place: uE,
-                             isOpen: WD.isCodeInPlaceOpen,
-                             t: MD
-                           }), null !== SE && (0, QD.jsx)(mz, {
-                             places: SE,
-                             isOpen: WD.isCodeInPlaceOpen,
-                             t: MD
-                           }), aE.map(((DD, ED) => (0, QD.jsxs)("p", {
-                             className: "StudioAiNextChangeCodeNote",
-                             children: [(0, QD.jsx)("code", {
-                               children: DD.name
- ... (15 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
+ 
+                       function Dg(UU) {
+                         var pU, aU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU;
+                         let {
+                           code: KU,
+                           where: VU,
+                           title: bU,
+                           cardText: CU,
+                           steps: rU = Eg,
+                           context: TU
+                         } = UU;
+                         const {
+                           t: WU,
+ ... (112 more added lines; see GitHub link above)
```

#### 1596. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27276-L27310` → after: `L28173-L28176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28173-L28176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28173-L28176) · [Before (L27276-L27310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27276-L27310)

```diff
-                           }), null !== iD && FE("alreadySaid") && (0, QD.jsx)(di, {
-                             said: iD,
-                             isKid: tD,
-                             t: MD
-                           }), zD && FE("joinTiming") && fD && (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: MD(tD ? "This runs only when a player joins, so it never happens. Put the check in tick instead." : "This runs when the player joins, so play time is still 0 here: it never fires. Check it in tick instead.")
-                           }), zD && FE("joinTiming") && !fD && (0, QD.jsx)(Ui, {
-                             icon: "hourglass-clock",
-                             title: MD("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: MD("This runs once, when a player joins")
-                           }), null !== lD && FE("missingGlobal") && (0, QD.jsxs)(Ui, {
-                             icon: "hourglass-clock",
-                             title: MD("Pasted, it stops your code: keep the time it starts and check it in tick"),
-                             children: [MD("World Code has no"), " ", (0, QD.jsx)("code", {
- ... (19 more removed lines; see GitHub link above)
+                           })
+                         }, rp = null === LU && Xp.length > 0 || yU.length > 0 || null !== tU || null !== JU && null === JU.alias, Tp = mU.length > 0 && Kp("inventedNames") ? (0, xU.jsx)("p", {
+                           className: "StudioAiNextChangeCodeCheck",
+                           children: (0, xU.jsx)(to, {
```

#### 1597. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27313-L27315` → after: `L28180-L28187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28180-L28187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28180-L28187) · [Before (L27313-L27315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27313-L27315)

```diff
-                           }), kE.length > 0 && null !== XD && FE("unmadeNames") && (0, QD.jsx)(kz, {
-                             names: kE,
-                             isOneLine: !OD.includes("\n"),
+                           })
+                         }) : null;
+                         return null === wU || PU && rp ? (0, xU.jsxs)(xU.Fragment, {
+                           children: [Tp, Cp(OU)]
+                         }) : (0, xU.jsxs)(xU.Fragment, {
+                           children: [Ep.top.length > 0 && (0, xU.jsx)(qg, {
+                             top: Ep.top,
+                             join: Ep.join,
```

#### 1598. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27318-L27335` → after: `L28190-L28209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28190-L28209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28190-L28209) · [Before (L27318-L27335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27318-L27335)

```diff
-                           }), !0 === (null === RD || void 0 === RD ? void 0 : RD.repeats) && null === nE && FE("repeats") && (0, QD.jsx)(Ui, {
-                             icon: "arrows-rotate",
-                             title: MD("Here it runs about 20 times a second: send it where something happens once, as a player joining"),
-                             children: MD("This runs many times a second")
-                           }), (FE("unknownApi") ? gi(UD, tD) : []).map((DD => (0, QD.jsx)(Dz, {
-                             name: DD,
-                             t: MD
-                           }, DD))), (FE("undefinedCalls") ? gi(YD, tD) : []).map((DD => (0, QD.jsxs)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD("Pasted without it, this code stops your game"),
-                             children: [MD("Your game has no"), " ", (0, QD.jsx)("code", {
-                               children: DD
-                             }), ": ", MD("write it first or ask the AI Helper")]
-                           }, DD))), (FE("missingCommands") ? gi(pD, tD) : []).map((DD => (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD(wi),
- ... (2 more removed lines; see GitHub link above)
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioAiTrackLine StudioAiNextChangeCode",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioAiTrackLineHeader",
+                               children: [(0, xU.jsxs)("span", {
+                                 children: [(0, xU.jsx)(fU.d, {
+                                   name: "terminal",
+                                   "aria-hidden": !0
+                                 }), " ", WU("Code")]
+                               }), (0, xU.jsx)(sg, {
+                                 code: null !== (vU = null !== (AU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== AU ? AU : hp) && void 0 !== vU ? vU : wU,
+                                 t: WU
+                               })]
+                             }), (0, xU.jsx)("pre", {
+                               children: (0, xU.jsx)("code", {
+                                 children: no(null !== (nU = null !== (MU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== MU ? MU : hp) && void 0 !== nU ? nU : wU, "next-change-code", TU, "pasteCode")
+ ... (4 more added lines; see GitHub link above)
```

#### 1599. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27337-L27344` → after: `L28211-L28315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28211-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28211-L28315) · [Before (L27337-L27344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27337-L27344)

```diff
-                             })
-                           }, DD))), WE, !DE && FE("unbalanced") && (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             children: MD("Check this code before pasting")
-                           }), eE("after" === (null === uE || void 0 === uE ? void 0 : uE.kind) && null === nE && null !== mE ? Ut(mE) : mE)]
-                         })]
-                       })
-                     }
+                             }), null === Ap && null !== vp && (0, xU.jsx)(Rg, {
+                               place: vp,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), null !== np && (0, xU.jsx)(Tg, {
+                               places: np,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), ap.map(((UU, pU) => (0, xU.jsxs)("p", {
+                               className: "StudioAiNextChangeCodeNote",
+                               children: [(0, xU.jsx)("code", {
+                                 children: UU.name
+                               }), " ", (0, xU.jsx)(Ko, {
+                                 note: UU,
+                                 t: WU
+                               })]
+ ... (89 more added lines; see GitHub link above)
```

#### 1600. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27346-L27361` → after: `L28317-L28332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28317-L28332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28317-L28332) · [Before (L27346-L27361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27346-L27361)

```diff
-                     function Ui(DD) {
-                       let {
-                         icon: ED,
-                         title: aD,
-                         className: cD,
-                         children: mD
-                       } = DD;
-                       return (0, QD.jsxs)("p", {
-                         className: TD()("StudioAiNextChangeCodeCheck", cD),
-                         title: aD,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: ED,
-                           "aria-hidden": !0
-                         }), " ", mD]
-                       })
-                     }
+                       function vg(UU) {
+                         let {
+                           icon: pU,
+                           title: aU,
+                           className: EU,
+                           children: cU
+                         } = UU;
+                         return (0, xU.jsxs)("p", {
+                           className: dU()("StudioAiNextChangeCodeCheck", EU),
+                           title: aU,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: pU,
+                             "aria-hidden": !0
+                           }), " ", cU]
+                         })
+                       }
```

#### 1601. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27363-L27365` → after: `L28334-L28336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28334-L28336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28334-L28336) · [Before (L27363-L27365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27363-L27365)

```diff
-                     function gi(DD, ED) {
-                       return ED ? DD.slice(0, 1) : DD
-                     }
+                       function Ag(UU, pU) {
+                         return pU ? UU.slice(0, 1) : UU
+                       }
```

#### 1602. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27367-L27379` → after: `L28338-L28350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28338-L28350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28338-L28350) · [Before (L27367-L27379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27367-L27379)

```diff
-                     function Zi(DD) {
-                       let {
-                         names: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsx)(QD.Fragment, {
-                         children: ED.map(((DD, mD) => (0, QD.jsxs)(cD.Fragment, {
-                           children: [mD > 0 && (mD === ED.length - 1 ? ` ${aD("and")} ` : ", "), (0, QD.jsx)("code", {
-                             children: DD
-                           })]
-                         }, DD)))
-                       })
-                     }
+                       function ng(UU) {
+                         let {
+                           names: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsx)(xU.Fragment, {
+                           children: pU.map(((UU, cU) => (0, xU.jsxs)(EU.Fragment, {
+                             children: [cU > 0 && (cU === pU.length - 1 ? ` ${aU("and")} ` : ", "), (0, xU.jsx)("code", {
+                               children: UU
+                             })]
+                           }, UU)))
+                         })
+                       }
```

#### 1603. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27381-L27384` → after: `L28352-L28355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28352-L28355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28352-L28355) · [Before (L27381-L27384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27381-L27384)

```diff
-                     function Oi(DD, ED) {
-                       var aD;
-                       return DD.length <= 1 ? null !== (aD = DD[0]) && void 0 !== aD ? aD : "" : `${DD.slice(0,-1).join(", ")} ${ED("and")} ${DD[DD.length-1]}`
-                     }
+                       function Mg(UU, pU) {
+                         var aU;
+                         return UU.length <= 1 ? null !== (aU = UU[0]) && void 0 !== aU ? aU : "" : `${UU.slice(0,-1).join(", ")} ${pU("and")} ${UU[UU.length-1]}`
+                       }
```

#### 1604. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27386-L27393` → after: `L28357-L28369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28357-L28369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28357-L28369) · [Before (L27386-L27393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27386-L27393)

```diff
-                     function di(DD) {
-                       let {
-                         said: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       if (aD) {
-                         const DD = "secondMessage" === ED.kind || "sameWords" === ED.kind && ("onPlayerJoin" === ED.where || /\bwelcome\b/i.test(ED.text));
+                       function Kg(UU) {
+                         let {
+                           said: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+                         if (aU) {
+                           const UU = "secondMessage" === pU.kind || "sameWords" === pU.kind && ("onPlayerJoin" === pU.where || /\bwelcome\b/i.test(pU.text));
+                           return (0, xU.jsx)(vg, {
+                             icon: "layer-group",
+                             children: "gives" === pU.kind ? `${EU("You already give")} ${Mg(pU.items,EU)}.` : EU(UU ? "You already have this welcome message." : "You already have this message.")
+                           })
+                         }
```

#### 1605. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27396` → after: `L28372-L28382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28372-L28382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28372-L28382) · [Before (L27396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27396)

```diff
-                           children: "gives" === ED.kind ? `${cD("You already give")} ${Oi(ED.items,cD)}.` : cD(DD ? "You already have this welcome message." : "You already have this message.")
+                           children: "gives" === pU.kind ? (0, xU.jsxs)(xU.Fragment, {
+                             children: [EU("Your game already does this"), ": ", (0, xU.jsx)("code", {
+                               children: pU.where
+                             }), " ", EU("gives"), " ", Mg(pU.items, EU)]
+                           }) : (0, xU.jsxs)(xU.Fragment, {
+                             children: ["sameWords" === pU.kind ? EU("Your game already does this: your message says it") : EU("Your game already has a welcome message: change its text rather than add a second"), " ", "(", (0, xU.jsx)("code", {
+                               children: pU.where
+                             }), "): ", null === pU.line ? `"${pU.text}"` : (0, xU.jsx)("code", {
+                               children: pU.line
+                             })]
+                           })
```

#### 1606. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27429-L27442` → after: `L28386-L28398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28386-L28398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28386-L28398) · [Before (L27429-L27442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27429-L27442)

```diff
-                     function Ez(DD) {
-                       let {
-                         name: ED,
-                         alias: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "plus",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [cD("Add this line first"), ": ", (0, QD.jsx)("code", {
-                           children: `const ${ED} = ${aD}`
-                         })]
-                       })
-                     }
+                       function Vg(UU) {
+                         let {
+                           name: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           title: aU("Pasted, this code stops at that line: ask the AI Helper which call Bloxd has for it"),
+                           children: [aU("Bloxd has no"), " ", (0, xU.jsx)("code", {
+                             children: `api.${pU}`
+                           }), ": ", aU("ask the AI Helper what to use")]
+                         })
+                       }
```

#### 1607. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27444-L27470` → after: `L28400-L28410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28400-L28410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28400-L28410) · [Before (L27444-L27470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27444-L27470)

```diff
-                     function az(DD) {
-                       let {
-                         runnable: ED,
-                         young: aD,
-                         t: mD
-                       } = DD;
-                       const {
-                         renamed: kD,
-                         loopName: TD,
-                         isBroadcast: vD,
-                         once: nD,
-                         flagNames: sD
-                       } = ED, ID = [];
-                       null !== kD && ID.push((0, QD.jsxs)(cD.Fragment, {
-                         children: [mD("Uses your callback's"), " ", (0, QD.jsx)("code", {
-                           children: kD.to
- ... (11 more removed lines; see GitHub link above)
+                       function bg(UU) {
+                         let {
+                           name: pU,
+                           alias: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [EU("Add this line first"), ": ", (0, xU.jsx)("code", {
+                             children: `const ${pU} = ${aU}`
```

#### 1608. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27472-L27482` → after: `L28412-L28430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28412-L28430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28412-L28430) · [Before (L27472-L27482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27472-L27482)

```diff
-                         }, `young-${yD}`))
-                       }
-                       if (!0 === (null === aD || void 0 === aD ? void 0 : aD.rewrites.includes("joinGuard")) && ID.push((0, QD.jsx)(cD.Fragment, {
-                           children: mD("No check needed: this runs once each time a player joins")
-                         }, "joinGuard")), vD && ID.push((0, QD.jsx)(cD.Fragment, {
-                           children: mD("Sent to every player")
-                         }, "broadcast")), null !== nD || sD.length > 0) {
-                         const DD = null === nD || nD.isMessage;
-                         ID.push((0, QD.jsxs)(cD.Fragment, {
-                           children: [mD(DD ? "Each player sees this once" : "Each player gets this once"), !0 === (null === nD || void 0 === nD ? void 0 : nD.isOnFirstBlock) && (0, QD.jsxs)(QD.Fragment, {
-                             children: [", ", mD("on the first block they stand on")]
+                         })
+                       }
+ 
+                       function Cg(UU) {
+                         let {
+                           runnable: pU,
+                           young: aU,
+                           t: cU
+                         } = UU;
+                         const {
+                           renamed: XU,
+                           loopName: dU,
+                           isBroadcast: HU,
+                           once: sU,
+                           flagNames: hU
+                         } = pU, DU = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 1609. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27484-L27497` → after: `L28432-L28468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28432-L28468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28432-L28468) · [Before (L27484-L27497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27484-L27497)

```diff
-                         }, "once"))
-                       } else null !== TD && ID.push((0, QD.jsx)(cD.Fragment, {
-                         children: mD("Runs for each player")
-                       }, "loop"));
-                       return 0 === ID.length ? null : (0, QD.jsxs)("p", {
-                         className: "StudioAiNextChangeCodeNote",
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "user-check",
-                           "aria-hidden": !0
-                         }), " ", ID.map(((DD, ED) => (0, QD.jsxs)(cD.Fragment, {
-                           children: [ED > 0 && ". ", DD]
-                         }, ED)))]
-                       })
-                     }
+                         }, "renamed"));
+                         for (const {
+                             from: AU,
+                             to: nU
+                           }
+                           of null !== (vU = null === aU || void 0 === aU ? void 0 : aU.renames) && void 0 !== vU ? vU : []) {
+                           var vU;
+                           (null === XU || void 0 === XU ? void 0 : XU.from) !== AU && DU.push((0, xU.jsxs)(EU.Fragment, {
+                             children: [cU("Uses your game's"), " ", (0, xU.jsx)("code", {
+                               children: nU
+                             })]
+                           }, `young-${AU}`))
+                         }
+                         if (!0 === (null === aU || void 0 === aU ? void 0 : aU.rewrites.includes("joinGuard")) && DU.push((0, xU.jsx)(EU.Fragment, {
+                             children: cU("No check needed: this runs once each time a player joins")
+                           }, "joinGuard")), HU && DU.push((0, xU.jsx)(EU.Fragment, {
+ ... (21 more added lines; see GitHub link above)
```

#### 1610. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27499-L27502` → after: `L28470-L28473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28470-L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28470-L28473) · [Before (L27499-L27502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27499-L27502)

```diff
-                     function cz(DD, ED) {
-                       const aD = [...new Set(DD)];
-                       return 1 === aD.length ? `${ED("line")} ${aD[0]}` : `${ED("lines")} ${Oi(aD.map(String),ED)}`
-                     }
+                       function rg(UU, pU) {
+                         const aU = [...new Set(UU)];
+                         return 1 === aU.length ? `${pU("line")} ${aU[0]}` : `${pU("lines")} ${Mg(aU.map(String),pU)}`
+                       }
```

#### 1611. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27504-L27546` → after: `L28475-L28507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28475-L28507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28475-L28507) · [Before (L27504-L27546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27504-L27546)

```diff
-                     function mz(DD) {
-                       let {
-                         places: ED,
-                         isOpen: aD,
-                         t: mD
-                       } = DD;
-                       const kD = ED[0],
-                         TD = "top" === kD.kind ? kD.source : kD.at.source,
-                         vD = ED.map((DD => "top" === DD.kind ? 1 : DD.at.line));
-                       return (0, QD.jsxs)("details", {
-                         className: "StudioAiCodeInPlace",
-                         open: aD,
-                         children: [(0, QD.jsxs)("summary", {
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "file-lines",
-                             "aria-hidden": !0
- ... (27 more removed lines; see GitHub link above)
+                       function Tg(UU) {
+                         let {
+                           places: pU,
+                           isOpen: aU,
+                           t: cU
+                         } = UU;
+                         const XU = pU[0],
+                           dU = "top" === XU.kind ? XU.source : XU.at.source,
+                           HU = pU.map((UU => "top" === UU.kind ? 1 : UU.at.line));
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiCodeInPlace",
+                           open: aU,
+                           children: [(0, xU.jsxs)("summary", {
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "file-lines",
+                               "aria-hidden": !0
+ ... (17 more added lines; see GitHub link above)
```

#### 1612. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27548-L27555` → after: `L28509-L28527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28509-L28527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28509-L28527) · [Before (L27548-L27555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27548-L27555)

```diff
-                               }, ED))), null !== DD.first && (0, QD.jsxs)("span", {
-                                 className: "StudioAiCodeInPlaceLine",
-                                 children: [(0, QD.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceGutter",
-                                   children: "1"
-                                 }), (0, QD.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceText",
-                                   children: DD.first
+                               }, pU) : (0, xU.jsxs)(EU.Fragment, {
+                                 children: [UU.added.map(((UU, pU) => (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceAdded",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "+"
+                                   }), (0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceText",
+                                     children: UU
+                                   })]
+                                 }, pU))), null !== UU.first && (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "1"
+                                   }), (0, xU.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 1613. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27557-L27562` → after: `L28529-L28533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28529-L28533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28529-L28533) · [Before (L27557-L27562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27557-L27562)

```diff
-                               })]
-                             }, ED)))
-                           })
-                         })]
-                       })
-                     }
+                               }, pU)))
+                             })
+                           })]
+                         })
+                       }
```

#### 1614. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27564-L27577` → after: `L28535-L28536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28535-L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28535-L28536) · [Before (L27564-L27577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27564-L27577)

```diff
-                     function kz(DD) {
-                       let {
-                         names: ED,
-                         isOneLine: aD,
-                         isKid: cD,
-                         t: mD
-                       } = DD;
-                       const kD = 1 === ED.length,
-                         TD = mD(kD ? aD ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : aD ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your code … [truncated]
-                         vD = mD(kD ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "triangle-exclamation",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [(0, QD.jsx)(Zi, {
+                       function fg(UU) {
+                         let {
```

#### 1615. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27580-L27582` → after: `L28541-L28553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28541-L28553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28541-L28553) · [Before (L27580-L27582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27580-L27582)

```diff
-                         }), " ", cD ? TD : vD]
-                       })
-                     }
+                         } = UU;
+                         const XU = 1 === pU.length,
+                           dU = cU(XU ? aU ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : aU ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your co … [truncated]
+                           HU = cU(XU ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [(0, xU.jsx)(ng, {
+                             names: pU,
+                             t: cU
+                           }), " ", EU ? dU : HU]
+                         })
+                       }
```

#### 1616. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27584-L27592` → after: `L28555-L28556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28555-L28556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28555-L28556) · [Before (L27584-L27592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27584-L27592)

```diff
-                     function Tz(DD) {
-                       let {
-                         names: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "plus",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [aD("Your game has no"), " ", (0, QD.jsx)(Zi, {
+                       function Wg(UU) {
+                         let {
```

#### 1617. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27595-L27618` → after: `L28559-L28564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28559-L28564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28559-L28564) · [Before (L27595-L27618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27595-L27618)

```diff
-                         }), " ", aD("yet: add"), " ", 1 === ED.length ? aD("it") : aD("them"), " ", aD("before pasting this")]
-                       })
-                     }
- 
-                     function vz(DD) {
-                       let {
-                         top: ED,
-                         join: aD,
-                         isKid: cD,
-                         t: mD
-                       } = DD;
-                       const kD = ED.join("\n"),
-                         TD = aD.join("\n");
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioAiTrackLine StudioAiSetupLines",
-                         children: [(0, QD.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)(ng, {
+                             names: pU,
```

#### 1618. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27620-L27625` → after: `L28566-L28580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28566-L28580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28566-L28580) · [Before (L27620-L27625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27620-L27625)

```diff
-                           })]
-                         }), (0, QD.jsx)("pre", {
-                           children: (0, QD.jsx)("code", {
-                             children: kD
-                           })
-                         }), "" !== TD && (0, QD.jsxs)(QD.Fragment, {
+                           }), " ", aU("yet: add"), " ", 1 === pU.length ? aU("it") : aU("them"), " ", aU("before pasting this")]
+                         })
+                       }
+ 
+                       function qg(UU) {
+                         let {
+                           top: pU,
+                           join: aU,
+                           isKid: EU,
+                           t: cU
+                         } = UU;
+                         const XU = pU.join("\n"),
+                           dU = aU.join("\n");
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine StudioAiSetupLines",
```

#### 1619. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27629-L27631` → after: `L28584-L28587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28584-L28587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28584-L28587) · [Before (L27629-L27631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27629-L27631)

```diff
-                               children: [mD("And this as the first line inside"), " ", (0, QD.jsx)("code", {
-                                 children: "onPlayerJoin"
-                               })]
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "plus",
+                                 "aria-hidden": !0
+                               }), " ", cU(EU ? "Paste this at the very top of your code first" : "Add this at the top of your World Code first")]
```

#### 1620. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27641-L27644` → after: `L28613-L28615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28613-L28615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28613-L28615) · [Before (L27641-L27644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27641-L27644)

```diff
-                         })]
-                       })
-                     }
-                     const nz = 2;
+                         })
+                       }
+                       const lg = 2;
```

#### 1621. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27646-L27669` → after: `L28617-L28641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28617-L28641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28617-L28641) · [Before (L27646-L27669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27646-L27669)

```diff
-                     function sz(DD) {
-                       let {
-                         place: ED,
-                         isOpen: aD,
-                         t: cD
-                       } = DD;
-                       const {
-                         at: mD
-                       } = ED;
-                       return (0, QD.jsxs)("details", {
-                         className: "StudioAiCodeInPlace",
-                         open: aD,
-                         children: [(0, QD.jsxs)("summary", {
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "file-lines",
-                             "aria-hidden": !0
- ... (8 more removed lines; see GitHub link above)
+                       function Rg(UU) {
+                         let {
+                           place: pU,
+                           isOpen: aU,
+                           t: EU
+                         } = UU;
+                         const {
+                           at: cU
+                         } = pU;
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiCodeInPlace",
+                           open: aU,
+                           children: [(0, xU.jsxs)("summary", {
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "file-lines",
+                               "aria-hidden": !0
+ ... (9 more added lines; see GitHub link above)
```

#### 1622. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27705-L27711` → after: `L28644-L28691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28644-L28691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28644-L28691) · [Before (L27705-L27711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27705-L27711)

```diff
-                         }, `added-${aD}`))), "insert" === ED.kind && ED.next.map(((DD, ED) => (0, QD.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: `  ${DD}`
+                         })
+                       }
+ 
+                       function Fg(UU) {
+                         let {
+                           place: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           at: EU
+                         } = pU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [(0, xU.jsxs)("span", {
+                             className: dU()("StudioAiCodeInPlaceLine", {
+                               StudioAiCodeInPlaceRemoved: "replace" === pU.kind
+                             }),
+ ... (32 more added lines; see GitHub link above)
```

#### 1623. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27713-L27719` → after: `L28693-L28770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28693-L28770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28693-L28770) · [Before (L27713-L27719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27713-L27719)

```diff
-                         }, `next-${ED}`))), "insert" === ED.kind && ED.next.length >= nz && (0, QD.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceMore",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, QD.jsxs)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: ["  \u2026 ", aD("the rest of"), " ", ED.name]
+                         })
+                       }
+                       const Pg = 2;
+ 
+                       function Ig(UU) {
+                         let {
+                           facts: pU,
+                           hardestSteps: aU = null,
+                           afterHardestStep: EU = null,
+                           feature: cU = null,
+                           askedAbout: XU = null,
+                           isAlso: HU = !1,
+                           context: sU
+                         } = UU;
+                         const {
+                           t: hU
+ ... (62 more added lines; see GitHub link above)
```

#### 1624. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27721-L27724` → after: `L28772-L28773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28772-L28773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28772-L28773) · [Before (L27721-L27724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27721-L27724)

```diff
-                         })]
-                       })
-                     }
-                     const uz = 2;
+                         })
+                       }
```

#### 1625. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27726-L27746` → after: `L28775-L28812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28775-L28812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28775-L28812) · [Before (L27726-L27746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27726-L27746)

```diff
-                     function yz(DD) {
-                       let {
-                         facts: ED,
-                         hardestSteps: aD = null,
-                         afterHardestStep: cD = null,
-                         feature: mD = null,
-                         askedAbout: kD = null,
-                         isAlso: vD = !1,
-                         context: nD
-                       } = DD;
-                       const {
-                         t: sD
-                       } = nD, ID = mo(nD.worldCode, sD), uD = new Set, yD = DD => ko(DD, ID, uD);
-                       return (0, QD.jsxs)("div", {
-                         className: TD()("StudioAiDataFacts", {
-                           StudioAiAlsoInData: vD
- ... (5 more removed lines; see GitHub link above)
+                       function Zg(UU, pU) {
+                         return [UU, ...pU.map((UU => "string" === typeof UU ? UU : "code" in UU ? UU.code : ""))].join(" ")
+                       }
+ 
+                       function xg(UU, pU, aU, EU, cU, XU) {
+                         const dU = aU.map((UU => {
+                           const {
+                             label: pU,
+                             parts: aU
+                           } = il(UU, cU, XU);
+                           return Zg(pU, aU)
+                         }));
+                         return [UU, ...pU, ...dU, ...null === EU ? [] : [Zg("", [...EU.label, ...EU.parts])]].join("\n")
+                       }
+ 
+                       function zg(UU, pU, aU, EU, cU, XU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 1626. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27748-L27750` → after: `L28814-L28816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28814-L28816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28814-L28816) · [Before (L27748-L27750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27748-L27750)

```diff
-                           }), sD(vD ? "Also in your data" : "What your data shows")]
-                         }), (0, QD.jsxs)("ul", {
-                           children: [ED.map(((DD, ED) => {
+                           })]
+                         }), dU = jl(pU, cU), HU = (0, xU.jsx)("ul", {
+                           children: pU.map((UU => {
```

#### 1627. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27755` → after: `L28821-L28825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28821-L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28821-L28825) · [Before (L27755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27755)

```diff
-                               mD = "deaths" === DD.kind ? JP(aD.parts, BP(DD.death, nD.worldCode)) : aD.parts;
+                               {
+                                 fact: XU
+                               } = UU,
+                               dU = "spot" === XU.kind && (0, NA.k)(UU.eventType) && "" !== XU.value ? `${UU.eventType}: ${XU.value}` : null,
+                               HU = null === dU ? pU.parts : CZ(pU.parts, bZ(dU, EU.worldCode));
```

#### 1628. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27760` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28830) · [Before (L27760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27760)

```diff
-                                 parts: yD(mD),
+                                 parts: HU,
```

#### 1629. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27763-L27863` → after: `L28833-L28848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28833-L28848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28833-L28848) · [Before (L27763-L27863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27763-L27863)

```diff
-                             }, ED)
-                           })), null !== aD && (0, QD.jsxs)("li", {
-                             className: "StudioAiHardestSteps",
-                             children: [(0, QD.jsxs)("strong", {
-                               children: [aD.title, ":"]
-                             }), (0, QD.jsx)("ol", {
-                               children: aD.rows.map(((DD, ED) => {
-                                 let {
-                                   label: aD,
-                                   parts: cD
-                                 } = DD;
-                                 return (0, QD.jsxs)("li", {
-                                   children: [(0, QD.jsxs)("strong", {
-                                     children: [aD, ":"]
-                                   }), " ", (0, QD.jsx)(Bi, {
-                                     parts: yD(cD),
- ... (85 more removed lines; see GitHub link above)
+                             }, UU.eventType)
+                           }))
+                         });
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiDataFacts StudioAiYourEvents",
+                           open: !aU,
+                           children: [(0, xU.jsx)("summary", {
+                             className: "StudioAiDataFactsTitle",
+                             children: XU
+                           }), null !== dU && (0, xU.jsx)("p", {
+                             className: "StudioAiYourEventsHint",
+                             children: dU
+                           }), HU]
+                         })
+                       }
+                       const Yg = 2;
```

#### 1630. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27865-L27886` → after: `L28850-L28856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28850-L28856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28850-L28856) · [Before (L27865-L27886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27865-L27886)

```diff
-                     function Vz(DD) {
-                       let {
-                         card: ED,
-                         events: aD,
-                         trackHeading: cD,
-                         isGentle: mD,
-                         context: kD
-                       } = DD;
-                       const {
-                         t: vD
-                       } = kD, {
-                         missing: nD,
-                         next: sD,
-                         hint: ID
-                       } = function(DD, ED, aD, cD, mD) {
-                         if (kC(aD)) return {
- ... (6 more removed lines; see GitHub link above)
+                       function Ng(UU) {
+                         let {
+                           card: pU,
+                           events: aU,
+                           trackHeading: EU,
+                           isGentle: cU,
+                           context: XU
```

#### 1631. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27888-L27901` → after: `L28858-L28860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28858-L28860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28858-L28860) · [Before (L27888-L27901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27888-L27901)

```diff
-                         let TD, vD = [];
-                         if ("fewPlayers" === kD.kind) {
-                           const DD = kD.days < 7 ? ` (${kD.days} ${1===kD.days?mD("day"):mD("days")})` : "",
-                             ED = 1 === kD.players ? mD("player this week") : mD("players this week");
-                           TD = 0 === kD.players ? mD("No players this week, so treat the reasons below as guesses.") : `${mD("Only")} ${kD.players} ${ED}${DD}: ${mD("too few to tell why people leave, so treat the reasons below as guesses.")}`, vD = kD.eventTypes
-                         } else TD = kD.isInCode ? mD("None of your game's events has reached Studio yet, so it sees when players leave but not what they were doing.") : mD("Your game sends no events yet, so Studio sees when players leave but not what they were doing.");
-                         let nD = null;
-                         0 === ED.length && vD.length > 0 ? nD = [`${mD("You already log")} `, ...mW(vD.slice(0, kW), mD), `: ${mD("they will say more as players come.")}`] : 0 === ED.length && null !== cD && (nD = [`${mD("Start with the line under")} "${cD}" ${mD("below.")}`]);
-                         let sD = null;
-                         return ED.length > 0 ? sD = [`${mD("Studio shows each one after about")} ${Jb} ${mD("players send it")}: `, {
-                           stat: "playersPerEvent"
-                         }] : "fewPlayers" === kD.kind && (sD = [`${mD("Studio can say why players leave after about")} ${Bb} ${mD("players a week")}: `, {
-                           stat: "sessionDropoff"
-                         }]), {
+                         const {
+                           t: HU
+                         } = XU, {
```

#### 1632. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27905-L27929` → after: `L28864-L28865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28864-L28865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28864-L28865) · [Before (L27905-L27929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27905-L27929)

```diff
-                         }
-                       }(ED, aD, kD.ageBand, cD, vD), uD = kC(kD.ageBand), yD = null === ID ? null : (0, QD.jsx)("p", {
-                         className: "StudioAiMeasureFirstHint",
-                         children: (0, QD.jsx)(Bi, {
-                           parts: ID,
-                           context: kD
-                         })
-                       }), SD = `${aD.length} ${1===aD.length?vD("event to log"):vD("events to log")}`;
-                       return (0, QD.jsxs)("div", {
-                         className: TD()("StudioAiMeasureFirst", {
-                           StudioAiMeasureFirstInvite: uD
-                         }),
-                         children: [(0, QD.jsxs)("p", {
-                           className: "StudioAiMeasureFirstTitle",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: uD ? "lightbulb" : "hourglass",
- ... (9 more removed lines; see GitHub link above)
+                         } = iq(pU, aU, XU.ageBand, EU, HU), vU = FV(XU.ageBand), AU = null === DU ? null : (0, xU.jsx)("p", {
+                           className: "StudioAiMeasureFirstHint",
```

#### 1633. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27934-L27939` → after: `L28870-L28878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28870-L28878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28870-L28878) · [Before (L27934-L27939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27934-L27939)

```diff
-                         }), 0 === aD.length ? yD : (0, QD.jsxs)("details", {
-                           open: aD.length <= jz,
-                           children: [(0, QD.jsxs)("summary", {
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "caret-right",
-                               className: "StudioAiMeasureFirstCaret",
+                         }), nU = `${aU.length} ${1===aU.length?HU("event to log"):HU("events to log")}`;
+                         return (0, xU.jsxs)("div", {
+                           className: dU()("StudioAiMeasureFirst", {
+                             StudioAiMeasureFirstInvite: vU
+                           }),
+                           children: [(0, xU.jsxs)("p", {
+                             className: "StudioAiMeasureFirstTitle",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: vU ? "lightbulb" : "hourglass",
```

#### 1634. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27942-L27963` → after: `L28919-L28921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28919-L28921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28919-L28921) · [Before (L27942-L27963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27942-L27963)

```diff
-                           }), (0, QD.jsx)("ul", {
-                             children: aD.map((DD => (0, QD.jsxs)("li", {
-                               children: [(0, QD.jsxs)("p", {
-                                 children: [(0, QD.jsx)("code", {
-                                   children: DD.eventType
-                                 }), " ", vD("shows"), " ", vD(uD ? DD.youngSees : DD.sees), "."]
-                               }), (0, QD.jsx)(li, {
-                                 line: {
-                                   id: "",
-                                   callback: DD.callback,
-                                   eventType: DD.eventType,
-                                   code: DD.code,
-                                   sees: DD.sees
-                                 },
-                                 isGentle: mD,
-                                 t: vD
- ... (6 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
```

#### 1635. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27965-L27989` → after: `L28923-L28951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28923-L28951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28923-L28951) · [Before (L27965-L27989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27965-L27989)

```diff
-                     function ez(DD) {
-                       let {
-                         stages: ED,
-                         isGentle: aD,
-                         context: cD
-                       } = DD;
-                       const {
-                         onOpenStat: mD,
-                         t: kD
-                       } = cD;
-                       return (0, QD.jsx)("ol", {
-                         className: "StudioAiJourneyStrip",
-                         "aria-label": kD("How players get on in your game"),
-                         children: ED.map((DD => {
-                           const ED = DD.statKeys.slice(0, uz).flatMap((DD => {
-                               const ED = ta(DD);
- ... (9 more removed lines; see GitHub link above)
+                       function Lg(UU) {
+                         let {
+                           stages: pU,
+                           isGentle: aU,
+                           context: EU
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           t: XU
+                         } = EU;
+                         return (0, xU.jsx)("ol", {
+                           className: "StudioAiJourneyStrip",
+                           "aria-label": XU("How players get on in your game"),
+                           children: pU.map((UU => {
+                             const pU = UU.statKeys.slice(0, Pg).flatMap((UU => {
+                                 const pU = ya(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 1636. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27991-L27992` → after: `L28953-L28957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28953-L28957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28953-L28957) · [Before (L27991-L27992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27991-L27992)

```diff
-                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${DD.verdict}`,
-                                   children: kD(dn(DD.verdict, aD))
+                                   className: "StudioAiJourneyStepReason",
+                                   children: UU.reason
+                                 }), (0, xU.jsxs)("span", {
+                                   className: "StudioAiJourneyStepTypical",
+                                   children: [XU(wD), ": ", UU.typical]
```

#### 1637. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27994-L27999` → after: `L28959-L28977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28959-L28977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28959-L28977) · [Before (L27994-L27999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L27994-L27999)

```diff
-                               }), (0, QD.jsx)("span", {
-                                 className: "StudioAiJourneyStepReason",
-                                 children: DD.reason
-                               }), (0, QD.jsxs)("span", {
-                                 className: "StudioAiJourneyStepTypical",
-                                 children: [kD(Ts), ": ", DD.typical]
+                               });
+                             return (0, xU.jsxs)("li", {
+                               className: `StudioAiJourneyStep StudioAiJourneyStep-${UU.verdict}`,
+                               children: [void 0 === cU || void 0 === dU ? (0, xU.jsx)("div", {
+                                 className: "StudioAiJourneyStepOpen",
+                                 children: HU
+                               }) : (0, xU.jsx)("button", {
+                                 type: "button",
+                                 className: "StudioAiJourneyStepOpen",
+                                 onClick: () => {
+                                   cU(dU.key)
+                                 },
+                                 children: HU
+                               }), pU.length > 0 && (0, xU.jsx)("span", {
+                                 className: "StudioAiJourneyStepLinks",
+                                 children: pU.map((UU => (0, xU.jsx)(Co, {
+ ... (3 more added lines; see GitHub link above)
```

#### 1638. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28001-L28024` → after: `L28979-L28982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28979-L28982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28979-L28982) · [Before (L28001-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28001-L28024)

```diff
-                             });
-                           return (0, QD.jsxs)("li", {
-                             className: `StudioAiJourneyStep StudioAiJourneyStep-${DD.verdict}`,
-                             children: [void 0 === mD || void 0 === TD ? (0, QD.jsx)("div", {
-                               className: "StudioAiJourneyStepOpen",
-                               children: vD
-                             }) : (0, QD.jsx)("button", {
-                               type: "button",
-                               className: "StudioAiJourneyStepOpen",
-                               onClick: () => {
-                                 mD(TD.key)
-                               },
-                               children: vD
-                             }), ED.length > 0 && (0, QD.jsx)("span", {
-                               className: "StudioAiJourneyStepLinks",
-                               children: ED.map((DD => (0, QD.jsx)(ci, {
- ... (8 more removed lines; see GitHub link above)
+                             }, UU.key)
+                           }))
+                         })
+                       }
```

#### 1639. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28026-L28032` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28984) · [Before (L28026-L28032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28026-L28032)

```diff
-                     function bz(DD) {
-                       let {
-                         sectionKey: ED,
-                         heading: aD,
-                         t: cD
-                       } = DD;
-                       const mD = cn.find((DD => {
+                       function Gg(UU) {
```

#### 1640. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28034` → after: `L28986-L28988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28986-L28988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28986-L28988) · [Before (L28034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28034)

```diff
-                           key: aD
+                           sectionKey: pU,
+                           heading: aU,
+                           t: EU
```

#### 1641. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28036-L28044` → after: `L28990-L29002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28990-L29002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28990-L29002) · [Before (L28036-L28044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28036-L28044)

```diff
-                         return aD === ED
-                       }));
-                       return (0, QD.jsxs)("h3", {
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: mD.icon,
-                           "aria-hidden": !0
-                         }), cD(aD)]
-                       })
-                     }
+                         const cU = oh.find((UU => {
+                           let {
+                             key: aU
+                           } = UU;
+                           return aU === pU
+                         }));
+                         return (0, xU.jsxs)("h3", {
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: cU.icon,
+                             "aria-hidden": !0
+                           }), EU(aU)]
+                         })
+                       }
```

#### 1642. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28046-L28059` → after: `L29004-L29017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29004-L29017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29004-L29017) · [Before (L28046-L28059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28046-L28059)

```diff
-                     function Wz(DD, ED, aD) {
-                       return (0, QD.jsx)("ul", {
-                         className: "StudioAiTrackItems",
-                         children: DD.map((DD => (0, QD.jsxs)("li", {
-                           children: [(0, QD.jsx)("p", {
-                             children: bi(DD.text, aD, Ux)
-                           }), (0, QD.jsx)(li, {
-                             line: DD.line,
-                             isGentle: ED,
-                             t: aD.t
-                           })]
-                         }, DD.line.id)))
-                       })
-                     }
+                       function Sg(UU, pU, aU) {
+                         return (0, xU.jsx)("ul", {
+                           className: "StudioAiTrackItems",
+                           children: UU.map((UU => (0, xU.jsxs)("li", {
+                             children: [(0, xU.jsx)("p", {
+                               children: Lo(UU.text, aU, so)
+                             }), (0, xU.jsx)(hg, {
+                               line: UU.line,
+                               isGentle: pU,
+                               t: aU.t
+                             })]
+                           }, UU.line.id)))
+                         })
+                       }
```

#### 1643. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28061-L28144` → after: `L29019-L29022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29019-L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29019-L29022) · [Before (L28061-L28144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28061-L28144)

```diff
-                     function wz(DD) {
-                       var ED, aD, mD, kD, TD;
-                       let {
-                         markdown: vD,
-                         onOpenStat: nD,
-                         statDays: sD = 7,
-                         nextChangeKey: ID,
-                         nextChangeTarget: uD = null,
-                         journey: yD,
-                         trackLines: SD = null,
-                         isGentle: CD,
-                         knownCodeNames: jD = null,
-                         checkedNumbers: VD = null,
-                         knownConstantLines: eD = null,
-                         worldCode: bD = null,
-                         checkData: WD = null,
- ... (68 more removed lines; see GitHub link above)
+                       function ig(UU) {
+                         var pU, aU, cU, XU, dU;
+                         let {
+                           markdown: HU,
```

#### 1644. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28146-L28189` → after: `L29024-L29028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29024-L29028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29024-L29028) · [Before (L28146-L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28146-L28189)

```diff
-                           days: sD,
-                           t: BD,
-                           codeNames: jD,
-                           checkedNumbers: zD.checkedNumbers,
-                           goodStages: zD.goodStages,
-                           constantLines: eD,
-                           constantDirections: zD.constantDirections,
-                           constantRoles: zD.constantRoles,
-                           constantGoals: zD.constantGoals,
-                           turnedGoals: zD.turnedGoals,
-                           itemNames: oD,
-                           apiNames: LD,
-                           worldCode: bD,
-                           isCodeInPlaceOpen: null === MD ? !0 === CD : kC(MD),
-                           fewPlayers: pD && "fewPlayers" === (null === KD || void 0 === KD ? void 0 : KD.thin.kind) ? KD.thin.players : null,
-                           checkData: WD,
- ... (28 more removed lines; see GitHub link above)
+                           statDays: hU = 7,
+                           nextChangeKey: DU,
+                           nextChangeTarget: vU = null,
+                           journey: AU,
+                           trackLines: nU = null,
```

#### 1645. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28191-L28264` → after: `L29030-L29057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29030-L29057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29030-L29057) · [Before (L28191-L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28191-L28264)

```diff
-                           context: gD
-                         }),
-                         aE = DD => 0 === ay(DD).length ? DD : cy(DD),
-                         cE = null === fD || void 0 === fD ? void 0 : fD.sections.find((DD => "fixFirst" === DD.key)),
-                         mE = void 0 === cE ? null : dF(aE(cE.markdown)),
-                         kE = null !== (aD = null === mE || void 0 === mE ? void 0 : mE.nextChange) && void 0 !== aD ? aD : null,
-                         TE = null !== EE || null !== kE;
-                       if ((0, cD.useLayoutEffect)((() => {
-                           null === qD || void 0 === qD || qD(TE)
-                         }), [TE, qD]), null === fD) return (0, QD.jsxs)("div", {
-                         className: "StudioAiAnswerText",
-                         children: [EE, TE ? (0, QD.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [Qi(aE(UD), gD), OD]
-                         }) : (0, QD.jsxs)(QD.Fragment, {
-                           children: [Qi(aE(UD), gD), OD]
- ... (58 more removed lines; see GitHub link above)
+                           knownCodeNames: VU = null,
+                           checkedNumbers: bU = null,
+                           knownConstantLines: CU = null,
+                           worldCode: rU = null,
+                           checkData: TU = null,
+                           ageBand: WU = null,
+                           numberFacts: qU = null,
+                           dataFacts: lU = null,
+                           moreDataFacts: RU = null,
+                           yourEvents: FU = null,
+                           weeklyPlayers: PU = null,
+                           measureFirst: IU = null,
+                           hardestSteps: ZU = null,
+                           askedAbout: zU = null,
+                           onHiddenBodyChange: BU
+                         } = UU;
+ ... (12 more added lines; see GitHub link above)
```

#### 1646. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28266-L28289` → after: `L29059-L29172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29059-L29172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29059-L29172) · [Before (L28266-L28289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28266-L28289)

```diff
-                         }(wE, MD, BD),
-                         AE = 0 === VE.length ? null : (0, QD.jsx)(yz, {
-                           facts: VE,
-                           isAlso: !0,
-                           context: gD
-                         }),
-                         PE = [...eE, ...(null !== (TD = null === WE || void 0 === WE ? void 0 : WE.rows) && void 0 !== TD ? TD : []).map((DD => {
-                           let {
-                             label: ED,
-                             parts: aD
-                           } = DD;
-                           return Sz(ED, aD)
-                         })), ...null === ME ? [] : [Sz("", ME.parts)]],
-                         NE = Sx([jE, ...PE].join("\n"), bD),
-                         GE = null === GD ? [] : function(DD, ED, aD) {
-                           if (!kC(aD)) return [];
- ... (8 more removed lines; see GitHub link above)
+                         }), [LU]);
+                         const GU = (0, EU.useMemo)((() => null === YU || null === rU ? null : {
+                             bloxd: YU,
+                             game: MR(rU)
+                           }), [YU, rU]),
+                           [SU, iU] = (0, EU.useState)(null),
+                           jU = (0, EU.useMemo)((() => fF(HU, null !== VU && void 0 !== VU ? VU : new Set)), [HU, VU]);
+                         (0, EU.useEffect)((() => {
+                           if (!jU) return;
+                           let UU = !0;
+                           return AI().then((pU => {
+                             UU && iU(pU)
+                           }), (UU => {
+                             console.error("Studio AI couldn't load Bloxd's game API names", UU)
+                           })), () => {
+                             UU = !1
+ ... (98 more added lines; see GitHub link above)
```

#### 1647. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28295-L28317` → after: `L29178-L29191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29178-L29191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29178-L29191) · [Before (L28295-L28317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28295-L28317)

```diff
-                           }));
-                           return [DD, ...ED, ...TD, ...null === cD ? [] : [Sz("", [...cD.label, ...cD.parts])]].join("\n")
-                         }(jE, PE, GE, KE, MD, BD), bD),
-                         QE = [...GE.map((DD => {
-                           let {
-                             eventType: ED
-                           } = DD;
-                           return ED
-                         })), ...null === tE ? [] : [tE.event.eventType]],
-                         rE = null === rD ? null : function(DD, ED) {
-                           var aD;
-                           let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-                           return null !== (aD = DD.find((DD => !cD.includes(DD.eventType) && !DF(DD, ED)))) && void 0 !== aD ? aD : null
-                         }(rD, HE, QE),
-                         qE = null === rE ? null : function(DD, ED, aD) {
-                           const cD = "young" === ED,
- ... (7 more removed lines; see GitHub link above)
+                           })),
+                           rp = null === ZU ? [] : Dl(ZU, [...Kp, ...bp], `${Vp}\n${zg(Xp,TU,vU,PU,HU,gU)}`, WU),
+                           Tp = null === ZU || 0 === rp.length ? null : vl(ZU, rp, WU, uU),
+                           fp = Hq(null === ZU || void 0 === ZU ? void 0 : ZU.after, [Vp, ...Cp].join("\n"), WU),
+                           Wp = null === fp ? null : sq(fp, WU, uU),
+                           qp = 0 === bp.length ? null : (0, xU.jsx)(Ig, {
+                             facts: bp,
+                             isAlso: !0,
+                             context: gU
+                           }),
+                           lp = [...Cp, ...(null !== (dU = null === Tp || void 0 === Tp ? void 0 : Tp.rows) && void 0 !== dU ? dU : []).map((UU => {
+                             let {
+                               label: pU,
+                               parts: aU
```

#### 1648. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28319-L28465` → after: `L29193-L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29193-L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29193-L29315) · [Before (L28319-L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28319-L28465)

```diff
-                           switch (TD.kind) {
-                             case "step": {
-                               const ED = [`${(0,fk.d)(DD.said)} ${aD("in your description")}`],
-                                 vD = null === TD.category ? "" : ` ${aD("in")} ${TD.category}`;
-                               if (cD) return {
-                                 label: ED,
-                                 parts: [`${(0,fk.j)(TD.players)} ${aD("players got to")} ${TD.step} ${kD}, ${aD("of")} ${(0,fk.j)(TD.first.players)} ${aD("who got to")} ${TD.first.name}${vD} `, mD]
-                               };
-                               const nD = null === TD.before ? "" : `, ${(0,fk.j)(TD.before.players)} \u2192 ${(0,fk.j)(TD.players)} ${aD("from")} ${TD.before.name}`;
-                               return {
-                                 label: ED,
-                                 parts: [`${(0,fk.j)(TD.players)} ${aD("of the")} ${(0,fk.j)(TD.first.players)} ${aD("players who reached")} ${TD.first.name} ${aD("got to")} ${TD.step}${nD}${vD} (${kD}) `, mD]
-                               }
-                             }
-                             case "deaths": {
-                               const ED = "" === TD.category ? "" : ` ${aD("in")} ${TD.category}`,
- ... (131 more removed lines; see GitHub link above)
+                             return Zg(pU, aU)
+                           })), ...null === Wp ? [] : [Zg("", Wp.parts)]],
+                           Rp = Mk([Vp, ...lp].join("\n"), rU),
+                           Fp = null === FU ? [] : Ll(FU, Rp, WU),
+                           Pp = null === FU ? null : LZ(FU, rU, Rp, Fp, WU),
+                           Ip = null === Pp ? null : iZ(Pp, WU, uU),
+                           Zp = Mk(xg(Vp, lp, Fp, Ip, WU, uU), rU),
+                           xp = [...Fp.map((UU => {
+                             let {
+                               eventType: pU
+                             } = UU;
+                             return pU
+                           })), ...null === Pp ? [] : [Pp.event.eventType]],
+                           zp = null === zU ? null : ub(zU, Zp, xp),
+                           Bp = null === zp ? null : Yb(zp, WU, uU),
+                           Yp = 0 === Kp.length && null === Tp && null === Wp && null === Pp && null === Bp ? null : (0, xU.jsx)(Ig, {
+ ... (107 more added lines; see GitHub link above)
```

#### 1649. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28474-L28515` → after: `L29319-L29339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29319-L29339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29319-L29339) · [Before (L28474-L28515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28474-L28515)

```diff
-                           }, null !== DE && void 0 !== DE ? DE : ""), null !== yE && void 0 !== yE ? yE : mE.rest)
-                         } else LE && "tryNext" === cD.key ? lE(cD, null, (0, rF.E)(aE(cD.markdown)), null === YE) : fE(xE(cD, Qi(aE(cD.markdown), gD)));
-                         "goingWell" === cD.key && (pE = iE.length)
-                       }
-                       if (RE && null !== oE && iE.splice(pE, 0, oE), !nE && vE.length > 0) {
-                         const DD = {
-                           key: "trackNext",
-                           heading: Tn("trackNext", dD)
-                         };
-                         fE(xE(DD, Wz(Ty("", vE, BD), dD, gD)))
-                       }
-                       0 === iE.length && zE.length > 0 && iE.push(zE.shift());
-                       const ZE = (0, QD.jsxs)(QD.Fragment, {
-                           children: [iE, zE.length > 0 && (0, QD.jsxs)("details", {
-                             className: "StudioAiKidMore",
-                             children: [(0, QD.jsxs)("summary", {
- ... (26 more removed lines; see GitHub link above)
+                           });
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiAnswerText",
+                           children: ["" !== Mp && (0, xU.jsx)("div", {
+                             className: "StudioAiAnswerSummary",
+                             children: go(ap(Mp), gU)
+                           }), null !== op && (0, xU.jsxs)("p", {
+                             className: "StudioAiKidGoingWell",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "star",
+                               "aria-hidden": !0
+                             }), (0, xU.jsxs)("span", {
+                               children: [(0, xU.jsxs)("strong", {
+                                 children: [uU("Going well"), ":"]
+                               }), " ", Lo(op, gU)]
+                             })]
+ ... (5 more added lines; see GitHub link above)
```

#### 1650. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28517-L28532` → after: `L29341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29341) · [Before (L28517-L28532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28517-L28532)

```diff
-                         }), !RE && oE, BE, AE, JE, EE, OE, TE ? (0, QD.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [ZE, ZD, OD]
-                         }) : (0, QD.jsxs)(QD.Fragment, {
-                           children: [ZE, ZD, OD]
-                         })]
-                       })
-                     }
-                     var Mz = aD(412),
-                       Az = aD(1530),
-                       Pz = aD(10334),
-                       Nz = aD(1456);
-                     const Gz = 102e4;class tz {
-                       constructor(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                         this.userContext = DD, this.gameAnalyticsId = ED, this.overviewGameServerUrl = aD
+                         })
```

#### 1651. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28534-L28536` → after: `L29343-L29377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29343-L29377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29343-L29377) · [Before (L28534-L28536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28534-L28536)

```diff
-                       async askOverview(DD, ED) {
-                         for (let cD = 0;; cD++) {
-                           const mD = (0, En.j)(Gz, ED);
+                       var jg = aU(434),
+                         eg = aU(1577),
+                         Qg = aU(10419),
+                         tg = aU(1484);
+                       const Jg = 102e4;class yg {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                           this.userContext = UU, this.gameAnalyticsId = pU, this.overviewGameServerUrl = aU
+                         }
+                         async askOverview(UU, pU) {
+                           for (let EU = 0;; EU++) {
+                             const cU = (0, yh.g)(Jg, pU);
+                             try {
+                               const {
+                                 gameServerUrl: pU
+                               } = await bU.e.getStudioAiGameServer(this.userContext, cU.signal);
+ ... (19 more added lines; see GitHub link above)
```

#### 1652. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28538-L28543` → after: `L29379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29379) · [Before (L28538-L28543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28538-L28543)

```diff
-                             const {
-                               gameServerUrl: ED
-                             } = await VD.b.getStudioAiGameServer(this.userContext, mD.signal);
-                             if (null === ED) throw new Error("Studio AI: the social server knows of no game server");
-                             const aD = await this.post(ED, "overview", DD, mD.signal);
-                             return this.overviewGameServerUrl = ED, aD
+                             return await this.post(this.overviewGameServerUrl, "repair", UU, aU.signal)
```

#### 1653. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28545-L28546` → after: `L29381-L29382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29381-L29382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29381-L29382) · [Before (L28545-L28546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28545-L28546)

```diff
-                             if (ED.aborted) throw (0, En.g)(ED);
-                             if (cD >= 1 || mD.signal.aborted || aD instanceof Mz.e && 435 === aD.httpCode) return console.warn("Studio AI: the game server couldn't answer", aD), {
+                             if (pU.aborted) throw (0, yh.f)(pU);
+                             return console.warn("Studio AI: the game server couldn't repair its answer", EU), {
```

#### 1654. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28548-L28549` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29384) · [Before (L28548-L28549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28548-L28549)

```diff
-                             };
-                             console.warn("Studio AI: the game server couldn't be reached, so another is asked", aD)
+                             }
```

#### 1655. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28555-L28559` → after: `L29405-L29448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29405-L29448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29405-L29448) · [Before (L28555-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28555-L28559)

```diff
-                       async askRepair(DD, ED) {
-                         if (null === this.overviewGameServerUrl) return {
-                           outcome: "failed"
-                         };
-                         const aD = (0, En.j)(Gz, ED);
+                       class kg {
+                         constructor(UU) {
+                           this.userContext = UU
+                         }
+                         getGameStats(UU) {
+                           return eU.d.getGameStats(this.userContext, UU, "all")
+                         }
+                         getCustomGameBaseline() {
+                           return eU.d.getCustomGameBaseline(this.userContext, "all")
+                         }
+                         getGameCcu(UU, pU) {
+                           return eU.d.getGameCcu(this.userContext, UU, pU, "all")
+                         }
+                         getGameCustomEvents(UU) {
+                           return eU.d.getGameCustomEvents(this.userContext, UU)
+                         }
+ ... (28 more added lines; see GitHub link above)
```

#### 1656. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28561` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29450) · [Before (L28561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28561)

```diff
-                           return await this.post(this.overviewGameServerUrl, "repair", DD, aD.signal)
+                           return await aU()
```

#### 1657. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28563-L28568` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29452) · [Before (L28563-L28568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28563-L28568)

```diff
-                           if (ED.aborted) throw (0, En.g)(ED);
-                           return console.warn("Studio AI: the game server couldn't repair its answer", cD), {
-                             outcome: "failed"
-                           }
-                         } finally {
-                           aD.clear()
+                           return console.error(`The Studio AI export couldn't load ${pU}`, EU), UU.push(pU), null
```

#### 1658. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28571-L28625` → after: `L29455-L29506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29455-L29506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29455-L29506) · [Before (L28571-L28625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28571-L28625)

```diff
-                       async post(DD, ED, aD, cD) {
-                         const mD = Az.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Pz.g.hostFor(DD));
-                         if (mD.isError()) throw new Error(`Studio AI: ${mD.asError().message}`);
-                         const kD = `${Az.clientSideServerUrls.getHttpUrlFromWebSocketUrl(mD.getValue())}/studio-ai/ask`,
-                           TD = {
-                             gameAnalyticsId: this.gameAnalyticsId,
-                             ageBand: aD.ageBand,
-                             gameTier: aD.gameTier,
-                             step: ED
-                           };
-                         return await (0, Nz.postJsonWithMetricsCookiesAndJsonResponse)(kD, TD, {
-                           retries: 0,
-                           signal: cD
-                         }, this.userContext.getMetricsCookies())
-                       }
-                     }
- ... (39 more removed lines; see GitHub link above)
+                       async function Og(UU, pU, aU, EU) {
+                         const cU = Object.entries(EU.playerTotals).filter((UU => {
+                             let [pU] = UU;
+                             return pU !== GE.b
+                           })).map((UU => {
+                             let [pU, aU] = UU;
+                             const EU = Object.entries(aU).flatMap((UU => {
+                                 let [aU, EU] = UU;
+                                 return Object.entries(EU).map((UU => {
+                                   let [EU, cU] = UU;
+                                   return {
+                                     event: {
+                                       game_category_id: pU,
+                                       event_type: aU,
+                                       event_value: EU
+                                     },
+ ... (36 more added lines; see GitHub link above)
```

#### 1659. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28627-L28634` → after: `L29508-L29540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29508-L29540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29508-L29540) · [Before (L28627-L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28627-L28634)

```diff
-                     }
-                     const Hz = 15,
-                       Qz = 3,
-                       rz = "how many players got each event in the flow and went from one to the next";async function qz(DD, ED, aD) {
-                       try {
-                         return await aD()
-                       } catch (cD) {
-                         return console.error(`The Studio AI export couldn't load ${ED}`, cD), DD.push(ED), null
+                       async function Um(UU, pU, aU, EU, cU) {
+                         let XU = "saved",
+                           dU = EU;
+                         if (null === dU && null !== cU && (XU = "automatic", dU = await Og(UU, pU, aU, cU)), null === dU) return null;
+                         const HU = TX(aU, dU, !1),
+                           sU = await wg(UU, "the event flow's counts", (() => pU.getGameEventFlow({
+                             ...HU.request,
+                             requestedNodeIndices: HU.nodeKeys.map(((UU, pU) => pU))
+                           })));
+                         if (null === sU) return null;
+                         if (sU.arrowsPaused) return UU.push(mg), null;
+                         const hU = lX(HU, WX(HU, sU), new Map),
+                           DU = RX(dU);
+                         return {
+                           source: XU,
+                           edges: FX(dU, hU).flatMap((UU => {
+ ... (17 more added lines; see GitHub link above)
```

#### 1660. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28636-L28681` → after: `L29542-L29551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29542-L29551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29542-L29551) · [Before (L28636-L28681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28636-L28681)

```diff
-                     }
-                     async function Bz(DD, ED, aD, cD, mD) {
-                       let kD = "saved",
-                         TD = cD;
-                       if (null === TD && null !== mD && (kD = "automatic", TD = await async function(DD, ED, aD, cD) {
-                           const mD = Object.entries(cD.playerTotals).filter((DD => {
-                               let [ED] = DD;
-                               return ED !== Ic.b
-                             })).map((DD => {
-                               let [ED, aD] = DD;
-                               const cD = Object.entries(aD).flatMap((DD => {
-                                   let [aD, cD] = DD;
-                                   return Object.entries(cD).map((DD => {
-                                     let [cD, mD] = DD;
-                                     return {
-                                       event: {
- ... (30 more removed lines; see GitHub link above)
+                       async function pm(UU, pU, aU) {
+                         const EU = await wg(UU, "player heatmaps", (() => pU.getGamePlayerHeatmap(aU)));
+                         if (null === EU) return [];
+                         const cU = Object.entries(EU.heatmapsByCategory).sort(((UU, pU) => {
+                             let [, aU] = UU, [, EU] = pU;
+                             return EU.totalCount - aU.totalCount
+                           })).slice(0, gg),
+                           XU = [],
+                           dU = await Promise.all(cU.map((async UU => {
+                             var EU;
```

#### 1661. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28684-L28685` → after: `L29555-L29557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29555-L29557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29555-L29557) · [Before (L28684-L28685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28684-L28685)

```diff
-                               from: TD[ED],
-                               to: TD[aD]
+                               gameCategoryId: cU,
+                               players: dU,
+                               events: null !== (EU = null === HU || void 0 === HU ? void 0 : HU.events) && void 0 !== EU ? EU : []
```
