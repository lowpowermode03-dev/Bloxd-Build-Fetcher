# Changed — Bundle Modifications Report (Part 009 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `9 / 210` (**247** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 986. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13063` → after: `L13598-L13615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13598-L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13598-L13615) · [Before (L13063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13063)

```diff
-         var rF = aD(8530);
+ 
+         function VC(UU, pU) {
+           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const EU = [];
+           let cU = 0;
+           for (const XU of KC(UU, pU, aU)) XU.isChecked || (XU.index > cU && EU.push({
+             text: UU.slice(cU, XU.index),
+             isUnchecked: !1
+           }), EU.push({
+             text: XU.raw,
+             isUnchecked: !0
+           }), cU = XU.index + XU.raw.length);
+           return (cU < UU.length || 0 === EU.length) && EU.push({
+             text: UU.slice(cU),
+             isUnchecked: !1
+           }), EU
+ ... (2 more added lines; see GitHub link above)
```

#### 987. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13070-L13082` → after: `L13622-L13631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13622-L13631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13622-L13631) · [Before (L13070-L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13070-L13082)

```diff
-           const ED = function(DD) {
-             if (DD.includes("/*")) return null;
-             const ED = [];
-             let aD = !1;
-             for (const cD of DD.split("\n")) {
-               const DD = cD.search(RF),
-                 mD = (-1 === DD ? cD : cD.slice(0, DD)).trim(),
-                 kD = -1 === DD ? "" : cD.slice(DD).trim().slice(2).trim();
-               if ("" !== mD) {
-                 if (qF.test(mD) || BF.test(mD)) return null;
-                 aD = !0, JF.test(mD) || ED.push(mD)
-               }
-               "" === kD || JF.test(kD) || ED.push(kD)
+           if (UU.includes("/*")) return null;
+           const pU = [];
+           let aU = !1;
+           for (const EU of UU.split("\n")) {
+             const UU = EU.search(fC),
+               cU = (-1 === UU ? EU : EU.slice(0, UU)).trim(),
+               XU = -1 === UU ? "" : EU.slice(UU).trim().slice(2).trim();
+             if ("" !== cU) {
+               if (CC.test(cU) || rC.test(cU)) return null;
+               aU = !0, TC.test(cU) || pU.push(cU)
```

#### 988. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13084-L13085` → after: `L13633-L13639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13633-L13639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13633-L13639) · [Before (L13084-L13085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13084-L13085)

```diff
-             return aD ? ED : null
-           }(DD);
+             "" === XU || TC.test(XU) || pU.push(XU)
+           }
+           return aU ? pU : null
+         }
+ 
+         function qC(UU) {
+           const pU = WC(UU);
```

#### 989. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13091-L13169` → after: `L13645-L13646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13645-L13646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13645-L13646) · [Before (L13091-L13169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13091-L13169)

```diff
-           const aD = function(DD) {
-             const ED = [],
-               aD = [];
-             let cD = !1,
-               mD = "",
-               kD = "";
-             const TD = () => ({
-                 hasCode: cD,
-                 isBalanced: !1,
-                 comments: ED
-               }),
-               vD = ED => {
-                 var cD;
-                 const mD = function(DD, ED) {
-                   for (let aD = ED; aD < DD.length; aD++) {
-                     const ED = DD[aD];
- ... (63 more removed lines; see GitHub link above)
+           const aU = zC(UU);
+           return aU.hasCode ? aU : {
```

#### 990. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13202` → after: `L13760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13760) · [Before (L13202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13202)

```diff
-           return [null !== (ED = DD.title) && void 0 !== ED ? ED : "", ...aD].join("\n")
+           return [null !== (pU = UU.title) && void 0 !== pU ? pU : "", ...aU].join("\n")
```

#### 991. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13234` → after: `L13798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13798) · [Before (L13234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13234)

```diff
-             rest: (0, rF.E)(DD)
+             rest: (0, bC.D)(UU)
```

#### 992. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13236-L13240` → after: `L13800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13800) · [Before (L13236-L13240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13236-L13240)

```diff
-           const cD = function(DD) {
-             var ED, aD;
-             const cD = (null !== (ED = null === (aD = /^[\s*_]*(?:(?:your|the|one|my)\s+)?next change\b[\s*_:\-\u2013\u2014]*(.*?)[\s*_]*$/i.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : "").replace(/^<(.*)>$/, "$1").trim();
-             return "" === cD ? null : cD
-           }(sn(ED[aD]).text);
+           const EU = SC(pD(pU[aU]).text);
```

#### 993. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13261` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13821) · [Before (L13261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13261)

```diff
-                 TD.push(DD.replace(new RegExp(`^\\s{0,${uD}}`), "")), uD = null === aD ? uD : null;
+                 dU.push(UU.replace(new RegExp(`^\\s{0,${vU}}`), "")), vU = null === aU ? vU : null;
```

#### 994. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13289` → after: `L13849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13849) · [Before (L13289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13289)

```diff
-             for (const DD of (0, rF.E)(AD.join("\n")))
+             for (const UU of (0, bC.D)(qU.join("\n")))
```

#### 995. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13319` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13879) · [Before (L13319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13319)

```diff
-           const bD = [...(0, rF.E)(ED.slice(0, aD).join("\n")), ...CD, ...(0, rF.E)(ED.slice(mD).join("\n"))],
+           const rU = [...(0, bC.D)(pU.slice(0, aU).join("\n")), ...MU, ...(0, bC.D)(pU.slice(cU).join("\n"))],
```

#### 996. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13342` → after: `L13902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13902) · [Before (L13342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13342)

```diff
-           return (0, lk.v)(DD, /(\d+(?:[.,]\d+)*%?)\s*(?:->|\u2192|=>)\s*(\d+(?:[.,]\d+)*%?)(?![*\d])/g, (0, lk.j)("*\\d.,"), (DD => ED.some((ED => {
+           return (0, od.x)(UU, /(\d+(?:[.,]\d+)*%?)\s*(?:->|\u2192|=>)\s*(\d+(?:[.,]\d+)*%?)(?![*\d])/g, (0, od.l)("*\\d.,"), (UU => pU.some((pU => {
```

#### 997. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13345` → after: `L13905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13905) · [Before (L13345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13345)

```diff
-           })) ? DD[0] : `**${DD[1]} \u2192 ${DD[2]}**`))
+           })) ? UU[0] : `**${UU[1]} \u2192 ${UU[2]}**`))
```

#### 998. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13350` → after: `L13910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13910) · [Before (L13350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13350)

```diff
-           return [...DD.matchAll(Ej)].map((DD => `${DD[1]}>${DD[2]}`))
+           return [...UU.matchAll(tC)].map((UU => `${UU[1]}>${UU[2]}`))
```

#### 999. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13379` → after: `L13939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13939) · [Before (L13379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13379)

```diff
-           return mD.map(((DD, kD) => un.test(DD) ? (cD = uj(mD, kD, cD), DD) : cD || !aD && /^\s*#/.test(DD) ? DD : ED(DD))).join("\n")
+           return cU.map(((UU, XU) => ED.test(UU) ? (EU = pr(cU, XU, EU), UU) : EU || !aU && /^\s*#/.test(UU) ? UU : pU(UU))).join("\n")
```

#### 1000. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13401` → after: `L13961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R13961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L13961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L13961) · [Before (L13401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13401)

```diff
-             textEnd: null !== (aD = mD) && void 0 !== aD ? aD : cD
+             textEnd: null !== (aU = cU) && void 0 !== aU ? aU : EU
```

#### 1001. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13438` → after: `L14016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14016) · [Before (L13438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13438)

```diff
-             ED.push(cD[1], ...(null !== (aD = cD[2]) && void 0 !== aD ? aD : "").split(/,\s*/))
+             pU.push(EU[1], ...(null !== (aU = EU[2]) && void 0 !== aU ? aU : "").split(/,\s*/))
```

#### 1002. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13475-L13476` → after: `L14053-L14054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14053-L14054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14053-L14054) · [Before (L13475-L13476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13475-L13476)

```diff
-                 const ED = (null !== (sD = DD[1]) && void 0 !== sD ? sD : DD[2]).trim();
-                 kD.push(ED.toLowerCase()), mD(ED.split(/\s+/).length <= 3 ? ED : "");
+                 const pU = (null !== (hU = UU[1]) && void 0 !== hU ? hU : UU[2]).trim();
+                 XU.push(pU.toLowerCase()), cU(pU.split(/\s+/).length <= 3 ? pU : "");
```

#### 1003. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13492-L13508` → after: `L14070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14070) · [Before (L13492-L13508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13492-L13508)

```diff
-           for (const uD of function(DD) {
-               const ED = [];
-               let aD = [],
-                 cD = "";
-               for (const mD of DD.split(/\r?\n/)) {
-                 if (!mD.startsWith("|")) {
-                   cD = mD;
-                   continue
-                 }
-                 const DD = mD.split("|").slice(1, -1).map((DD => DD.trim()));
-                 cD.startsWith("|") ? DD.every((DD => /^[-: ]*$/.test(DD))) || DD.forEach(((DD, cD) => {
-                   var mD;
-                   /^(?:category|event|value)$/.test(null !== (mD = aD[cD]) && void 0 !== mD ? mD : "") && !/^\(.*\)$/.test(DD) && ED.push(DD)
-                 })) : aD = DD.map((DD => DD.toLowerCase())), cD = mD
-               }
-               return ED
- ... (1 more removed lines; see GitHub link above)
+           for (const vU of vr(pU)) cU(vU);
```

#### 1004. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13522-L13534` → after: `L14084-L14111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14084-L14111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14084-L14111) · [Before (L13522-L13534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13522-L13534)

```diff
-           return ED[aD] = /^[A-Za-z]{2,}[^s]s$/.test(ED[aD]) ? ED[aD].slice(0, -1) : ED[aD], new RegExp(`(?:^|[^\\w])${ED.map(fk.g).join("[`:_\\s]*")}(?:e?s)?(?![\\w])`,"i")}const Nj=new WeakMap;function Gj(DD){return DD.replace(/\[\[[^\]\n]*\]\]/g," ")}function tj(DD,ED){const a … [truncated]
-             b( ? : at | near | by | to | towards ? | from | in | inside | outside | behind | beside | next to | on | above | below | past | through | around | into | reach( ? : es | ed | ing) ? | find( ? : s | ing) ? | open( ? : s | ing) ? )\\ s + ( ? : ( ? : the | your | each |  … [truncated]
-               Qj
-             })\\ b`,"gi"),qj=/^to\s+(?!(?:the|your|each|every|its|their|this|that|first|second|last|next|main|hidden|secret)\s)/i,Bj=/\b(north|south|east|west)(?:ern|wards?)?\b/gi,Jj=/\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\ … [truncated]
-             b( ? : at | near | around | to | from | spot | place | position | coordinates | location)\\ s + \\( ? \\s * (- ? \\d + )\\ s * , (\\s * )(- ? \\d + )( ? : \\s * , \\s * (- ? \\d + )) ? \\s * \\) ? ( ? ![\\d. % ]) $ {
-               Rj
-             }
-             `,"gi"),oj=/\bP(\d+)\b/g;function Lj(DD,ED,aD){return aD.some((aD=>{const cD=(0,lk.g)(aD,/-?\d+(?:\.\d+)?(?![\w.])/g,(0,lk.j)("\\w.")).map((DD=>{let[ED]=DD;return Number(ED)})),mD=cD.indexOf(DD);return-1!==mD&&cD.some(((DD,aD)=>DD===ED&&aD!==mD))}))}function xj(DD,ED, … [truncated]
-             const aD = Gj(DD).replace(/`[^`\n]+`/g, " ");
-             return QF(aD, ED).some((DD => {
-               if (!DD.isChecked) return !1;
-               const ED = aD.slice(DD.index + DD.raw.length, DD.index + DD.raw.length + 30);
-               return DD.raw.endsWith("%") || DD.raw.includes(".") || /^\s*(?:\w+\s+){0,2}(?:players?|sessions?|plays|people|visits|deaths|kills)\b/i.test(ED)
+           return pU[aU] = /^[A-Za-z]{2,}[^s]s$/.test(pU[aU]) ? pU[aU].slice(0, -1) : pU[aU], new RegExp(`(?:^|[^\\w])${pU.map(kd.j).join("[`:_\\s]*")}(?:e?s)?(?![\\w])`,"i")}const Vr=new WeakMap;function br(UU){let pU=Vr.get(UU);return void 0===pU&&(pU=UU.map((UU=>[UU,Kr(UU)])),V … [truncated]
+               (0, kd.j)(pU)
+             }( ? ![\\w$])`).test(UU)))}function fr(UU,pU){const aU=Cr(UU).replace(/` [ ^ `\n]+` / g, " ");
+             return KC(aU, pU).some((UU => {
+               if (!UU.isChecked) return !1;
+               const pU = aU.slice(UU.index + UU.raw.length, UU.index + UU.raw.length + 30);
+               return UU.raw.endsWith("%") || UU.raw.includes(".") || /^\s*(?:\w+\s+){0,2}(?:players?|sessions?|plays|people|visits|deaths|kills)\b/i.test(pU)
+             }))
+           }
+           const Wr = [/\bthumbnails?\b/i, /\b(?:share|sharing|invite|inviting)\b[^.!?]{0,40}\b(?:friends?|link|game|discord|server|socials?)\b/i, /\b(?:discord|youtube|tiktok|social media|advertis\w*|promot\w*)\b/i],
+             qr = [/\b(?:update|change|rewrite|edit|improve|write|make|use|add)\b[^.!?]{0,40}\b(?:description|title|game(?:'s)? name)\b/i, /\bspeed\s+(?:effect|boost|potion|buff)s?\b/i, /\b(?:give|add|apply|giving|adding|applying)\b[^.!?]{0,30}\bspeed\b/i, /\badd(?:ing)?\s+(?:more … [truncated]
+             lr = "doors?|exits?|gates?|portals?|islands?|towers?|rooms?|hallways?|corridors?|bridges?|caves?|tunnels?|castles?|lobby|lobbies|arenas?|stairs|staircases?|dungeons?|vaults?|temples?|villages?|basements?|shops?",
+             Rr = new RegExp(`\\b(?:at|near|by|to|towards?|from|in|inside|outside|behind|beside|next to|on|above|below|past|through|around|into|reach(?:es|ed|ing)?|find(?:s|ing)?|open(?:s|ing)?)\\s+(?:(?:the|your|each|every|its|their|this|that|first|second|last|next|main|hidden|se … [truncated]
+             Fr = /^to\s+(?!(?:the|your|each|every|its|their|this|that|first|second|last|next|main|hidden|secret)\s)/i,
+             Pr = /\b(north|south|east|west)(?:ern|wards?)?\b/gi,
+             Ir = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)/gi,
+ ... (12 more added lines; see GitHub link above)
```

#### 1005. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13570-L13577` → after: `L14115-L14124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14115-L14124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14115-L14124) · [Before (L13570-L13577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13570-L13577)

```diff
-         function fj(DD, ED, aD) {
-           let cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           const mD = DD.split("\n"),
-             kD = [];
-           for (let nD = 0; nD < mD.length;) {
-             if (!mj.test(mD[nD])) {
-               nD++;
-               continue
+           function ur(UU, pU, aU) {
+             return aU.some((aU => UU >= aU.xMin - dr && UU <= aU.xMax + dr && pU >= aU.zMin - dr && pU <= aU.zMax + dr))
+           }
+ 
+           function Yr(UU) {
+             const pU = [];
+             for (const EU of UU.matchAll(Ir)) pU.push([Number(EU[1]), Number(EU[2])]);
+             for (const EU of UU.matchAll(xr)) {
+               var aU;
+               "" === EU[2] && /^\d{3}$/.test(EU[3]) && (void 0 === EU[4] || /\d,\d{3},\d{3}(?![\d.%])/.test(EU[0])) || pU.push([Number(EU[1]), Number(null !== (aU = EU[4]) && void 0 !== aU ? aU : EU[3])])
```

#### 1006. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13579-L13615` → after: `L14126-L14168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14126-L14168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14126-L14168) · [Before (L13579-L13615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13579-L13615)

```diff
-             const DD = Sj(mD, nD).textEnd,
-               cD = mD.slice(nD, DD).join("\n").replace(mj, "");
-             kD.push({
-               start: nD,
-               end: DD,
-               verdict: zj(cD, ED, aD)
-             }), nD = DD
-           }
-           const TD = kD.filter((DD => null !== DD.verdict.reason));
-           if (cD && TD.length > 0 && TD.length === kD.length) {
-             const DD = TD.reduce(((DD, ED) => ED.verdict.names > DD.verdict.names ? ED : DD));
-             TD.splice(TD.indexOf(DD), 1)
-           }
-           const vD = TD.map((DD => ({
-             markdown: mD.slice(DD.start, DD.end).join("\n"),
-             reason: DD.verdict.reason
- ... (21 more removed lines; see GitHub link above)
+             return pU
+           }
+ 
+           function Nr(UU, pU) {
+             const aU = Cr(UU).replace(/`[^`\n]+`/g, " "),
+               EU = [];
+             for (const [HU, sU] of Yr(aU)) ur(HU, sU, pU.places) || Br(HU, sU, pU.codeLines) || EU.push(`${HU}, ${sU}`);
+             for (const HU of aU.matchAll(zr)) Number(HU[1]) > pU.places.length && EU.push(HU[0]);
+             const cU = [...pU.codeLines, ...pU.names].join("\n").replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase(),
+               XU = UU => {
+                 const aU = new RegExp(`(?:^|[^a-z\\d])${(0,kd.j)(UU.toLowerCase().replace(/(?:ies|es|s)$/,""))}`);
+                 return aU.test(pU.gameText) || aU.test(cU)
+               },
+               dU = new RegExp(`^(?:${lr})$`, "i");
+             for (const HU of aU.matchAll(Rr)) {
+               if (Fr.test(HU[0])) continue;
+ ... (27 more added lines; see GitHub link above)
```

#### 1007. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13624-L13626` → after: `L14171-L14201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14171-L14201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14171-L14201) · [Before (L13624-L13626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13624-L13626)

```diff
-           return {
-             markdown: nD.join("\n"),
-             hidden: vD
+ 
+           function Gr(UU, pU, aU) {
+             let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+             const cU = UU.split("\n"),
+               XU = [];
+             for (let sU = 0; sU < cU.length;) {
+               if (!kC.test(cU[sU])) {
+                 sU++;
+                 continue
+               }
+               const UU = Er(cU, sU).textEnd,
+                 EU = cU.slice(sU, UU).join("\n").replace(kC, "");
+               XU.push({
+                 start: sU,
+                 end: UU,
+                 verdict: Lr(EU, pU, aU)
+ ... (15 more added lines; see GitHub link above)
```

#### 1008. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13630-L13635` → after: `L14204-L14230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14204-L14230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14204-L14230) · [Before (L13630-L13635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13630-L13635)

```diff
-         function hj(DD, ED, aD) {
-           return xj(DD, ED, aD.places) || Lj(DD, ED, aD.codeLines)
-         }
-         const Yj = .02,
-           Uj = 5,
-           pj = 20;
+           function Sr(UU, pU, aU) {
+             const EU = eC(UU);
+             if (null === EU.nextChange) return Gr(UU, pU, aU);
+             const cU = UU => UU.replace(/\s+/g, " ").trim(),
+               XU = new Set(EU.rest.flatMap((UU => "list" !== UU.kind || UU.ordered ? [] : UU.items.map((UU => cU(UU.text)))))),
+               dU = UU.split("\n"),
+               HU = [],
+               sU = [];
+             for (let hU = 0; hU < dU.length;) {
+               const UU = /^[-*+]\s+(.*)$/.exec(dU[hU]),
+                 EU = null === UU ? hU + 1 : Er(dU, hU).textEnd;
+               if (!(null !== UU && (XU.has(cU(UU[1])) || XU.has(cU(dU.slice(hU, EU).join(" ").replace(kC, "")))))) {
+                 sU.push(dU[hU]), hU++;
+                 continue
+               }
+               const DU = dU.slice(hU, EU).join("\n"),
+ ... (11 more added lines; see GitHub link above)
```

#### 1009. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13637-L13653` → after: `L14232-L14287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14232-L14287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14232-L14287) · [Before (L13637-L13653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13637-L13653)

```diff
-         function gj(DD) {
-           const ED = [],
-             aD = DD => {
-               const {
-                 areas: ED,
-                 total: aD
-               } = LS(DD);
-               return {
-                 spots: aD <= 0 ? [] : ED.filter((DD => DD.count / aD >= Yj)).slice(0, Uj).map((DD => ({
-                   x: DD.x,
-                   z: DD.z,
-                   share: Math.round(DD.count / aD * 1e3) / 10,
-                   centreX: DD.centreX,
-                   centreZ: DD.centreZ,
-                   y: DD.busiestY
-                 }))),
- ... (1 more removed lines; see GitHub link above)
+           function ir(UU, pU, aU) {
+             return ur(UU, pU, aU.places) || Br(UU, pU, aU.codeLines)
+           }
+           const jr = .02,
+             er = 5,
+             Qr = 20;
+ 
+           function tr(UU) {
+             const pU = [],
+               aU = UU => {
+                 const {
+                   areas: pU,
+                   total: aU
+                 } = aV(UU);
+                 return {
+                   spots: aU <= 0 ? [] : pU.filter((UU => UU.count / aU >= jr)).slice(0, er).map((UU => ({
+ ... (40 more added lines; see GitHub link above)
```

#### 1010. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13655-L13664` → after: `L14289-L14313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14289-L14313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14289-L14313) · [Before (L13655-L13664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13655-L13664)

```diff
-             };
-           for (const mD of DD.heatmaps) {
-             const kD = aD(mD.players);
-             kD.spots.length > 0 && ED.push({
-               category: mD.gameCategoryId,
-               event: null,
-               words: [],
-               isDeath: !1,
-               isLoggingOnly: !1,
-               ...kD
+             }
+             return pU
+           }
+ 
+           function Jr(UU) {
+             const pU = UU.toLowerCase();
+             return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(pU) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(pU) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(pU) ? "explosion" : pU.length > 3 && pU.endsWith("s") && !pU.e … [truncated]
+           }
+           const yr = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
+             kr = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
+             or = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
+             gr = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
+             mr = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
+             wr = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${Zr}`, "gi"),
+             Or = /^\s*\((?:Place\s+)?P\d+\)/,
+             UT = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|p … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 1011. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13666-L13684` → after: `L14315-L14325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14315-L14325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14315-L14325) · [Before (L13666-L13684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13666-L13684)

```diff
-             for (const {
-                 eventType: TD,
-                 eventValue: vD,
-                 heatmap: nD
-               }
-               of mD.events) {
-               var cD;
-               const {
-                 spots: kD,
-                 total: sD
-               } = aD(nD);
-               0 === kD.length || sD < pj || ED.push({
-                 category: mD.gameCategoryId,
-                 event: "" === vD ? TD : `${TD}: ${vD}`,
-                 words: [...(0, fk.y)(TD), ...(0, fk.y)(vD)].map(Zj),
-                 isDeath: (0, LI.m)(TD),
- ... (3 more removed lines; see GitHub link above)
+             for (const cU of UU.matchAll(wr)) {
+               var aU, EU;
+               const UU = null !== (aU = cU[1]) && void 0 !== aU ? aU : cU[3],
+                 XU = null !== (EU = cU[2]) && void 0 !== EU ? EU : cU[4],
+                 dU = cU.index + cU[0].search(/[(\-\d]/);
+               pU.some((UU => dU < UU.end && cU.index + cU[0].length > UU.start)) || pU.push({
+                 x: Number(UU),
+                 z: Number(XU),
+                 start: dU,
+                 end: cU.index + cU[0].length,
+                 isRange: !1
```

#### 1012. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13691-L13724` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14331-L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14331-L14332) · [Before (L13691-L13724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13691-L13724)

```diff
-         function Zj(DD) {
-           const ED = DD.toLowerCase();
-           return /^(?:die|dies|died|dying|dead|death|deaths|killed)$/.test(ED) ? "death" : /^(?:fall|falls|fell|falling|fallen)$/.test(ED) ? "fall" : /^(?:explosions?|explodes?|exploded|exploding|explosives?)$/.test(ED) ? "explosion" : ED.length > 3 && ED.endsWith("s") && !ED.end … [truncated]
-         }
-         const Oj = /\b(?:die|dies|died|dying|death|deaths|dead|killed|zombies?|falls?|fell|falling|void|lava|danger(?:ous)?|explosions?|traps?|hazards?|respawn(?:s|ing)?)\b/i,
-           dj = /\b(?:checkpoints?|(?:re)?spawns?(?:\s+(?:points?|pads?|areas?|locations?|positions?))?|safe\s+(?:zones?|areas?|spots?|rooms?)|signs?|warnings?|beds?)\s+(?:[a-z]+\s+){0,3}$/i,
-           DV = new Set(["death", "player", "event", "the", "type", "cause", "reason", "none", "other", "unknown", "value", "snapshot"]),
-           EV = /\b(?:play ?time|time (?:is )?spent|spend(?:s|ing)? (?:their |the most |most )?time|busiest|crowded|hang(?:s|ing)? out)\b/i,
-           aV = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*-?\d+)?(?:\s*\(height y -?\d+\))?/gi,
-           cV = new RegExp(`\\b(?:at|near|around)\\s+\\(\\s*(-?\\d+)\\s*,\\s*(-?\\d+)\\s*\\)|\\b(?:at|near|around)\\s+(-?\\d+)\\s*,\\s+(-?\\d+)(?![\\d.%,])(?!\\s*(?:players?|sessions?|plays?|times?)\\b)${Rj}`, "gi"),
-           mV = /^\s*\((?:Place\s+)?P\d+\)/,
-           kV = /^(\)?)(\s*,?\s*(\()?\s*)(?:where|with|as|since)\s+(?:about\s+|nearly\s+|over\s+|almost\s+|around\s+)?(?:\d+(?:\.\d+)?%\s+of\s+(?:all\s+|the\s+|their\s+|players'\s+)?|many\s+|most\s+)[^.,;!?()[\]\n]{0,60}?\b(?:play ?time|time|events?|deaths?|kills?|collections?|pla … [truncated]
- 
-         function TV(DD) {
-           const ED = [];
-           for (const mD of DD.matchAll(aV)) ED.push({
- ... (18 more removed lines; see GitHub link above)
+           function aT(UU, pU, aU) {
+             return UU >= aU.x && UU < aU.x + wK && pU >= aU.z && pU < aU.z + wK
```

#### 1013. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13729-L13731` → after: `L14335-L14343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14335-L14343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14335-L14343) · [Before (L13729-L13731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13729-L13731)

```diff
-         function vV(DD, ED, aD) {
-           return DD >= aD.x && DD < aD.x + JS && ED >= aD.z && ED < aD.z + JS
-         }
+           function ET(UU, pU, aU) {
+             return aU.flatMap((aU => {
+               const EU = aU.spots.find((aU => aT(UU, pU, aU)));
+               return void 0 === EU ? [] : [{
+                 layer: aU,
+                 share: EU.share
+               }]
+             })).sort(((UU, pU) => pU.share - UU.share))
+           }
```

#### 1014. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13733-L13735` → after: `L14345-L14347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14345-L14347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14345-L14347) · [Before (L13733-L13735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13733-L13735)

```diff
-         function nV(DD) {
-           return new Set(DD.toLowerCase().split(/[^a-z\d]+/).filter((DD => "" !== DD)).map(Zj))
-         }
+           function cT(UU) {
+             return new Set(UU.toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU)).map(Jr))
+           }
```

#### 1015. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13737-L13739` → after: `L14349-L14351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14349-L14351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14349-L14351) · [Before (L13737-L13739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13737-L13739)

```diff
-         function sV(DD, ED) {
-           return ED.words.some((ED => ED.length >= 3 && !DV.has(ED) && DD.has(ED)))
-         }
+           function XT(UU, pU) {
+             return pU.words.some((pU => pU.length >= 3 && !or.has(pU) && UU.has(pU)))
+           }
```

#### 1016. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13741-L13744` → after: `L14353-L14356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14353-L14356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14353-L14356) · [Before (L13741-L13744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13741-L13744)

```diff
-         function IV(DD, ED) {
-           const aD = new Set(ED.flatMap((ED => "" !== ED.category && DD.has(Zj(ED.category)) ? [ED.category] : [])));
-           return 1 === aD.size ? [...aD][0] : null
-         }
+           function dT(UU, pU) {
+             const aU = new Set(pU.flatMap((pU => "" !== pU.category && UU.has(Jr(pU.category)) ? [pU.category] : [])));
+             return 1 === aU.size ? [...aU][0] : null
+           }
```

#### 1017. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13746-L13749` → after: `L14358-L14361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14358-L14361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14358-L14361) · [Before (L13746-L13749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13746-L13749)

```diff
-         function uV(DD) {
-           const ED = "" === DD.category ? "" : ` in ${DD.category}`;
-           return null === DD.event ? `players spend time${ED}` : `\`${DD.event}\` events${ED} happen`
-         }
+           function HT(UU) {
+             const pU = "" === UU.category ? "" : ` in ${UU.category}`;
+             return null === UU.event ? `players spend time${pU}` : `\`${UU.event}\` events${pU} happen`
+           }
```

#### 1018. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13751-L13754` → after: `L14363-L14366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14363-L14366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14363-L14366) · [Before (L13751-L13754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13751-L13754)

```diff
-         function yV(DD) {
-           return `x ${DD.x} to ${DD.x+JS-1}, z ${DD.z} to ${DD.z+JS-1}`
-         }
-         const SV = 4e3;
+           function sT(UU) {
+             return `x ${UU.x} to ${UU.x+wK-1}, z ${UU.z} to ${UU.z+wK-1}`
+           }
+           const hT = 4e3;
```

#### 1019. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13756-L13764` → after: `L14368-L14381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14368-L14381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14368-L14381) · [Before (L13756-L13764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13756-L13764)

```diff
-         function CV(DD) {
-           const ED = [];
-           let aD = 0;
-           for (const cD of DD.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
-             const mD = cD.index + 1;
-             ED.push({
-               sentence: DD.slice(aD, mD),
-               start: aD
-             }), aD = mD
+           function DT(UU) {
+             const pU = [];
+             let aU = 0;
+             for (const EU of UU.matchAll(/[.!?](?=\s+[A-Z*_`[]|\s*$)/g)) {
+               const cU = EU.index + 1;
+               pU.push({
+                 sentence: UU.slice(aU, cU),
+                 start: aU
+               }), aU = cU
+             }
+             return aU < UU.length && pU.push({
+               sentence: UU.slice(aU),
+               start: aU
+             }), pU
```

#### 1020. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13772-L13799` → after: `L14384-L14412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14384-L14412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14384-L14412) · [Before (L13772-L13799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13772-L13799)

```diff
-         function FV(DD, ED, aD) {
-           if (DD.length > SV || 0 === ED.length) return [];
-           const cD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => [DD.index, DD.index + DD[0].length])),
-             mD = [];
-           for (const {
-               sentence: kD,
-               start: TD
-             }
-             of CV(DD)) {
-             const DD = TV(kD);
-             if (0 === DD.length) continue;
-             const vD = nV(kD.replace(/\[\[[^\]\n]*\]\]/g, " ")),
-               nD = Oj.test(kD),
-               sD = IV(vD, ED),
-               ID = TD + kD.replace(/[\s*_]+$/, "").length;
-             for (const uD of DD) {
- ... (12 more removed lines; see GitHub link above)
+           function vT(UU, pU, aU) {
+             if (UU.length > hT || 0 === pU.length) return [];
+             const EU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+               cU = [];
+             for (const {
+                 sentence: XU,
+                 start: dU
+               }
+               of DT(UU)) {
+               const UU = pT(XU);
+               if (0 === UU.length) continue;
+               const HU = cT(XU.replace(/\[\[[^\]\n]*\]\]/g, " ")),
+                 sU = yr.test(XU),
+                 hU = dT(HU, pU),
+                 DU = dU + XU.replace(/[\s*_]+$/, "").length;
+               for (const vU of UU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 1021. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13805-L13808` → after: `L14417-L14420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14417-L14420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14417-L14420) · [Before (L13805-L13808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13805-L13808)

```diff
-         function jV(DD) {
-           const ED = dj.exec(DD);
-           return null !== ED && !Oj.test(ED[0].replace(/^\S+/, ""))
-         }
+           function AT(UU) {
+             const pU = kr.exec(UU);
+             return null !== pU && !yr.test(pU[0].replace(/^\S+/, ""))
+           }
```

#### 1022. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13810-L13846` → after: `L14422-L14430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14422-L14430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14422-L14430) · [Before (L13810-L13846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13810-L13846)

```diff
-         function VV(DD, ED, aD, cD, mD, kD) {
-           const {
-             x: TD,
-             z: vD
-           } = DD, nD = function(DD, ED, aD) {
-             return aD.flatMap((aD => {
-               const cD = aD.spots.find((aD => vV(DD, ED, aD)));
-               return void 0 === cD ? [] : [{
-                 layer: aD,
-                 share: cD.share
-               }]
-             })).sort(((DD, ED) => ED.share - DD.share))
-           }(TD, vD, mD);
-           if (0 === nD.length) return null === kD || hj(TD, vD, kD) ? null : {
-             kind: "noData"
-           };
- ... (21 more removed lines; see GitHub link above)
+           function nT(UU, pU, aU, EU, cU, XU) {
+             const {
+               x: dU,
+               z: HU
+             } = UU, sU = ET(dU, HU, cU);
+             if (0 === sU.length) return null === XU || ir(dU, HU, XU) ? null : {
+               kind: "noData"
+             };
+             const hU = sU.filter((UU => {
```

#### 1023. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13848-L13865` → after: `L14432-L14470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14432-L14470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14432-L14470) · [Before (L13848-L13865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13848-L13865)

```diff
-                 layer: ED
-               } = DD;
-               return yD.includes(ED)
-             }))) return null;
-           const SD = sD[0].layer,
-             CD = (DD, ED) => null === ED ? [] : DD.filter((DD => DD.category === ED)),
-             FD = [CD(yD, cD), CD(yD, SD.category), yD].find((DD => DD.length > 0)),
-             jD = void 0 === FD ? null : FD.reduce(((DD, ED) => ED.total > DD.total ? ED : DD));
-           return {
-             kind: "otherLayer",
-             other: uV(SD),
-             subject: null === jD ? null : {
-               event: jD.event,
-               category: jD.category,
-               text: (VD = jD.spots[0], eD = DD.isRange, eD ? yV(VD) : `x ${VD.x}, z ${VD.z}`),
-               spot: {
- ... (2 more removed lines; see GitHub link above)
+                 layer: pU
+               } = UU;
+               return !pU.isLoggingOnly
+             }));
+             if (0 === hU.length) return {
+               kind: "loggingOnly",
+               event: sU[0].layer.event
+             };
+             if (!aU) return null;
+             if (hU.some((UU => {
+                 let {
+                   layer: aU
+                 } = UU;
+                 return null !== aU.event && XT(pU, aU)
+               }))) return null;
+             const DU = cU.filter((UU => UU.isDeath && !UU.isLoggingOnly)),
+ ... (23 more added lines; see GitHub link above)
```

#### 1024. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13867-L13870` → after: `L14472-L14474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14472-L14474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14472-L14474) · [Before (L13867-L13870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13867-L13870)

```diff
-             }
-           };
-           var VD, eD
-         }
+             };
+             var bU, CU
+           }
```

#### 1025. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13872-L13876` → after: `L14476-L14480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14476-L14480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14476-L14480) · [Before (L13872-L13876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13872-L13876)

```diff
-         function eV(DD) {
-           var ED, aD, cD;
-           const mD = null === (ED = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(DD)) || void 0 === ED ? void 0 : ED[1];
-           return null !== (aD = null !== mD && void 0 !== mD ? mD : null === (cD = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(DD)) || void 0 === cD ? void 0 : cD[0]) && void 0 !== aD ? aD : nul … [truncated]
-         }
+           function MT(UU) {
+             var pU, aU, EU;
+             const cU = null === (pU = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(UU)) || void 0 === pU ? void 0 : pU[1];
+             return null !== (aU = null !== cU && void 0 !== cU ? cU : null === (EU = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(UU)) || void 0 === EU ? void 0 : EU[0]) && void 0 !== aU ? aU : n … [truncated]
+           }
```

#### 1026. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13878-L13933` → after: `L14482-L14543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14482-L14543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14482-L14543) · [Before (L13878-L13933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13878-L13933)

```diff
-         function bV(DD, ED, aD, cD) {
-           if (0 === ED.length) return {
-             markdown: DD,
-             repairs: []
-           };
-           const mD = [],
-             kD = yj(DD, (DD => function(DD, ED, aD, cD, mD) {
-               const kD = FV(DD, ED, aD);
-               if (0 === kD.length) return DD;
-               let TD = DD;
-               const vD = [],
-                 nD = (DD, ED, aD) => {
-                   vD.push({
-                     start: DD,
-                     shift: aD.length - (ED - DD)
-                   }), TD = TD.slice(0, DD) + aD + TD.slice(ED)
- ... (40 more removed lines; see GitHub link above)
+           function KT(UU, pU, aU, EU) {
+             if (0 === pU.length) return {
+               markdown: UU,
+               repairs: []
+             };
+             const cU = [],
+               XU = ar(UU, (UU => VT(UU, pU, aU, EU, cU)));
+             return {
+               markdown: 0 === cU.length ? UU : XU,
+               repairs: cU
+             }
+           }
+ 
+           function VT(UU, pU, aU, EU, cU) {
+             const XU = vT(UU, pU, aU);
+             if (0 === XU.length) return UU;
+ ... (46 more added lines; see GitHub link above)
```

#### 1027. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13935-L13939` → after: `L14545-L14546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14545-L14546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14545-L14546) · [Before (L13935-L13939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13935-L13939)

```diff
-               return TD
-             }(DD, ED, aD, cD, mD)));
-           return {
-             markdown: 0 === mD.length ? DD : kD,
-             repairs: mD
+             }
+             return dU
```

#### 1028. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13949-L13951` → after: `L14549-L14571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14549-L14571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14549-L14571) · [Before (L13949-L13951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13949-L13951)

```diff
-         function GV(DD) {
-           return Number(DD.replace(/,/g, ""))
-         }
+           function bT(UU, pU) {
+             const aU = pU.flatMap((UU => {
+               const {
+                 spot: pU
+               } = UU;
+               return null === pU ? [] : [{
+                 xMin: pU.x,
+                 xMax: pU.x + wK - 1,
+                 zMin: pU.z,
+                 zMax: pU.z + wK - 1
+               }]
+             }));
+             return null === UU || 0 === aU.length ? UU : {
+               ...UU,
+               places: [...UU.places, ...aU]
+             }
+ ... (7 more added lines; see GitHub link above)
```

#### 1029. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13953-L13955` → after: `L14573-L14575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14573-L14575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14573-L14575) · [Before (L13953-L13955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13953-L13955)

```diff
-         function tV(DD) {
-           return (0, Wn.i)(DD).trim().toLowerCase()
-         }
+           function lT(UU) {
+             return Number(UU.replace(/,/g, ""))
+           }
```

#### 1030. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13957-L13963` → after: `L14577-L14579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14577-L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14577-L14579) · [Before (L13957-L13963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13957-L13963)

```diff
-         function KV(DD, ED) {
-           var aD, cD, mD, kD, TD;
-           const vD = null === (aD = DD[ED.event]) || void 0 === aD ? void 0 : aD.trim(),
-             nD = -1 === ED.value ? "" : null !== (cD = null === (mD = DD[ED.value]) || void 0 === mD ? void 0 : mD.trim()) && void 0 !== cD ? cD : "",
-             sD = new RegExp(`^(${WV})\\b`).exec(null !== (kD = null === (TD = DD[ED.players]) || void 0 === TD ? void 0 : TD.trim()) && void 0 !== kD ? kD : "");
-           return void 0 === vD || "" === vD || null === sD ? null : [GV(sD[1]), "" === nD ? vD : `${vD}: ${nD}`]
-         }
+           function RT(UU) {
+             return (0, nD.p)(UU).trim().toLowerCase()
+           }
```

#### 1031. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13965-L13989` → after: `L14581-L14617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14581-L14617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14581-L14617) · [Before (L13965-L13989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13965-L13989)

```diff
-         function HV(DD) {
-           const ED = new Map,
-             aD = new Map,
-             cD = new Set,
-             mD = (DD, ED) => {
-               var cD;
-               const mD = null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : [];
-               mD.includes(ED) || aD.set(DD, [...mD, ED])
-             },
-             kD = DD => {
-               ED.set(`${tV(DD.from)} > ${tV(DD.to)}`, DD)
-             };
-           let TD = null;
-           for (const vD of DD.split(/\r?\n/)) {
-             for (const ED of (0, lk.g)(vD, NV, lk.p)) cD.add(Number(ED[1]));
-             if (vD.startsWith("|")) {
- ... (9 more removed lines; see GitHub link above)
+           function FT(UU, pU) {
+             var aU, EU, cU, XU, dU;
+             const HU = null === (aU = UU[pU.event]) || void 0 === aU ? void 0 : aU.trim(),
+               sU = -1 === pU.value ? "" : null !== (EU = null === (cU = UU[pU.value]) || void 0 === cU ? void 0 : cU.trim()) && void 0 !== EU ? EU : "",
+               hU = new RegExp(`^(${CT})\\b`).exec(null !== (XU = null === (dU = UU[pU.players]) || void 0 === dU ? void 0 : dU.trim()) && void 0 !== XU ? XU : "");
+             return void 0 === HU || "" === HU || null === hU ? null : [lT(hU[1]), "" === sU ? HU : `${HU}: ${sU}`]
+           }
+ 
+           function PT(UU) {
+             const pU = new Map,
+               aU = new Map,
+               EU = new Set,
+               cU = (UU, pU) => {
+                 var EU;
+                 const cU = null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [];
+                 cU.includes(pU) || aU.set(UU, [...cU, pU])
+ ... (21 more added lines; see GitHub link above)
```

#### 1032. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L13992-L13994` → after: `L14620-L14641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14620-L14641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14620-L14641) · [Before (L13992-L13994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L13992-L13994)

```diff
-               const cD = null === TD ? null : KV(DD, TD);
-               null !== cD && mD(...cD);
-               continue
+               dU = null;
+               const UU = TT.exec(HU);
+               null !== UU && XU({
+                 from: UU[1],
+                 to: UU[2],
+                 fromPlayers: lT(UU[4]),
+                 toPlayers: lT(UU[3])
+               });
+               for (const pU of HU.matchAll(rT)) XU({
+                 from: pU[2],
+                 to: pU[4],
+                 fromPlayers: lT(pU[1]),
+                 toPlayers: lT(pU[3])
+               });
+               for (const pU of (0, od.z)(HU, /\s+(?=[A-Z])/g, (0, od.v)(".;")))
+                 if (fT.test(pU))
+ ... (6 more added lines; see GitHub link above)
```

#### 1033. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14014-L14232` → after: `L14644-L14651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14644-L14651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14644-L14651) · [Before (L14014-L14232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14014-L14232)

```diff
-           return {
-             steps: [...ED.values()],
-             allTimeEvents: aD,
-             ratios: cD
-           }
-         }
- 
-         function QV(DD) {
-           const ED = (0, Wn.i)(DD).trim(),
-             aD = ED.lastIndexOf(": ");
-           if (aD <= 0) return [ED];
-           const cD = ED.slice(0, aD),
-             mD = ED.slice(aD + 2);
-           return /^-?\d+$/.test(mD) ? [ED, ...(0, fk.G)(cD, mD)] : /[a-z]{3}/i.test(mD) ? [ED, mD] : [ED]
-         }
- 
- ... (203 more removed lines; see GitHub link above)
+ 
+           function IT(UU) {
+             const pU = (0, nD.p)(UU).trim(),
+               aU = pU.lastIndexOf(": ");
+             if (aU <= 0) return [pU];
+             const EU = pU.slice(0, aU),
+               cU = pU.slice(aU + 2);
+             return /^-?\d+$/.test(cU) ? [pU, ...(0, kd.J)(EU, cU)] : /[a-z]{3}/i.test(cU) ? [pU, cU] : [pU]
```

#### 1034. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14236-L14241` → after: `L14654-L14656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14654-L14656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14654-L14656) · [Before (L14236-L14241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14236-L14241)

```diff
-         function Ee(DD) {
-           return [...DD.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((DD => {
-             const ED = Ka(DD[1]);
-             return null === ED ? [] : [ED.key]
-           }))
-         }
+           function ZT(UU, pU) {
+             return IT(pU).some((pU => (0, od.e)(UU, new RegExp(`\`?${(0,kd.E)(pU)}(?![\\w]|\\.\\d)`, "i"), (0, od.l)("\\w")).length > 0))
+           }
```

#### 1035. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14243-L14246` → after: `L14658-L14665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14658-L14665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14658-L14665) · [Before (L14243-L14246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14243-L14246)

```diff
-         function ae(DD) {
-           const ED = DD => DD.flatMap((DD => [DD.text, ...ED(DD.children)]));
-           return DD.blocks.flatMap((DD => "paragraph" === DD.kind ? [DD.text] : "list" === DD.kind ? ED(DD.items) : []))
-         }
+           function xT(UU, pU) {
+             return IT(pU).some((pU => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,kd.E)(pU)}(?![\\w]|\\.\\d)`, "i").test(UU)))
+           }
+           const zT = new RegExp(`(${CT})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"),
+             BT = (0, od.l)("\\w.,:%$#-"),
+             uT = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${CT})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"),
+             YT = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|people|kids|deaths?|kills?|events?)\b/i,
+             NT = /\b(?:only|just|about|around|over|nearly|almost|roughly|some)\s+$/i;
```

#### 1036. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14248-L14251` → after: `L14667-L14693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14667-L14693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14667-L14693) · [Before (L14248-L14251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14248-L14251)

```diff
-         function ce(DD, ED) {
-           const aD = (0, fk.g)(ED.toLowerCase());
-           return (0, lk.g)(DD.toLowerCase(), new RegExp(`${aD}(?![\\w])`), (0, lk.j)("\\w")).length > 0
-         }
+           function LT(UU, pU, aU) {
+             const EU = UU.lastIndexOf("(", pU),
+               cU = UU.indexOf(")", aU);
+             if (-1 !== EU && -1 !== cU && !UU.slice(EU, cU).includes(")")) {
+               const pU = uT.exec(UU.slice(0, cU + 1));
+               if (null !== pU && pU.index <= EU && pU.index + pU[0].length === cU + 1) return {
+                 start: pU.index,
+                 end: cU + 1,
+                 text: ""
+               }
+             }
+             if (!YT.test(UU.slice(aU))) return null;
+             const XU = NT.exec(UU.slice(0, pU)),
+               dU = null === XU ? pU : XU.index,
+               HU = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(UU.slice(0, dU)),
+               sU = UU.slice(aU).replace(/^\s+(?:of\s+)?/i, ""),
+ ... (11 more added lines; see GitHub link above)
```

#### 1037. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14253-L14258` → after: `L14695-L14749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14695-L14749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14695-L14749) · [Before (L14253-L14258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14253-L14258)

```diff
-         function me(DD, ED, aD) {
-           var cD;
-           const mD = DD.filter((DD => ce(ED, DD.from) && ce(ED, DD.to))).sort(((DD, ED) => ED.fromPlayers - DD.fromPlayers)),
-             kD = null === aD || "flowStep" !== aD.kind && "progressStep" !== aD.kind ? void 0 : DD.find((DD => DD.from === aD.from && DD.to === aD.to));
-           return void 0 === kD || 0 !== mD.length && !mD.includes(kD) ? null !== (cD = mD[0]) && void 0 !== cD ? cD : null : kD
-         }
+           function GT(UU, pU, aU, EU) {
+             return 0 === pU.size || 0 === aU.steps.length ? [] : (0, od.e)(UU, zT, BT).flatMap((cU => {
+               const XU = cU.index,
+                 dU = XU + cU[0].length,
+                 HU = lT(cU[1]),
+                 sU = EU.every((UU => {
+                   let [pU, aU] = UU;
+                   return aU <= XU || pU >= dU
+                 })),
+                 hU = aU.allTimeEvents.get(HU);
+               if (!sU || !pU.has(HU) || void 0 === hU) return [];
+               const DU = UU.slice(...(0, kd.K)(UU, XU)),
+                 vU = new Set((0, od.e)(DU, zT, BT).flatMap((UU => {
+                   var EU;
+                   const cU = lT(UU[1]);
+                   return pU.has(cU) ? (null !== (EU = aU.allTimeEvents.get(cU)) && void 0 !== EU ? EU : []).map(RT) : []
+ ... (39 more added lines; see GitHub link above)
```

#### 1038. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14260-L14262` → after: `L14751-L14880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14751-L14880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14751-L14880) · [Before (L14260-L14262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14260-L14262)

```diff
-         function ke(DD) {
-           return DD < 100 ? Math.max(10, 10 * Math.round(DD / 10)) : Number(DD.toPrecision(2))
-         }
+           function eT(UU, pU, aU) {
+             const EU = Math.max(pU.fromPlayers, ...UU.filter((UU => UU.group === pU.group)).map((UU => UU.fromPlayers)));
+             return null === aU || aU <= 0 || EU <= aU ? {
+               players: pU.fromPlayers,
+               isScaled: !1
+             } : {
+               players: pU.fromPlayers * aU / EU,
+               isScaled: !0
+             }
+           }
+           const QT = 50,
+             tT = MD,
+             JT = 3,
+             yT = .1,
+             kT = .05,
+             oT = 2,
+ ... (114 more added lines; see GitHub link above)
```

#### 1039. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14264-L14266` → after: `L14882-L14887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14882-L14887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14882-L14887) · [Before (L14264-L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14264-L14266)

```diff
-         function Te(DD) {
-           return DD < 1e3 ? Math.round(DD) : Number(DD.toPrecision(2))
-         }
+           function Ef(UU) {
+             return [...UU.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((UU => {
+               const pU = ka(UU[1]);
+               return null === pU ? [] : [pU.key]
+             }))
+           }
```

#### 1040. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14268-L14271` → after: `L14889-L14892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14889-L14892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14889-L14892) · [Before (L14268-L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14268-L14271)

```diff
-         function ve(DD, ED) {
-           const aD = Math.max(lV, null === ED ? 0 : (ED - DD) * hV);
-           return Math.min(99, Math.round(DD + aD))
-         }
+           function Xf(UU) {
+             const pU = UU => UU.flatMap((UU => [UU.text, ...pU(UU.children)]));
+             return UU.blocks.flatMap((UU => "paragraph" === UU.kind ? [UU.text] : "list" === UU.kind ? pU(UU.items) : []))
+           }
```

#### 1041. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14273-L14291` → after: `L14894-L14900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14894-L14900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14894-L14900) · [Before (L14273-L14291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14273-L14291)

```diff
-         function ne(DD, ED, aD) {
-           return DD + Math.max(DD * YV, null === ED ? 0 : (ED - DD) * hV, aD)
-         }
-         const se = {
-             one: 1,
-             two: 2,
-             three: 3,
-             four: 4,
-             five: 5,
-             ten: 10,
-             fifteen: 15,
-             twenty: 20,
-             thirty: 30
-           },
-           Ie = `(\\d{1,2}|${Object.keys(se).join("|")})`,
-           ue = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Ie}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Ie}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
- ... (3 more removed lines; see GitHub link above)
+           function df(UU, pU) {
+             const aU = null === UU.target ? void 0 : Ef(UU.target)[0];
+             if (void 0 !== aU) return aU;
+             if (null !== pU) return pU.statKey;
+             const EU = Xf(UU).find((UU => /\b(check|target|aim)\b/i.test(UU) && Ef(UU).length > 0));
+             return void 0 === EU ? null : Ef(EU)[0]
+           }
```

#### 1042. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14293-L14296` → after: `L14902-L14905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14902-L14905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14902-L14905) · [Before (L14293-L14296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14293-L14296)

```diff
-         function Fe(DD) {
-           var ED;
-           return null !== (ED = se[DD.toLowerCase()]) && void 0 !== ED ? ED : Number(DD)
-         }
+           function Hf(UU, pU) {
+             const aU = (0, kd.j)(pU.toLowerCase());
+             return (0, od.e)(UU.toLowerCase(), new RegExp(`${aU}(?![\\w])`), (0, od.l)("\\w")).length > 0
+           }
```

#### 1043. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14298-L14303` → after: `L14907-L14911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14907-L14911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14907-L14911) · [Before (L14298-L14303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14298-L14303)

```diff
-         function je(DD, ED) {
-           return null === ED || ED * DD < zV ? null : {
-             kind: "window",
-             days: DD,
-             count: ke(ED * DD),
-             counts: "plays"
+           function sf(UU, pU, aU) {
+             var EU;
+             const cU = UU.filter((UU => Hf(pU, UU.from) && Hf(pU, UU.to))).sort(((UU, pU) => pU.fromPlayers - UU.fromPlayers)),
+               XU = null === aU || "flowStep" !== aU.kind && "progressStep" !== aU.kind ? void 0 : UU.find((UU => UU.from === aU.from && UU.to === aU.to));
+             return void 0 === XU || 0 !== cU.length && !cU.includes(XU) ? null !== (EU = cU[0]) && void 0 !== EU ? EU : null : XU
```

#### 1044. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14307-L14314` → after: `L14914-L14915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14914-L14915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14914-L14915) · [Before (L14307-L14314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14307-L14314)

```diff
-         function Ve(DD) {
-           if (DD.length < OV) return null;
-           const ED = DD.slice(1).reduce(((ED, aD, cD) => ED + (aD - DD[cD]) ** 2), 0) / (2 * (DD.length - 1)),
-             aD = DD.slice(-pV);
-           return {
-             low: Math.min(...aD),
-             high: Math.max(...aD),
-             averageMargin: dV * Math.sqrt(ED / pV)
+           function hf(UU) {
+             return UU < 100 ? Math.max(10, 10 * Math.round(UU / 10)) : Number(UU.toPrecision(2))
```

#### 1045. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14318-L14345` → after: `L14918-L14919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14918-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14918-L14919) · [Before (L14318-L14345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14318-L14345)

```diff
-         function ee(DD, ED) {
-           return null === DD || DD <= 0 || DD * pV < zV ? null : null !== ED ? {
-             kind: "days",
-             days: pV,
-             swing: {
-               low: ED.low,
-               high: ED.high
-             }
-           } : {
-             kind: "days",
-             days: Math.min(pV, Math.max(UV, Math.ceil(zV / DD))),
-             swing: null
-           }
-         }
- 
-         function be(DD, ED) {
- ... (12 more removed lines; see GitHub link above)
+           function Df(UU) {
+             return UU < 1e3 ? Math.round(UU) : Number(UU.toPrecision(2))
```

#### 1046. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14347-L14353` → after: `L14921-L14924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14921-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14921-L14924) · [Before (L14347-L14353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14347-L14353)

```diff
-           const nD = null === vD ? null : null === (cD = (0, ts.j)(vD)) || void 0 === cD ? void 0 : cD.value,
-             sD = DD => DD.replace(/\s+/g, "");
-           if (null === vD || void 0 === nD || null === nD || sD(nD) === sD(kD.value)) return null;
-           const ID = TD.lastIndexOf(".");
-           return {
-             line: vD,
-             inside: -1 === ID ? null : TD.slice(0, ID)
+ 
+           function vf(UU, pU) {
+             const aU = Math.max(JT, null === pU ? 0 : (pU - UU) * yT);
+             return Math.min(99, Math.round(UU + aU))
```

#### 1047. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14357-L14362` → after: `L14927-L14928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14927-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14927-L14928) · [Before (L14357-L14362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14357-L14362)

```diff
-         function We(DD) {
-           var ED, aD;
-           const cD = null === DD ? null : null !== (ED = null !== (aD = (0, lk.g)(DD, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, lk.j)("\\w.,"))[0]) && void 0 !== aD ? aD : (0, lk.g)(DD, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === cD ? null : {
-             now: Number(cD[1].replace(/,/g, "")),
-             target: Number(cD[2].replace(/,/g, ""))
+           function Af(UU, pU, aU) {
+             return UU + Math.max(UU * kT, null === pU ? 0 : (pU - UU) * yT, aU)
```

#### 1048. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14366-L14368` → after: `L14931-L14990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14931-L14990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14931-L14990) · [Before (L14366-L14368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14366-L14368)

```diff
-         function we(DD) {
-           return "playersStillPlaying" === DD ? "sessionDropoff" : DD
-         }
+           function nf(UU) {
+             var pU;
+             if (null === UU) return null;
+             if (/\bfirst minute\b/i.test(UU)) return 1;
+             const aU = UU.replace(/\[\[[^\]]*\]\]/g, ""),
+               EU = null !== (pU = (0, od.e)(aU, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, od.l)("\\w."))[0]) && void 0 !== pU ? pU : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(aU);
+             return null === EU ? null : Number(EU[1])
+           }
+           const Mf = {
+               one: 1,
+               two: 2,
+               three: 3,
+               four: 4,
+               five: 5,
+               ten: 10,
+               fifteen: 15,
+ ... (44 more added lines; see GitHub link above)
```

#### 1049. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14370-L14376` → after: `L14992-L14998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14992-L14998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L14992-L14998) · [Before (L14370-L14376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14370-L14376)

```diff
-         function Me(DD, ED, aD, cD) {
-           let mD = null;
-           if (null !== ED) mD = we(ED.statKey) === we(aD) ? We(ED.change) : null;
-           else {
-             var kD;
-             const ED = ae(DD).find((DD => /\b(check|target|aim)\b/i.test(DD) && null !== We(DD)));
-             mD = null !== (kD = We(DD.target)) && void 0 !== kD ? kD : We(null !== ED && void 0 !== ED ? ED : null)
+           function Wf(UU, pU) {
+             return null === pU || pU * UU < QT ? null : {
+               kind: "window",
+               days: UU,
+               count: hf(pU * UU),
+               counts: "plays"
+             }
```

#### 1050. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14383-L14394` → after: `L15001-L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15001-L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15001-L15106) · [Before (L14383-L14394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14383-L14394)

```diff
-         function Ae(DD, ED, aD, cD) {
-           var mD, kD, TD;
-           const vD = function(DD, ED) {
-             const aD = null === DD.target ? void 0 : Ee(DD.target)[0];
-             if (void 0 !== aD) return aD;
-             if (null !== ED) return ED.statKey;
-             const cD = ae(DD).find((DD => /\b(check|target|aim)\b/i.test(DD) && Ee(DD).length > 0));
-             return void 0 === cD ? null : Ee(cD)[0]
-           }(DD, aD);
-           if (null === vD) return null;
-           const nD = function(DD, ED, aD, cD) {
-             switch (DD) {
+           function qf(UU) {
+             if (UU.length < OT) return null;
+             const pU = UU.slice(1).reduce(((pU, aU, EU) => pU + (aU - UU[EU]) ** 2), 0) / (2 * (UU.length - 1)),
+               aU = UU.slice(-gT);
+             return {
+               low: Math.min(...aU),
+               high: Math.max(...aU),
+               averageMargin: Uf * Math.sqrt(pU / gT)
+             }
+           }
+ 
+           function lf(UU, pU) {
+             return null === UU || UU <= 0 || UU * gT < QT ? null : null !== pU ? {
+               kind: "days",
+               days: gT,
+               swing: {
+ ... (90 more added lines; see GitHub link above)
```

#### 1051. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14397-L14442` → after: `L15109-L15118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15109-L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15109-L15118) · [Before (L14397-L14442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14397-L14442)

```diff
-                 var mD, kD, TD;
-                 const DD = cD.sessions;
-                 if (null === DD) return null;
-                 const aD = function(DD) {
-                     var ED;
-                     if (null === DD) return null;
-                     if (/\bfirst minute\b/i.test(DD)) return 1;
-                     const aD = DD.replace(/\[\[[^\]]*\]\]/g, ""),
-                       cD = null !== (ED = (0, lk.g)(aD, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, lk.j)("\\w."))[0]) && void 0 !== ED ? ED : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(aD);
-                     return null === cD ? null : Number(cD[1])
-                   }(ED.target),
-                   vD = null === aD ? function(DD, ED) {
-                     var aD;
-                     if (null === DD) return null;
-                     const cD = DD => DD >= 1 && void 0 !== ED[DD],
-                       mD = Se.exec(DD);
- ... (30 more removed lines; see GitHub link above)
+                 var cU, XU, dU;
+                 const UU = EU.sessions;
+                 if (null === UU) return null;
+                 const aU = nf(pU.target),
+                   HU = null === aU ? ff(pU.title, UU.percents) : null,
+                   sU = null !== (cU = null !== aU && void 0 !== aU ? aU : null === HU || void 0 === HU ? void 0 : HU.minutes) && void 0 !== cU ? cU : "dropoff" === (null === (XU = EU.problem) || void 0 === XU ? void 0 : XU.kind) ? EU.problem.minute : dp.n,
+                   hU = UU.percents[sU],
+                   DU = Wf(UU.days, EU.dailyPlays);
+                 return void 0 === hU || sU < 1 || null === DU ? null : {
+                   measure: null === HU || null === HU.after ? {
```

#### 1052. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14444` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15120) · [Before (L14444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14444)

```diff
-                     minutes: nD
+                     minutes: sU
```

#### 1053. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14447-L14448` → after: `L15123-L15124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15123-L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15123-L15124) · [Before (L14447-L14448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14447-L14448)

```diff
-                     minutes: nD,
-                     after: vD.after
+                     minutes: sU,
+                     after: HU.after
```

#### 1054. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14450-L14452` → after: `L15126-L15128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15126-L15128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15126-L15128) · [Before (L14450-L14452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14450-L14452)

```diff
-                   now: Math.round(sD),
-                   helped: ve(sD, null !== (TD = DD.typicalPercents[nD]) && void 0 !== TD ? TD : null),
-                   wait: ID
+                   now: Math.round(hU),
+                   helped: vf(hU, null !== (dU = UU.typicalPercents[sU]) && void 0 !== dU ? dU : null),
+                   wait: DU
```

#### 1055. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14456-L14469` → after: `L15132-L15136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15132-L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15132-L15136) · [Before (L14456-L14469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14456-L14469)

```diff
-                 const DD = me(cD.flowSteps, aD, cD.problem);
-                 if (null === DD || DD.fromPlayers < fV) return null;
-                 const ED = function(DD, ED, aD) {
-                     const cD = Math.max(ED.fromPlayers, ...DD.filter((DD => DD.group === ED.group)).map((DD => DD.fromPlayers)));
-                     return null === aD || aD <= 0 || cD <= aD ? {
-                       players: ED.fromPlayers,
-                       isScaled: !1
-                     } : {
-                       players: ED.fromPlayers * aD / cD,
-                       isScaled: !0
-                     }
-                   }(cD.flowSteps, DD, cD.weeklyPlayers),
-                   mD = ED.isScaled && ED.players < 100 ? Math.round(ED.players) : ke(ED.players),
-                   kD = {
+                 const UU = sf(EU.flowSteps, aU, EU.problem);
+                 if (null === UU || UU.fromPlayers < tT) return null;
+                 const pU = eT(EU.flowSteps, UU, EU.weeklyPlayers),
+                   cU = pU.isScaled && pU.players < 100 ? Math.round(pU.players) : hf(pU.players),
+                   XU = {
```

#### 1056. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14471-L14472` → after: `L15138-L15139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15138-L15139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15138-L15139) · [Before (L14471-L14472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14471-L14472)

```diff
-                     days: gV,
-                     count: mD,
+                     days: mT,
+                     count: cU,
```

#### 1057. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14478-L14480` → after: `L15145-L15147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15145-L15147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15145-L15147) · [Before (L14478-L14480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14478-L14480)

```diff
-                     from: DD.from,
-                     to: DD.to,
-                     isOrLater: DD.isOrLater
+                     from: UU.from,
+                     to: UU.to,
+                     isOrLater: UU.isOrLater
```

#### 1058. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14482-L14484` → after: `L15149-L15151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15149-L15151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15149-L15151) · [Before (L14482-L14484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14482-L14484)

```diff
-                   now: Math.round(DD.share),
-                   helped: ve(DD.share, Ne(cD.flowSteps, DD)),
-                   wait: kD
+                   now: Math.round(UU.share),
+                   helped: vf(UU.share, uf(EU.flowSteps, UU)),
+                   wait: XU
```

#### 1059. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14488-L14492` → after: `L15155-L15159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15155-L15159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15155-L15159) · [Before (L14488-L14492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14488-L14492)

```diff
-                 const DD = me(cD.progressSteps, aD, cD.problem);
-                 if (null === DD || DD.fromPlayers < fV) return null;
-                 const ED = ve(DD.share, Ne(cD.progressSteps, DD)),
-                   mD = null !== cD.weeklyPlayers ? 2 * cD.weeklyPlayers / gV : null === cD.dailyPlays ? 1 / 0 : 2 * cD.dailyPlays,
-                   kD = ke(Math.max(zV, Math.min(.1 * DD.fromPlayers, mD)));
+                 const UU = sf(EU.progressSteps, aU, EU.problem);
+                 if (null === UU || UU.fromPlayers < tT) return null;
+                 const pU = vf(UU.share, uf(EU.progressSteps, UU)),
+                   cU = null !== EU.weeklyPlayers ? 2 * EU.weeklyPlayers / mT : null === EU.dailyPlays ? 1 / 0 : 2 * EU.dailyPlays,
+                   XU = hf(Math.max(QT, Math.min(.1 * UU.fromPlayers, cU)));
```

#### 1060. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14496-L14499` → after: `L15163-L15166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15163-L15166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15163-L15166) · [Before (L14496-L14499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14496-L14499)

```diff
-                     from: DD.from,
-                     to: DD.to,
-                     fromPlayers: DD.fromPlayers,
-                     toPlayers: DD.toPlayers
+                     from: UU.from,
+                     to: UU.to,
+                     fromPlayers: UU.fromPlayers,
+                     toPlayers: UU.toPlayers
```

#### 1061. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14501-L14503` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15168-L15170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15168-L15170) · [Before (L14501-L14503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14501-L14503)

```diff
-                   selection: DD.selection,
-                   now: Math.round(DD.share),
-                   helped: ED,
+                   selection: UU.selection,
+                   now: Math.round(UU.share),
+                   helped: pU,
```

#### 1062. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14506-L14510` → after: `L15173-L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15173-L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15173-L15177) · [Before (L14506-L14510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14506-L14510)

```diff
-                     at: DD.from,
-                     players: DD.fromPlayers + kD,
-                     more: kD,
-                     helpedAt: DD.to,
-                     helpedPlayers: Pe(DD.toPlayers, ED, kD)
+                     at: UU.from,
+                     players: UU.fromPlayers + XU,
+                     more: XU,
+                     helpedAt: UU.to,
+                     helpedPlayers: Bf(UU.toPlayers, pU, XU)
```

#### 1063. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14515-L14520` → after: `L15182-L15187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15182-L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15182-L15187) · [Before (L14515-L14520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14515-L14520)

```diff
-                 var vD;
-                 const DD = cD.playsPerDay,
-                   ED = Ve(cD.dailySeries.plays),
-                   aD = ee(cD.dailyPlays, ED);
-                 if (null === DD || null === aD) return null;
-                 const mD = Math.max(ne(DD.now, DD.typical, 1), DD.now + (null !== (vD = null === ED || void 0 === ED ? void 0 : ED.averageMargin) && void 0 !== vD ? vD : 0));
+                 var HU;
+                 const UU = EU.playsPerDay,
+                   pU = qf(EU.dailySeries.plays),
+                   aU = lf(EU.dailyPlays, pU);
+                 if (null === UU || null === aU) return null;
+                 const cU = Math.max(Af(UU.now, UU.typical, 1), UU.now + (null !== (HU = null === pU || void 0 === pU ? void 0 : pU.averageMargin) && void 0 !== HU ? HU : 0));
```

#### 1064. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14525-L14528` → after: `L15192-L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15192-L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15192-L15195) · [Before (L14525-L14528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14525-L14528)

```diff
-                   now: Math.round(DD.now),
-                   helped: mD < 1e3 ? Math.round(mD) : Number(mD.toPrecision(3)),
-                   wait: "days" === aD.kind && null !== aD.swing ? {
-                     ...aD,
+                   now: Math.round(UU.now),
+                   helped: cU < 1e3 ? Math.round(cU) : Number(cU.toPrecision(3)),
+                   wait: "days" === aU.kind && null !== aU.swing ? {
+                     ...aU,
```

#### 1065. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14530-L14531` → after: `L15197-L15198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15197-L15198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15197-L15198) · [Before (L14530-L14531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14530-L14531)

```diff
-                       low: Te(aD.swing.low),
-                       high: Te(aD.swing.high)
+                       low: Df(aU.swing.low),
+                       high: Df(aU.swing.high)
```

#### 1066. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14533` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15200) · [Before (L14533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14533)

```diff
-                   } : aD
+                   } : aU
```

#### 1067. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14537-L14542` → after: `L15204-L15209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15204-L15209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15204-L15209) · [Before (L14537-L14542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14537-L14542)

```diff
-                 var nD;
-                 const DD = cD.averageSessionMinutes,
-                   ED = Ve(cD.dailySeries.sessionMinutes),
-                   aD = ee(cD.dailyPlays, ED);
-                 if (null === DD || null === aD) return null;
-                 const mD = DD => Math.round(10 * DD) / 10;
+                 var sU;
+                 const UU = EU.averageSessionMinutes,
+                   pU = qf(EU.dailySeries.sessionMinutes),
+                   aU = lf(EU.dailyPlays, pU);
+                 if (null === UU || null === aU) return null;
+                 const cU = UU => Math.round(10 * UU) / 10;
```

#### 1068. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14547-L14550` → after: `L15214-L15217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15214-L15217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15214-L15217) · [Before (L14547-L14550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14547-L14550)

```diff
-                   now: mD(DD.now),
-                   helped: mD(Math.max(ne(DD.now, DD.typical, .1), DD.now + (null !== (nD = null === ED || void 0 === ED ? void 0 : ED.averageMargin) && void 0 !== nD ? nD : 0))),
-                   wait: "days" === aD.kind && null !== aD.swing ? {
-                     ...aD,
+                   now: cU(UU.now),
+                   helped: cU(Math.max(Af(UU.now, UU.typical, .1), UU.now + (null !== (sU = null === pU || void 0 === pU ? void 0 : pU.averageMargin) && void 0 !== sU ? sU : 0))),
+                   wait: "days" === aU.kind && null !== aU.swing ? {
+                     ...aU,
```

#### 1069. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14552-L14553` → after: `L15219-L15220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15219-L15220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15219-L15220) · [Before (L14552-L14553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14552-L14553)

```diff
-                       low: mD(aD.swing.low),
-                       high: mD(aD.swing.high)
+                       low: cU(aU.swing.low),
+                       high: cU(aU.swing.high)
```

#### 1070. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14555` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15222) · [Before (L14555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14555)

```diff
-                   } : aD
+                   } : aU
```

#### 1071. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14559-L14562` → after: `L15226-L15229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15226-L15229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15226-L15229) · [Before (L14559-L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14559-L14562)

```diff
-                 const DD = cD.sessionsPerPlayer,
-                   ED = null === DD ? null : je(DD.days, cD.dailyPlays);
-                 if (null === DD || null === ED) return null;
-                 const aD = DD => Math.round(100 * DD) / 100;
+                 const UU = EU.sessionsPerPlayer,
+                   pU = null === UU ? null : Wf(UU.days, EU.dailyPlays);
+                 if (null === UU || null === pU) return null;
+                 const aU = UU => Math.round(100 * UU) / 100;
```

#### 1072. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14566` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15233) · [Before (L14566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14566)

```diff
-                     days: DD.days
+                     days: UU.days
```

#### 1073. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14568-L14570` → after: `L15235-L15237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15235-L15237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15235-L15237) · [Before (L14568-L14570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14568-L14570)

```diff
-                   now: aD(DD.now),
-                   helped: aD(DD.now + Math.max(.05, null === DD.typical ? 0 : (DD.typical - DD.now) * hV)),
-                   wait: ED
+                   now: aU(UU.now),
+                   helped: aU(UU.now + Math.max(.05, null === UU.typical ? 0 : (UU.typical - UU.now) * yT)),
+                   wait: pU
```

#### 1074. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14598-L14609` → after: `L15245-L15247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15245-L15247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15245-L15247) · [Before (L14598-L14609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14598-L14609)

```diff
-         function Pe(DD, ED, aD) {
-           return Math.round(DD + ED / 100 * aD)
-         }
- 
-         function Ne(DD, ED) {
-           return function(DD) {
-             if (0 === DD.length) return null;
-             const ED = [...DD].sort(((DD, ED) => DD - ED)),
-               aD = Math.floor(ED.length / 2);
-             return ED.length % 2 === 1 ? ED[aD] : (ED[aD - 1] + ED[aD]) / 2
-           }(DD.filter((DD => DD !== ED && DD.group === ED.group && !DD.isBranch && DD.fromPlayers >= fV)).map((DD => DD.share)))
-         }
+           function Bf(UU, pU, aU) {
+             return Math.round(UU + pU / 100 * aU)
+           }
```

#### 1075. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14611-L14615` → after: `L15249-L15251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15249-L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15249-L15251) · [Before (L14611-L14615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14611-L14615)

```diff
-         function Ge(DD) {
-           return DD.toLocaleString("en-US", {
-             maximumFractionDigits: 2
-           })
-         }
+           function uf(UU, pU) {
+             return pf(UU.filter((UU => UU !== pU && UU.group === pU.group && !UU.isBranch && UU.fromPlayers >= tT)).map((UU => UU.share)))
+           }
```

#### 1076. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14617-L14619` → after: `L15253-L15257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15253-L15257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15253-L15257) · [Before (L14617-L14619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14617-L14619)

```diff
-         function te(DD, ED) {
-           return 1 === DD ? ED("last 1 minute or more") : `${ED("last")} ${DD} ${ED("minutes or more")}`
-         }
+           function Yf(UU) {
+             return UU.toLocaleString("en-US", {
+               maximumFractionDigits: 2
+             })
+           }
```

#### 1077. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14621-L14624` → after: `L15259-L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15259-L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15259-L15260) · [Before (L14621-L14624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14621-L14624)

```diff
-         function Ke(DD) {
-           return {
-             stat: DD.statKey,
-             selection: DD.selection
+           function Nf(UU, pU) {
+             return 1 === UU ? pU("last 1 minute or more") : `${pU("last")} ${UU} ${pU("minutes or more")}`
```

#### 1078. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14628-L14754` → after: `L15263-L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15263-L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15263-L15267) · [Before (L14628-L14754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14628-L14754)

```diff
-         function He(DD, ED) {
-           const {
-             measure: aD,
-             now: cD,
-             wait: mD
-           } = DD, kD = "players" === mD.kind || 7 === mD.days ? ED("in a week") : `${ED("in")} ${mD.days} ${ED("days")}`;
-           let TD;
-           switch (aD.kind) {
-             case "sessionsLasting":
-               TD = [`${ED("if more than")} ${cD} ${ED("in 100")} ${ED("sessions")} ${te(aD.minutes,ED)}`];
-               break;
-             case "flowStep":
-               TD = [`${ED("if more players at")} `, {
-                 code: aD.from
-               }, ` ${ED("reach")} `, {
-                 code: aD.to
- ... (111 more removed lines; see GitHub link above)
+           function Lf(UU) {
+             return {
+               stat: UU.statKey,
+               selection: UU.selection
+             }
```

#### 1079. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14756` → after: `L15269-L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15269-L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15269-L15270) · [Before (L14756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14756)

```diff
-           if ("progressStep" === (null === kD || void 0 === kD ? void 0 : kD.kind)) {
+ 
+           function Gf(UU, pU) {
```

#### 1080. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14758-L14798` → after: `L15272-L15531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15272-L15531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15272-L15531) · [Before (L14758-L14798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14758-L14798)

```diff
-               progression: DD
-             } = kD, ED = DD.values[0].players, aD = DD.steps.filter((DD => DD.from.players >= ED * fe)), cD = (aD, cD) => ({
-               from: Oe(DD.eventType, aD.from.value),
-               to: Oe(DD.eventType, aD.to.value),
-               isOrLater: aD.reached > aD.to.players,
-               fromPlayers: aD.from.players,
-               lost: aD.lost,
-               since: "logging",
-               statKey: "playersPerEvent",
-               selection: {
-                 gameCategory: DD.gameCategory,
-                 eventType: DD.eventType,
-                 eventValue: null
-               },
-               share: aD.share,
-               players: aD.from.players * Math.min(1, ED > 0 && TD > 0 ? TD / ED : 1),
- ... (25 more removed lines; see GitHub link above)
+               measure: aU,
+               now: EU,
+               wait: cU
+             } = UU, XU = "players" === cU.kind || 7 === cU.days ? pU("in a week") : `${pU("in")} ${cU.days} ${pU("days")}`;
+             let dU;
+             switch (aU.kind) {
+               case "sessionsLasting":
+                 dU = [`${pU("if more than")} ${EU} ${pU("in 100")} ${pU("sessions")} ${Nf(aU.minutes,pU)}`];
+                 break;
+               case "flowStep":
+                 dU = [`${pU("if more players at")} `, {
+                   code: aU.from
+                 }, ` ${pU("reach")} `, {
+                   code: aU.to
+                 }, aU.isOrLater ? ` ${pU("or a later one")}` : "", ` ${pU("than now")} (${EU} ${pU("in 100")})`];
+                 break;
+ ... (244 more added lines; see GitHub link above)
```

#### 1081. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14800-L14801` → after: `L15533-L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15533-L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15533-L15534) · [Before (L14800-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14800-L14801)

```diff
-                     value: ED,
-                     players: aD
+                     value: pU,
+                     players: aU
```

#### 1082. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14803-L14804` → after: `L15536-L15537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15536-L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15536-L15537) · [Before (L14803-L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14803-L14804)

```diff
-                 })).sort(((DD, ED) => ED.players - DD.players)),
-                 sD = new Map(nD.map(((DD, ED) => {
+                 })).sort(((UU, pU) => pU.players - UU.players)),
+                 hU = new Map(sU.map(((UU, pU) => {
```

#### 1083. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14806-L14808` → after: `L15539-L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15539-L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15539-L15541) · [Before (L14806-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14806-L14808)

```diff
-                     value: aD
-                   } = DD;
-                   return [aD, ED]
+                     value: aU
+                   } = UU;
+                   return [aU, pU]
```

#### 1084. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14810` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15543) · [Before (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14810)

```diff
-                 ID = nD.every((DD => {
+                 DU = sU.every((UU => {
```

#### 1085. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14812-L14814` → after: `L15545-L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15545-L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15545-L15547) · [Before (L14812-L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14812-L14814)

```diff
-                     value: ED
-                   } = DD;
-                   return kD.values.includes(ED)
+                     value: pU
+                   } = UU;
+                   return XU.values.includes(pU)
```

#### 1086. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14816` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15549) · [Before (L14816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14816)

```diff
-                 uD = nD.slice(1).every(((DD, ED) => {
+                 vU = sU.slice(1).every(((UU, pU) => {
```

#### 1087. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14818-L14820` → after: `L15551-L15553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15551-L15553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15551-L15553) · [Before (L14818-L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14818-L14820)

```diff
-                     players: aD
-                   } = DD;
-                   return aD < nD[ED].players
+                     players: aU
+                   } = UU;
+                   return aU < sU[pU].players
```

#### 1088. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14822-L14826` → after: `L15555-L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15555-L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15555-L15559) · [Before (L14822-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14822-L14826)

```diff
-                 yD = TD.some((DD => {
-                   var ED, cD;
-                   const mD = sD.get(null !== (ED = Eb(DD.from, aD)) && void 0 !== ED ? ED : ""),
-                     kD = sD.get(null !== (cD = Eb(DD.to, aD)) && void 0 !== cD ? cD : "");
-                   return void 0 !== mD && void 0 !== kD && mD > kD
+                 AU = dU.some((UU => {
+                   var pU, EU;
+                   const cU = hU.get(null !== (pU = nW(UU.from, aU)) && void 0 !== pU ? pU : ""),
+                     XU = hU.get(null !== (EU = nW(UU.to, aU)) && void 0 !== EU ? EU : "");
+                   return void 0 !== cU && void 0 !== XU && cU > XU
```

#### 1089. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14828-L14832` → after: `L15561-L15565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15561-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15561-L15565) · [Before (L14828-L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14828-L14832)

```diff
-                 SD = null === vD || nD[0].players > vD.values[0].players;
-               nD.length >= oe && ID && uD && !yD && SD && (vD = {
-                 gameCategory: ED,
-                 eventType: aD,
-                 values: nD
+                 nU = null === HU || sU[0].players > HU.values[0].players;
+               sU.length >= of && DU && vU && !AU && nU && (HU = {
+                 gameCategory: pU,
+                 eventType: aU,
+                 values: sU
```

#### 1090. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14834-L14877` → after: `L15567-L15614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15567-L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15567-L15614) · [Before (L14834-L14877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14834-L14877)

```diff
-             })), vD
-           }(DD);
-           if (null === mD) return [];
-           const kD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
-             {
-               values: TD,
-               eventType: vD
-             } = mD,
-             nD = TD[0].players,
-             sD = {
-               gameCategory: mD.gameCategory,
-               eventType: vD,
-               eventValue: null
-             },
-             ID = TD.slice(1).flatMap(((DD, aD) => {
-               const cD = TD[aD];
- ... (28 more removed lines; see GitHub link above)
+             })), HU
+           }
+ 
+           function KW(UU, pU) {
+             var aU, EU;
+             const cU = MW(UU);
+             if (null === cU) return [];
+             const XU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0,
+               {
+                 values: dU,
+                 eventType: HU
+               } = cU,
+               sU = dU[0].players,
+               hU = {
+                 gameCategory: cU.gameCategory,
+                 eventType: HU,
+ ... (32 more added lines; see GitHub link above)
```

#### 1091. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14879-L14891` → after: `L15616-L15628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15616-L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15616-L15628) · [Before (L14879-L14891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14879-L14891)

```diff
-         function cb(DD, ED) {
-           const {
-             share: aD,
-             players: cD,
-             later: mD,
-             ...kD
-           } = DD, TD = 1 - aD - ze;
-           return TD > 0 && cD >= ED && kD.fromPlayers >= ED ? {
-             ...kD,
-             kind: "step",
-             score: TD * cD
-           } : null
-         }
+           function VW(UU, pU) {
+             const {
+               share: aU,
+               players: EU,
+               later: cU,
+               ...XU
+             } = UU, dU = 1 - aU - Of;
+             return dU > 0 && EU >= pU && XU.fromPlayers >= pU ? {
+               ...XU,
+               kind: "step",
+               score: dU * EU
+             } : null
+           }
```

#### 1092. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14893-L14924` → after: `L15630-L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15630-L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15630-L15639) · [Before (L14893-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14893-L14924)

```diff
-         function mb(DD, ED, aD, cD, mD, kD) {
-           if (aD.length < oe || aD[0].players < cD) return null;
-           const TD = aD.slice(1).flatMap(((DD, ED) => {
-             const kD = aD[ED],
-               TD = mD > 0 ? Math.min(kD.players, mD) : kD.players;
-             return kD.players >= cD ? [(1 - Math.min(1, DD.players / kD.players) - ze) * TD] : []
-           }));
-           return {
-             kind: "ladder",
-             eventType: DD,
-             order: ED,
-             values: aD.slice(0, Le),
-             hasMore: aD.length > Le,
-             selection: kD,
-             score: (0, sD.O)(TD, 0)
-           }
- ... (16 more removed lines; see GitHub link above)
+           function bW(UU, pU) {
+             return UU.flatMap((UU => {
+               const aU = VW(UU, pU);
+               if (null === aU) return [];
+               const EU = UU.later.map((UU => VW(UU, pU))).filter((UU => null !== UU && UU.lost >= aU.lost * dW)).sort(((UU, pU) => pU.lost - UU.lost))[0];
+               return [void 0 === EU ? aU : {
+                 ...aU,
+                 next: EU
+               }]
+             })).sort(((UU, pU) => pU.score - UU.score)).slice(0, XW)
```

#### 1093. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14928-L14933` → after: `L15642-L15657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15642-L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15642-L15657) · [Before (L14928-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14928-L14933)

```diff
-         function Tb(DD, ED) {
-           const aD = 1 === DD.events.filter((DD => DD.eventType === ED.eventType)).length;
-           return {
-             gameCategory: DD.gameCategoryId,
-             eventType: ED.eventType,
-             eventValue: aD ? null : ED.eventValue
+           function CW(UU, pU, aU, EU, cU, XU) {
+             if (aU.length < of || aU[0].players < EU) return null;
+             const dU = aU.slice(1).flatMap(((UU, pU) => {
+               const XU = aU[pU],
+                 dU = cU > 0 ? Math.min(XU.players, cU) : XU.players;
+               return XU.players >= EU ? [(1 - Math.min(1, UU.players / XU.players) - Of) * dU] : []
+             }));
+             return {
+               kind: "ladder",
+               eventType: UU,
+               order: pU,
+               values: aU.slice(0, gf),
+               hasMore: aU.length > gf,
+               selection: XU,
+               score: (0, hU.N)(dU, 0)
+             }
```

#### 1094. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14937-L14964` → after: `L15660-L15677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15660-L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15660-L15677) · [Before (L14937-L14964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14937-L14964)

```diff
-         function vb(DD, ED) {
-           var aD, cD;
-           const mD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
-             kD = [...DD.heatmaps].sort(((DD, ED) => ED.players.totalCount - DD.players.totalCount))[0];
-           if (void 0 === kD || mD < ED) return null;
-           const {
-             areas: TD,
-             total: vD
-           } = LS(kD.players), nD = TD[0];
-           if (void 0 === nD || vD <= 0 || nD.count / vD < he) return null;
-           const sD = DD => ({
-               x: DD.x,
-               z: DD.z,
-               y: DD.busiestY
-             }),
-             ID = nD.count / vD;
- ... (12 more removed lines; see GitHub link above)
+           function rW(UU, pU, aU) {
+             var EU, cU;
+             const XU = lM(null !== (EU = null === (cU = UU.playerTotals) || void 0 === cU ? void 0 : cU.playerTotals) && void 0 !== EU ? EU : {}, pU)[0];
+             if (void 0 === XU) return null;
+             const {
+               eventType: dU
+             } = XU, HU = XU.values.map((UU => {
+               let {
+                 value: pU,
+                 players: aU
+               } = UU;
+               return {
+                 name: hW(dU, pU),
+                 players: aU
+               }
+             })), sU = {
+ ... (2 more added lines; see GitHub link above)
```

#### 1095. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14966-L15018` → after: `L15679-L15699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15679-L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15679-L15699) · [Before (L14966-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L14966-L15018)

```diff
-             },
-             score: (ID - he) * mD
-           }
-         }
-         const nb = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           sb = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Ib(DD, ED) {
-           var aD, cD, mD, kD;
-           if (! function(DD) {
-               var ED, aD, cD, mD;
-               const kD = DD.worldCode;
-               return [...(null !== (ED = null === kD || void 0 === kD ? void 0 : kD.functions) && void 0 !== ED ? ED : []).map((DD => DD.name)), ...(null !== (aD = null === kD || void 0 === kD ? void 0 : kD.constants) && void 0 !== aD ? aD : []).map((DD => DD.name)), ...(null !== … [truncated]
-             }(DD)) return null;
-           const TD = DD.heatmaps.some((DD => DD.players.totalCount > 0 || DD.events.some((DD => DD.heatmap.totalCount > 0)))),
-             vD = DD.missing.some((DD => ie.test(DD)));
- ... (37 more removed lines; see GitHub link above)
+             }, hU = CW(dU, "number", HU, pU, aU, sU), DU = XU.steps.filter((UU => UU.from.players >= HW && 1 - UU.share > Of)).sort(((UU, pU) => UU.share - pU.share || pU.lost - UU.lost))[0];
+             return "ladder" !== (null === hU || void 0 === hU ? void 0 : hU.kind) || void 0 === DU ? hU : {
+               ...hU,
+               steepest: {
+                 from: hW(dU, DU.from.value),
+                 to: hW(dU, DU.to.value),
+                 fromPlayers: DU.from.players,
+                 reached: DU.reached,
+                 isOrLater: DU.reached > DU.to.players
+               }
+             }
+           }
+ 
+           function TW(UU, pU, aU) {
+             var EU, cU;
+             let XU = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 1096. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15020-L15021` → after: `L15701-L15702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15701-L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15701-L15702) · [Before (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15020-L15021)

```diff
-                   name: Oe(TD, ED),
-                   players: aD
+                   name: pU,
+                   players: aU
```

#### 1097. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15023-L15025` → after: `L15704-L15706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15704-L15706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15704-L15706) · [Before (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15023-L15025)

```diff
-               })), nD = {
-                 gameCategory: kD.gameCategory,
-                 eventType: TD,
+               })).sort(((UU, pU) => pU.players - UU.players)), pU, aU, {
+                 gameCategory: UU,
+                 eventType: EU,
```

#### 1098. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15027-L15253` → after: `L15708-L15727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15708-L15727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15708-L15727) · [Before (L15027-L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15027-L15253)

```diff
-               }, sD = mb(TD, "number", vD, ED, aD, nD), ID = kD.steps.filter((DD => DD.from.players >= Ze && 1 - DD.share > ze)).sort(((DD, ED) => DD.share - ED.share || ED.lost - DD.lost))[0];
-               return "ladder" !== (null === sD || void 0 === sD ? void 0 : sD.kind) || void 0 === ID ? sD : {
-                 ...sD,
-                 steepest: {
-                   from: Oe(TD, ID.from.value),
-                   to: Oe(TD, ID.to.value),
-                   fromPlayers: ID.from.players,
-                   reached: ID.reached,
-                   isOrLater: ID.reached > ID.to.players
-                 }
-               }
-             }(DD, nD, TD) : null) && void 0 !== cD ? cD : 0 === sD.length ? function(DD, ED, aD) {
-               var cD, mD;
-               let kD = null;
-               const TD = null !== (cD = null === (mD = DD.playerTotals) || void 0 === mD ? void 0 : mD.playerTotals) && void 0 !== cD ? cD : {};
-               return (0, Wn.c)(TD, ((DD, cD, mD) => {
- ... (211 more removed lines; see GitHub link above)
+               });
+               "ladder" === (null === dU || void 0 === dU ? void 0 : dU.kind) && (null === XU || dU.values[0].players > XU.values[0].players) && (XU = dU)
+             })), XU
+           }
+ 
+           function fW(UU, pU, aU) {
+             var EU, cU, XU, dU;
+             const HU = null !== (EU = null === (cU = UU.stats) || void 0 === cU ? void 0 : cU.rankingWindow.uniquePlayers) && void 0 !== EU ? EU : 0,
+               sU = null !== (XU = null === (dU = pU.dropoff) || void 0 === dU ? void 0 : dU.mostAboveMedian) && void 0 !== XU ? XU : null;
+             if (null === sU || HU < aU) return null;
+             const hU = RM(sU);
+             if (null === hU.medianEndedPercent) return null;
+             const DU = hU.endedPercent - hU.medianEndedPercent;
+             return DU < pW ? null : {
+               kind: "dropoff",
+               minute: hU.minute,
+ ... (4 more added lines; see GitHub link above)
```

#### 1099. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15255-L15260` → after: `L15729-L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15729-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15729-L15736) · [Before (L15255-L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15255-L15260)

```diff
-           $ {
-             mD
-           }($ {
-             (0, fk.j)(DD.fromPlayers - DD.lost)
-           }), $ {
-             nD
+ 
+           function WW(UU, pU) {
+             const aU = 1 === UU.events.filter((UU => UU.eventType === pU.eventType)).length;
+             return {
+               gameCategory: UU.gameCategoryId,
+               eventType: pU.eventType,
+               eventValue: aU ? null : pU.eventValue
+             }
```

#### 1100. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15262-L15264` → after: `L15738-L15768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15738-L15768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15738-L15768) · [Before (L15262-L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15262-L15264)

```diff
-           `,vD]}:{label:TD,parts:[`
-           $ {
-             kD
+ 
+           function qW(UU, pU) {
+             var aU, EU;
+             const cU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0;
+             if (cU < pU) return null;
+             let XU = null;
+             for (const dU of UU.heatmaps)
+               for (const aU of dU.events) {
+                 if (!(0, NA.k)(aU.eventType) || null !== (0, AD.l)(aU.eventType, aU.eventValue, UU.worldCode)) continue;
+                 const {
+                   areas: EU,
+                   total: cU
+                 } = aV(aU.heatmap), HU = EU[0];
+                 void 0 === HU || cU < pU || HU.count / cU < aW || null !== XU && HU.count <= XU.count || (XU = {
+                   kind: "deaths",
+                   category: dU.gameCategoryId,
+ ... (15 more added lines; see GitHub link above)
```

#### 1101. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15266-L15267` → after: `L15770-L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15770-L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15770-L15802) · [Before (L15266-L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15266-L15267)

```diff
-           $ {
-             aD("of every 100 players who reach")
+ 
+           function lW(UU, pU) {
+             var aU, EU;
+             const cU = null !== (aU = null === (EU = UU.stats) || void 0 === EU ? void 0 : EU.rankingWindow.uniquePlayers) && void 0 !== aU ? aU : 0,
+               XU = [...UU.heatmaps].sort(((UU, pU) => pU.players.totalCount - UU.players.totalCount))[0];
+             if (void 0 === XU || cU < pU) return null;
+             const {
+               areas: dU,
+               total: HU
+             } = aV(XU.players), sU = dU[0];
+             if (void 0 === sU || HU <= 0 || sU.count / HU < aW) return null;
+             const hU = UU => ({
+                 x: UU.x,
+                 z: UU.z,
+                 y: UU.busiestY
+               }),
+ ... (17 more added lines; see GitHub link above)
```

#### 1102. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15269-L15270` → after: `L15804-L15810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15804-L15810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15804-L15810) · [Before (L15269-L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15269-L15270)

```diff
-           $ {
-             DD.from
+           const RW = /^(?:checkpoint|wave|island|zone|level)s?$/,
+             FW = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+           function PW(UU) {
+             var pU, aU, EU, cU;
+             const XU = UU.worldCode;
+             return [...(null !== (pU = null === XU || void 0 === XU ? void 0 : XU.functions) && void 0 !== pU ? pU : []).map((UU => UU.name)), ...(null !== (aU = null === XU || void 0 === XU ? void 0 : XU.constants) && void 0 !== aU ? aU : []).map((UU => UU.name)), ...(null !== ( … [truncated]
```

#### 1103. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15272-L15273` → after: `L15812-L15824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15812-L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15812-L15824) · [Before (L15272-L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15272-L15273)

```diff
-           $ {
-             aD("don't reach")
+ 
+           function IW(UU, pU) {
+             var aU, EU, cU, XU;
+             if (!PW(UU)) return null;
+             const dU = UU.heatmaps.some((UU => UU.players.totalCount > 0 || UU.events.some((UU => UU.heatmap.totalCount > 0)))),
+               HU = UU.missing.some((UU => wf.test(UU)));
+             if ((null !== (aU = null === (EU = UU.flow) || void 0 === EU ? void 0 : EU.edges.length) && void 0 !== aU ? aU : 0) > 0 || pU.progressions.length > 0 || dU || HU) return null;
+             const sU = Object.values(null !== (cU = null === (XU = UU.playerTotals) || void 0 === XU ? void 0 : XU.playerTotals) && void 0 !== cU ? cU : {}).flatMap((UU => Object.keys(UU)));
+             return {
+               kind: "unseen",
+               line: XM(UU.worldCode, sU),
+               score: 0
+             }
```

#### 1104. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15275-L15278` → after: `L15826-L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15826-L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15826-L15850) · [Before (L15275-L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15275-L15278)

```diff
-           $ {
-             mD
-           }($ {
-               (0, fk.j)(DD.lost)
+ 
+           function ZW(UU) {
+             var pU, aU, EU, cU;
+             const XU = QK(UU),
+               dU = null !== (pU = null === (aU = UU.stats) || void 0 === aU ? void 0 : aU.rankingWindow.uniquePlayers) && void 0 !== pU ? pU : 0,
+               HU = dU >= kf && dU < yf,
+               sU = HU ? kf : yf,
+               hU = bW([...AW(UU, XU, sU), ...KW(UU, sU)], sU),
+               DU = null !== (EU = HU ? rW(UU, sU, dU) : null) && void 0 !== EU ? EU : 0 === hU.length ? TW(UU, sU, dU) : null,
+               vU = null === DU ? hU : [DU],
+               AU = fW(UU, XU, sU),
+               nU = null !== (cU = qW(UU, sU)) && void 0 !== cU ? cU : lW(UU, sU),
+               MU = null !== AU && (0 === vU.length || AU.score > vU[0].score) ? [AU, ...vU] : vU,
+               KU = (null === nU ? MU : [...MU, nU]).map((UU => HU ? {
+                 ...UU,
+                 fewPlayers: dU
+ ... (9 more added lines; see GitHub link above)
```

#### 1105. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15281` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15854) · [Before (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15281)

```diff
-               aD("of")
+               pU[1]
```

#### 1106. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15284-L15371` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15857) · [Before (L15284-L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15284-L15371)

```diff
-               (0, fk.j)(DD.fromPlayers)
-             }, $ {
-               nD
-             }) `,vD]}}case"deaths":{const mD=""===DD.category?"":`
-           $ {
-             aD("in")
-           }
-           $ {
-             DD.category
-           }
-           `,kD=cD?`
-           $ {
-             (0, fk.j)(DD.count)
-           }
-           $ {
-             aD("of")
- ... (72 more removed lines; see GitHub link above)
+               pU[2]
```

#### 1107. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15374-L15630` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15861) · [Before (L15374-L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15374-L15630)

```diff
-               aD("of 100")
-             })`}));return{label:`
-           $ {
-             aD("Busiest place")
-           }
-           $ {
-             cD
-           }
-           `,parts:[`
-           $ {
-             eb(DD.square)
-           }, $ {
-             aD("with")
-           }
-           $ {
-             mD
- ... (241 more removed lines; see GitHub link above)
+               pU
```

#### 1108. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15633-L15709` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15869) · [Before (L15633-L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15633-L15709)

```diff
-               cD("get no further")
-             }) `,nD]}}))}}const tW=10,KW=.25,HW=.9,QW=20,rW=.15,qW=5,BW=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,JW=3,RW=3,XW=2,oW=5,LW=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
-           $ {
-             DD.eventType
-           }
-           $ {
-             aD
-           }
-           `))})))return null;const ED=Object.fromEntries(DD.values.map((DD=>{let{value:ED,players:aD}=DD;return[ED,aD]}))),aD=ey({[DD.gameCategory]:{[DD.eventType]:ED}},qW)[0];if(void 0===aD)return null;const cD=aD.steps.filter((DD=>DD.from.players>=qW&&1-DD.share>rW)).sort(((DD, … [truncated]
-           $ {
-             FD
-           }: $ {
-             jD
-           }
-           `);var FD,jD;const VD="numbers"===ID.kind?"eventValues":"spot"===ID.kind?"heatmap":"playersPerEvent";return[{name:CD,eventType:ED.eventType,players:vD,names:zW(ED.eventType,ED.values.map((DD=>{let{value:ED}=DD;return ED}))),valueKeys:ED.values.flatMap((DD=>{let{value:ED … [truncated]
-           $ {
- ... (61 more removed lines; see GitHub link above)
+               EU
```

#### 1109. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15712-L15790` → after: `L15873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15873) · [Before (L15712-L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15712-L15790)

```diff
-               mD.isFirstAndLast ? "" : `, ${cD("most first")}`
-             })`}case"steps":{const DD=mD.isOrLater?`
-           $ {
-             mD.to
-           }
-           $ {
-             cD("or later")
-           }
-           `:mD.to;return ED?`
-           $ {
-             (0, fk.j)(mD.fromPlayers)
-           }
-           $ {
-             cD("players got to")
-           }
-           $ {
- ... (63 more removed lines; see GitHub link above)
+               EU
```

#### 1110. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15793` → after: `L15877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15877) · [Before (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15793)

```diff
-               cD("players")
+               EU
```

#### 1111. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15796-L15857` → after: `L15881-L15883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15881-L15883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15881-L15883) · [Before (L15796-L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15796-L15857)

```diff
-               DD
-             })`}case"spot":{if(ED){const DD=Math.floor(JS/2);return`
-           $ {
-             2 * mD.count > mD.total ? cD("most happen near") : cD("lots happen near")
-           }
-           x $ {
-             mD.x + DD
-           }, z $ {
-             mD.z + DD
-           }($ {
-             cD("this week")
-           })`}const DD=JS-1;return`
-           $ {
-             function(DD, ED) {
-               const aD = ED > 0 ? Math.round(DD / ED * 100) : 0;
-               return String(DD > 0 ? Math.max(1, aD) : 0)
- ... (46 more removed lines; see GitHub link above)
+               UU
+             }
+             `)))}}}function SW(UU,pU,aU){if("young"===aU){var EU;const aU=[UU.reduce(((UU,pU)=>"unseen"!==pU.kind&&(null===UU||pU.score>UU.score)?pU:UU),null),null!==(EU=UU.find((UU=>"unseen"===UU.kind)))&&void 0!==EU?EU:null].find((UU=>null!==UU&&!GW(UU,pU)));return void 0===aU| … [truncated]
```

#### 1112. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15859-L16490` → after: `L15885-L19009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15885-L19009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L15885-L19009) · [Before (L15859-L16490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L15859-L16490)

```diff
-               aD
-             }\\
-             s *= ( ? ![ => ])`),lk.l).length>0||tu(DD,ED)||new RegExp(`( ? : ^ | [{
-                 ,
-               ])\\ s * ( ? : async\\ s + ) ? $ {
-                 aD
-               }\\
-               s * \\([ ^ ()] * \\)\\ s * \\{
-                 `,"m").test(DD)}const Pw=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Nw=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
-                       2,
-                       200
-                     }) \u201d / g, Gw = /chat commands|admin and staff text/i;
- 
-                     function tw(DD, ED) {
-                       var aD;
-                       if (null === DD || null === ED || void 0 === ED || DD.length > fk.r || !DD.includes("/") || ! function(DD) {
- ... (616 more removed lines; see GitHub link above)
+               UU
+             }
+             \u2192 $ {
+               EU[2]
+             }
+             `:`
+             $ {
+               UU
+             }
+             \u2192 $ {
+               pU
+             }
+             `)}function eW(UU){let pU=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];const aU=wK-1;return`
+             x $ {
+               UU.x
+             }
+ ... (3109 more added lines; see GitHub link above)
```

#### 1113. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16492-L16531` → after: `L19011-L19015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19011-L19015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19011-L19015) · [Before (L16492-L16531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16492-L16531)

```diff
-                     function FA(DD, ED, aD) {
-                       var cD;
-                       const mD = yA(ED),
-                         kD = null === (cD = gM.exec(DD)) || void 0 === cD ? void 0 : cD.groups;
-                       if (1 !== mD.size || !mD.has("onPlayerJoin") && !mD.has("tick") || void 0 === kD) return null;
-                       const {
-                         call: TD,
-                         id: vD,
-                         open: nD,
-                         quote: sD,
-                         text: ID,
-                         close: uD,
-                         rest: yD,
-                         semi: SD
-                       } = kD, CD = [...ID.matchAll(ZM)];
-                       if (void 0 === nD !== (void 0 === uD) || 1 !== CD.length || /\d/.test(ID.replace(ZM, "")) || !OM.test(ID)) return null;
- ... (24 more removed lines; see GitHub link above)
+                       function Hz(UU) {
+                         const pU = UU.constant.value;
+                         if (null === pU || 0 === pU || 0 === UU.from) return null;
+                         const aU = wx.filter((aU => Math.abs(UU.from * aU - pU) <= 1e-9 * Math.abs(pU)));
+                         return 1 === aU.length ? aU[0] : null
```

#### 1114. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16533-L16559` → after: `L19017-L19074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19017-L19074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19017-L19074) · [Before (L16533-L16559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16533-L16559)

```diff
-                     }
-                     const jA = new Set(["api", "Math", "Date", "String", "Number", "JSON", "Object", "Array", "true", "false", "null", "undefined"]);
- 
-                     function VA(DD, ED, aD) {
-                       var cD;
-                       const mD = yA(ED),
-                         kD = 1 === mD.size ? [...mD][0] : null;
-                       if (null === kD || !uA.has(kD) && "tick" !== kD || hM.test(ED)) return null;
-                       const TD = TA.exec(DD),
-                         vD = null === TD || void 0 === TD ? void 0 : TD.groups;
-                       if (void 0 !== vD && void 0 !== vD.checked && (vD.checked !== vD.table || vD.checkedId !== vD.id)) return null;
-                       const nD = null === TD ? DD : DD.slice(TD[0].length),
-                         sD = oM(nD, rM(nD));
-                       if (null === sD || null === sD.cond) return null;
-                       const ID = sD.cond.split("&&").map((DD => DD.trim())),
-                         uD = ID.flatMap((DD => {
- ... (11 more removed lines; see GitHub link above)
+                       const sz = new WeakMap,
+                         hz = Object.keys(Ez).map((UU => `[${UU[0]}${UU[0].toUpperCase()}]${UU.slice(1)}`)).join("|");
+ 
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
+ ... (42 more added lines; see GitHub link above)
```

#### 1115. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16561-L16565` → after: `L19076-L19092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19076-L19092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19076-L19092) · [Before (L16561-L16565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16561-L16565)

```diff
-                           const aD = null === (ED = nA.exec(DD)) || void 0 === ED ? void 0 : ED.groups;
-                           return void 0 === aD ? [] : [{
-                             table: aD.table,
-                             id: aD.id
-                           }]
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
+                         }
+                         if (!Lx.test(UU)) return null;
+                         const XU = EU.filter((UU => {
+                           let {
+                             where: pU
+                           } = UU;
+ ... (1 more added lines; see GitHub link above)
```

#### 1116. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16567-L16598` → after: `L19094-L19114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19094-L19114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19094-L19114) · [Before (L16567-L16598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16567-L16598)

```diff
-                       if (1 !== uD.length || uD.length + yD.length !== ID.length || yD.length > 1) return null;
-                       const {
-                         now: SD,
-                         table: CD,
-                         id: FD,
-                         op: jD,
-                         ms: VD
-                       } = uD[0], eD = yD[0], bD = (void 0 === vD || vD.table === CD && vD.id === FD) && (void 0 === eD || eD.id === FD), WD = aD.declaredNames.includes(CD) || aD.callbacks.some((DD => {
-                         let {
-                           name: ED,
-                           params: aD
-                         } = DD;
-                         return "onPlayerJoin" === ED && "string" === typeof(null === aD || void 0 === aD ? void 0 : aD[0])
-                       })), wD = aD.callbacks.some((DD => {
-                         let {
-                           name: ED,
- ... (16 more removed lines; see GitHub link above)
+                         return 1 === XU.length ? `message:${Ox(XU[0].text)}` : "message:welcome"
+                       }
+                       const Mz = "in|on|at|before|after|when|while|until|to|for|of|and|or|so|if|by|with|from|than";
+ 
+                       function Kz(UU, pU) {
+                         const aU = `(?:(?!(?:${Mz})\\b)[\\w'-]+:?\\s+){0,4}?`;
+                         return new RegExp(`(?:${Gx.source})\\s+${aU}[\`*_]*${pU.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(UU)
+                       }
+ 
+                       function Vz(UU, pU, aU, EU, cU) {
+                         const XU = new Map,
+                           dU = new Set,
+                           HU = (UU, pU) => {
+                             var aU;
+                             null === pU && XU.has(UU) || XU.set(UU, null !== (aU = null !== pU && void 0 !== pU ? pU : XU.get(UU)) && void 0 !== aU ? aU : null)
+                           };
+ ... (5 more added lines; see GitHub link above)
```

#### 1117. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16600-L16605` → after: `L19116-L19121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19116-L19121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19116-L19121) · [Before (L16600-L16605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16600-L16605)

```diff
-                           return aD.filter((DD => "" !== DD))
-                         }(sD.body.join("\n")).map((DD => DD.replace(/;$/, "").trim())),
-                         ND = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${FD.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
-                         GD = PD.filter((DD => ND.test(DD))),
-                         tD = PD.every((DD => ND.test(DD) || AD.test(DD)));
-                       if (0 === GD.length || !tD || !GD.every((DD => function(DD, ED, aD) {
+                           for (const [pU, aU] of cU) Kz(DU, pU) && HU(`constant:${aU.name}`, null);
+                           const UU = nz(DU, aU);
+                           null !== UU && HU(UU, null), Sx.test(DU) && !ix.test(DU) && jx.test(DU) && HU("starterItem", null), ex.test(DU) && HU("spawnSign", null), Sx.test(DU) && !ix.test(DU) && Qx.test(DU) && HU("joinSpeed", null)
+                         }
+                         const sU = [...UU.matchAll(/`([^`\n]+)`/g)].map((UU => UU[1]));
+                         for (const DU of [...pU.split("\n"), ...sU]) {
```

#### 1118. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16607-L16612` → after: `L19123-L19322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19123-L19322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19123-L19322) · [Before (L16607-L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16607-L16612)

```diff
-                           const mD = new Set([...aD.callbacks.flatMap((DD => {
-                               let {
-                                 params: ED
-                               } = DD;
-                               return (null !== ED && void 0 !== ED ? ED : []).flatMap((DD => null === DD ? [] : [DD]))
-                             })), ...[...aD.callbacks, ...null !== (cD = aD.functions) && void 0 !== cD ? cD : []].flatMap((DD => {
+                           const aU = DU.length > 200 ? null : ox.exec(DU),
+                             cU = null === aU ? void 0 : EU.get(aU[1]),
+                             HU = null === aU ? null : az(aU[2]),
+                             sU = void 0 === cU || aU[1].includes(".") || null === (hU = (0, Tv.k)(cU.name)) || void 0 === hU ? void 0 : hU.object,
+                             vU = void 0 === sU || `${UU}\n${pU}`.includes(sU.split(".").pop());
+                           void 0 !== cU && null !== HU && cU.value !== HU && vU && (XU.set(`constant:${cU.name}`, HU), dU.add(`constant:${cU.name}`))
+                         }
+                         return {
+                           keys: XU,
+                           codeKeys: dU
+                         }
+                       }
+                       const bz = /^\s*(?:[-*+]\s+)?[*_]*(?:target|aim for)\b/i,
+                         Cz = /^\s*(?:(?:[-*+]|\d+[.)])\s+)?[*_]*where[*_]*\s*:/i;
+ 
+                       function rz(UU, pU) {
+ ... (184 more added lines; see GitHub link above)
```

#### 1119. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16614-L16634` → after: `L19324-L19332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19324-L19332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19324-L19332) · [Before (L16614-L16634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16614-L16634)

```diff
-                               let {
-                                 body: aD
-                               } = DD;
-                               return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.locals) && void 0 !== ED ? ED : []
-                             }))]),
-                             kD = new Set([...aD.declaredNames, ...aD.constants.map((DD => {
-                               let {
-                                 name: ED
-                               } = DD;
-                               return ED
-                             }))]);
-                           return (0, lk.g)(rM(DD), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, lk.l).every((DD => {
-                             let [aD] = DD;
-                             return aD === ED || jA.has(aD) || kD.has(aD) && !mD.has(aD)
-                           }))
-                         }(DD, FD, aD)))) return null;
- ... (5 more removed lines; see GitHub link above)
+                               return aU.codeKeys.has(AU) && !Zz(null !== (EU = aU.keys.get(AU)) && void 0 !== EU ? EU : null, UU, pU)
+                             })),
+                             KU = null !== (sU = null !== (hU = null !== (DU = null === MU || void 0 === MU ? void 0 : MU.keys.get(AU)) && void 0 !== DU ? DU : nU.keys.get(AU)) && void 0 !== hU ? hU : null === (vU = cU.find((UU => {
+                               var pU;
+                               return null !== (null !== (pU = UU.keys.get(AU)) && void 0 !== pU ? pU : null)
+                             }))) || void 0 === vU ? void 0 : vU.keys.get(AU)) && void 0 !== sU ? sU : null;
+                           AU.startsWith("constant:") && null !== KU && EU.set(AU.slice(9), KU)
+                         }
+                         return EU
```

#### 1120. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16638-L16702` → after: `L19335-L19567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19335-L19567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19335-L19567) · [Before (L16638-L16702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16638-L16702)

```diff
-                     function eA(DD, ED, aD) {
-                       var cD;
-                       return null === DD || null === ED || null === aD || void 0 === aD || void 0 === aD.declaredNames || DD.length > fk.r || /\/\/|\/\*/.test(DD.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !XF(DD).isBalanced ? null : null !== (cD = FA(DD, ED, aD)) && void … [truncated]
-                     }
-                     const bA = /(?:^|[^=<>!])(?:<=|>=|<|>)(?![<>=])/,
-                       WA = /\b(?:Date|api)\.now\(\)|\b(?:\w*Time(?:Played)?\w*|\w*time(?:Played)?|joined(?:At)?|join(?:Time|At|edAt)|startedAt|elapsed\w*|\w*[Mm]inutes?\w*|\w*[Ss]econds?\w*|mins|secs|playtime|playTime|[A-Z_]*_(?:TIME|MS|SECS?|SECONDS|MINUTES?|MINS))\b/,
-                       wA = /\b(?:at|after)\s+(?:the\s+)?(?:\d+(?:\.\d+)?|one|two|three|four|five|ten)[\s-]*(?:min(?:ute)?s?|m)\b|\b\d+[\s-]minutes?\s+(?:mark|goal|message|tip|hint|reminder|boost|reward)\b|\bcount\s?downs?\b|\b(?:each|every|next) wave\b/i,
-                       MA = /\bget\w*(?:Play(?:ed)?Time|TimePlayed|Session(?:Time|Length|Duration)|Elapsed)\w*\s*\(|(?:Date|api)\.now\(\)\s*-\s*[\w.$]*?(?:join|start|spawn|enter|session|begin)|\b(?:\w*(?:[Tt]ime|[Mm]inutes?|[Ss]econds?|[Mm]ins|[Ss]ecs|[Tt]icks)Played|play_?[Tt]ime … [truncated]
-                       AA = /\b(?:setTimeout|setInterval|schedule\w*)\s*\(/;
- 
-                     function PA(DD) {
-                       return DD.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')
-                     }
-                     const NA = new Map([
-                         ["tick", ["ms"]],
-                         ["onPlayerJoin", ["playerId", "fromGameReset"]],
- ... (49 more removed lines; see GitHub link above)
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
+                           }
+                         const HU = new Set(XU.filter((UU => !UU.isCard && !UU.doesMore && UU.keys.size > 0 && [...UU.keys].every((pU => {
+                             var EU, cU, XU;
+                             let [HU, sU] = pU;
+                             const hU = dU.get(HU),
+                               DU = HU.startsWith("constant:") && null !== (EU = null === (cU = aU.get(HU.slice(9))) || void 0 === cU ? void 0 : cU.value) && void 0 !== EU ? EU : null;
+ ... (217 more added lines; see GitHub link above)
```

#### 1121. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16704-L16732` → after: `L19569-L19570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19569-L19570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19569-L19570) · [Before (L16704-L16732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16704-L16732)

```diff
-                           const cD = null === (aD = new RegExp(`\\b${ED}\\s*\\(([^()]*)\\)`).exec(DD.replace(/[`*]/g, ""))) || void 0 === aD ? void 0 : aD[1];
-                           return void 0 !== cD && Nu(cD) ? [...cD.matchAll(KA)].map((DD => {
-                             let [ED] = DD;
-                             return ED
-                           })) : []
-                         }(ED, DD),
-                         TD = DD => Ku(aD, DD) && !tu(aD, DD),
-                         vD = [...new Set([...eu, ...kD.filter((DD => tA.attacker.test(DD) || tA.victim.test(DD))), ...Object.keys(GA), ...(null !== (cD = aD.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== cD ? cD : []).filter((DD => tA.attacker.test(DD) || tA.victim.test(DD)))])].filte … [truncated]
-                         nD = mD.flatMap(((DD, ED) => {
-                           const aD = GA[DD];
-                           return void 0 === aD ? [] : [{
-                             index: ED,
-                             role: aD
-                           }]
-                         }));
-                       if (0 === nD.length && 1 === vD.length && function(DD, ED) {
- ... (13 more removed lines; see GitHub link above)
+                           const EU = UU instanceof RegExp ? UU.exec(pU) : null !== (aU = (0, od.e)(pU, UU[0], UU[1])[0]) && void 0 !== aU ? aU : null;
+                           return null === EU ? [] : [EU.index]
```

#### 1122. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16734-L16744` → after: `L19572-L19573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19572-L19573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19572-L19573) · [Before (L16734-L16744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16734-L16744)

```diff
-                         if (void 0 === DD || sD.has(DD.index)) return null;
-                         sD.add(DD.index), mD[DD.index] = yD
-                       }
-                       for (const [yD, SD] of kD.entries()) yD < mD.length && !sD.has(yD) && !Object.hasOwn(GA, NA.get(DD)[yD]) && TD(SD) && (mD[yD] = SD);
-                       const ID = mD.map((DD => Ku(aD, DD) && !tu(aD, DD))).lastIndexOf(!0),
-                         uD = mD.slice(0, ID + 1);
-                       return new Set(uD).size === uD.length ? {
-                         params: uD,
-                         loopName: null
-                       } : null
-                     }
+                         return 0 === aU.length ? -1 : Math.min(...aU)
+                       }
```

#### 1123. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16746-L16791` → after: `L19575-L19577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19575-L19577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19575-L19577) · [Before (L16746-L16791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16746-L16791)

```diff
-                     function BA(DD, ED, aD) {
-                       var cD;
-                       if (null === DD || null === ED || null === aD || void 0 === aD || void 0 === aD.declaredNames || (0, bn.g)(aD) || DD.length > fk.r || HA.test(ED) || null !== Vu(DD) || !XF(DD).isBalanced) return null;
-                       const mD = function(DD) {
-                           const ED = new Set([...DD.replace(/[`*]/g, "").matchAll(KA)].map((DD => {
-                             let [ED] = DD;
-                             return ED
-                           })).filter((DD => NA.has(DD))));
-                           return 1 === ED.size ? [...ED][0] : null
-                         }(ED),
-                         kD = null === mD || aD.declaredNames.includes(mD) || aD.callbacks.some((DD => {
-                           let {
-                             name: ED
-                           } = DD;
-                           return ED === mD
-                         })) || (null !== (cD = aD.functions) && void 0 !== cD ? cD : []).some((DD => {
- ... (30 more removed lines; see GitHub link above)
+                       function XB(UU, pU) {
+                         const aU = null === UU ? -1 : cB(UU, pU);
+                         return -1 !== aU && !EB.test(pU.slice(0, aU))
```

#### 1124. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16793-L16810` → after: `L19579-L19583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19579-L19583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19579-L19583) · [Before (L16793-L16810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16793-L16810)

```diff
-                     }
-                     const JA = 2;
- 
-                     function RA(DD) {
-                       var ED;
-                       switch (DD.kind) {
-                         case "step":
-                           return `step:${DD.from}>${DD.to}`;
-                         case "deaths":
-                           return `deaths:${DD.category}:${null!==(ED=DD.death)&&void 0!==ED?ED:""}:${DD.square.x},${DD.square.z}`;
-                         case "place":
-                           return `place:${DD.category}:${DD.square.x},${DD.square.z}`;
-                         case "dropoff":
-                           return "dropoff";
-                         case "ladder":
-                           return `ladder:${DD.eventType}`;
- ... (2 more removed lines; see GitHub link above)
+ 
+                       function dB(UU, pU) {
+                         const aU = pU.some((pU => XB(UU.bigger, pU))),
+                           EU = pU.some((pU => XB(UU.smaller, pU)));
+                         return aU && EU ? "both" : aU ? "bigger" : EU ? "smaller" : null
```

#### 1125. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16812` → after: `L19585-L19587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19585-L19587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19585-L19587) · [Before (L16812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16812)

```diff
-                     }
+                       const HB = /^\s*[*_]*(?:this|that|it|doing this)\b(?: (?:change|tweak|small \w+))?\s+(?:makes?|will|should|gives?|helps?|lets?|means|reduces?|keeps?|cuts?|stops?|prevents?)\b/i,
+                         sB = /(?:^|[,;(]|\s[\u2014\u2013-])\s*(?:because|since|as|after|when|whenever|while|once|if|until)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)|\b(?:because|since)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)/gi,
+                         hB = /\b(?:so|to|making|makes?|which|by|for|letting|giving|helping|and (?:make|give|let|help|keep)s?)\b/i;
```

#### 1126. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16814-L16820` → after: `L19589-L19602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19589-L19602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19589-L19602) · [Before (L16814-L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16814-L16820)

```diff
-                     function XA(DD, ED) {
-                       switch (DD.kind) {
-                         case "dropoff": {
-                           const {
-                             minute: aD
-                           } = DD, cD = ` ${ED.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                           return [`minute ${aD}`, `${aD} minute`, `${aD} minutes`, `${aD} min`, ...1 === aD ? ["first minute"] : []].some((DD => cD.includes(` ${DD} `)))
+                       function DB(UU) {
+                         return UU.replace(sB, " ")
+                       }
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

#### 1127. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16822-L16830` → after: `L19604-L19610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19604-L19610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19604-L19610) · [Before (L16822-L16830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16822-L16830)

```diff
-                         case "deaths":
-                         case "place": {
-                           const {
-                             square: cD
-                           } = DD;
-                           return (aD = ED, [...aD.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((DD => ({
-                             x: Number(DD[1]),
-                             z: Number(DD[2])
-                           })))).some((DD => DD.x >= cD.x && DD.x < cD.x + JS && DD.z >= cD.z && DD.z < cD.z + JS))
+                         const DU = Math.max(aU, UU.slice(0, pU.start).search(/[^.!?\n]*$/)),
+                           vU = UU.slice(DU, pU.start),
+                           AU = /^(.*)\bby\s+\w+ing\s+(?:the\s+)?[`*_]*$/i.exec(vU);
+                         return null !== AU && sU.push(DB(AU[1])), {
+                           clauses: sU.filter((UU => "" !== UU.trim())),
+                           after: HU,
+                           whole: `${null===AU?"":AU[1]} ${UU.slice(pU.end,hU)}`
```

#### 1128. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16880-L16897` → after: `L19614-L19617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19614-L19617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19614-L19617) · [Before (L16880-L16897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16880-L16897)

```diff
-                     function xA(DD) {
-                       const ED = DD.lastIndexOf(": ");
-                       if (-1 === ED) return DD;
-                       const aD = DD.slice(ED + 2);
-                       return /^-?\d+$/.test(aD) ? `${DD.slice(0,ED)} ${aD}` : /\d/.test(aD) ? aD : DD
-                     }
-                     const iA = /(\d[\d,]*(?:\.\d+)?)(%|\s+(?:in|of every)\s+100\b)?/g,
-                       zA = /\b(?:(are|is|were|was)\s+)?(die|dies|died|dying|(?:get|gets|got|getting)\s+killed|killed|fall|falls|fell|falling)\b(?!\s+(?:deaths?|damage|distance|height)\b)(?:\s+(?:off|down))?(?:\s+(?:to|from|by|into)\s+(?![\d-])(?:the\s+|a\s+)?[\w-]+(?:\s+(?:pits?| … [truncated]
-                       fA = /\b(?:if|whether|when|fewer|less|prevent|avoid|stop|stops|reduce|[a-z]+n['\u2019]t|not|never|without|so|before|until|after they|might|may|could|would|likely|probably|maybe|help|helps|keep|keeps)\b/i,
-                       lA = /\b(?:have|has|had|will|shall|must|can)\s+$/i,
-                       hA = /\b(?:players?|people|they|many|most)\b|\d/i,
-                       YA = /[;:!?(\n]|[.,](?=\s|$)|\s[-\u2013\u2014]\s/g;
- 
-                     function UA(DD, ED) {
-                       let aD = 0;
-                       for (const cD of DD.slice(0, ED).matchAll(YA)) aD = cD.index + cD[0].length;
- ... (2 more removed lines; see GitHub link above)
+                       function AB(UU) {
+                         const pU = new Set(UU.filter((UU => null !== UU)));
+                         return 0 === pU.size ? null : pU.size > 1 ? "both" : [...pU][0]
+                       }
```

#### 1129. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16899-L16915` → after: `L19619-L19657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19619-L19657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19619-L19657) · [Before (L16899-L16915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16899-L16915)

```diff
-                     function pA(DD, ED, aD) {
-                       for (const kD of (0, lk.g)(DD, iA, (0, lk.j)("\\w.,"))) {
-                         const TD = (mD = kD[1], Number(mD.replace(/,/g, ""))),
-                           vD = DD.slice(kD.index + kD[0].length);
-                         if (/^\s*(?:deaths?|plays?|sessions?|times|minutes?|min|seconds?|s)\b/i.test(vD)) continue;
-                         if (void 0 !== kD[2]) {
-                           var cD;
-                           const DD = ED.find((DD => Math.abs(DD.lostShare - TD) <= .6));
-                           if (void 0 !== DD) return DD;
-                           if ((null !== (cD = null === aD || void 0 === aD ? void 0 : aD.shares.get(TD)) && void 0 !== cD ? cD : []).some((DD => {
-                               var ED;
-                               return "players" === DD.noun && !0 === (null === (ED = DD.step) || void 0 === ED ? void 0 : ED.isLost)
-                             }))) return null;
-                           continue
-                         }
-                         const nD = ED.find((DD => TD >= 10 && Math.abs(DD.lost - TD) <= Math.max(1, .03 * DD.lost)));
- ... (1 more removed lines; see GitHub link above)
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
+ ... (23 more added lines; see GitHub link above)
```

#### 1130. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16917-L16926` → after: `L19659-L19660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19659-L19660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19659-L19660) · [Before (L16917-L16926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16917-L16926)

```diff
-                       var mD
-                     }
-                     const gA = /\b(?:checkpoints?|waves?|levels?|stages?|zones?|islands?|rounds?|x\s*[=:]?\s*-?\d)/i,
-                       ZA = /^\s+(?:at|in|on|near|between|around|inside|before)\b/i,
-                       OA = /^[*_]*(?:\s*(?:$|[.,;:!?)\]])|\s+[-\u2013\u2014]\s)/,
-                       dA = /\b(?:numbers?|counts?|totals?)\b/i;
- 
-                     function DP(DD, ED) {
-                       const aD = DD.toLowerCase();
-                       return [ED.from, ED.to].some((ED => {
+ 
+                       function MB(UU, pU, aU) {
```

#### 1131. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16928-L16933` → after: `L19662-L19686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19662-L19686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19662-L19686) · [Before (L16928-L16933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16928-L16933)

```diff
-                         const mD = null === (cD = /(-?\d+)$/.exec(ED)) || void 0 === cD ? void 0 : cD[1];
-                         return (0, lk.g)(aD, new RegExp(`${(0,fk.g)(ED.toLowerCase())}(?![\\w])`), (0, lk.j)("\\w")).length > 0 || void 0 !== mD && void 0 !== cP(DD, mD)
-                       }))
-                     }
-                     const EP = /^(?:about|around|roughly|nearly|almost|approximately|over|under|within|than|only|just)$/i,
-                       aP = /^\s*(?:%|(?:minutes?|mins?|seconds?|secs?|hours?|days?|weeks?|players?|people|sessions?|times?|percent)\b)/i;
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
+                             start: `gives players ${XU} to start with`,
+                             health: `gives ${XU} health`,
+ ... (9 more added lines; see GitHub link above)
```

#### 1132. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16935-L16938` → after: `L19688-L19690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19688-L19690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19688-L19690) · [Before (L16935-L16938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16935-L16938)

```diff
-                     function cP(DD, ED) {
-                       for (const aD of DD.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${ED}(?![\\w]|[.,]\\d)`, "g")))
-                         if (!EP.test(aD[1]) && !aP.test(DD.slice(aD.index + aD[0].length))) return aD[1]
-                     }
+                       function VB(UU) {
+                         return -1 === UU.replace(/\s*\[\[[^\]\n]*\]\]/g, "").search(/[.!?](?=\s+\S)/)
+                       }
```

#### 1133. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16940-L16944` → after: `L19692-L19697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19692-L19697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19692-L19697) · [Before (L16940-L16944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16940-L16944)

```diff
-                     function mP(DD, ED) {
-                       const aD = ED.toLowerCase().split(/\s+/)[0];
-                       if (void 0 !== DD) {
-                         const ED = DD.toLowerCase();
-                         return "were" === ED || "was" === ED ? "past" : "is" === ED ? "singular" : "plural"
+                       function bB(UU, pU, aU) {
+                         var EU;
+                         if (aU.includes("%")) return 100;
+                         if (UU <= 1) return 1;
+                         const cU = null === (EU = /Math\.random\(\)\s*\*\s*(\d+(?:\.\d+)?)\b/.exec(pU)) || void 0 === EU ? void 0 : EU[1];
+                         return void 0 === cU ? null : Number(cU)
```

#### 1134. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16949-L16958` → after: `L19700-L19759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19700-L19759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19700-L19759) · [Before (L16949-L16958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16949-L16958)

```diff
-                     function kP(DD, ED) {
-                       switch (DD) {
-                         case "plural":
-                           return `don't reach ${ED}`;
-                         case "singular":
-                           return `doesn't reach ${ED}`;
-                         case "past":
-                           return `didn't reach ${ED}`;
-                         case "ing":
-                           return `not reaching ${ED}`
+                       function CB(UU, pU) {
+                         if (null === pU || 0 === pU.size) return {
+                           markdown: UU,
+                           turned: [],
+                           dropped: 0
+                         };
+                         const aU = UU => {
+                             let {
+                               verdict: pU,
+                               isTurnable: aU
+                             } = UU;
+                             return "backwards" === pU && aU
+                           },
+                           EU = new Set(UU.split("\n").flatMap((UU => nB(UU, pU).flatMap((UU => aU(UU) ? [UU.change.constant.name] : [])))));
+                         let cU = UU;
+                         const XU = [];
+ ... (44 more added lines; see GitHub link above)
```

#### 1135. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16962-L16971` → after: `L19762-L19763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19762-L19763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19762-L19763) · [Before (L16962-L16971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16962-L16971)

```diff
-                     function TP(DD) {
-                       switch (DD) {
-                         case "plural":
-                           return "stop";
-                         case "singular":
-                           return "stops";
-                         case "past":
-                           return "stopped";
-                         case "ing":
-                           return "stopping"
+                       function rB(UU, pU) {
+                         return UU.slice(UU.slice(0, pU.start).search(/[^.!?\n]*$/), (0, kd.N)(UU, pU.end))
```

#### 1136. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16975-L16981` → after: `L19766-L19768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19766-L19768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19766-L19768) · [Before (L16975-L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16975-L16981)

```diff
-                     function vP(DD, ED) {
-                       var aD, cD;
-                       const mD = null === (aD = /(-?\d+)$/.exec(ED.from)) || void 0 === aD ? void 0 : aD[1],
-                         kD = null === (cD = /(-?\d+)$/.exec(ED.to)) || void 0 === cD ? void 0 : cD[1];
-                       if (void 0 !== mD && void 0 !== kD) {
-                         const ED = cP(DD, mD);
-                         if (void 0 !== ED && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(ED)) return `${ED} ${kD}`
+                       function TB(UU) {
+                         var pU;
+                         return new Set(null !== (pU = UU.toLowerCase().match(/[a-z]{4,}/g)) && void 0 !== pU ? pU : [])
```

#### 1137. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16986-L16991` → after: `L19771-L19777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19771-L19777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19771-L19777) · [Before (L16986-L16991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16986-L16991)

```diff
-                     function nP(DD, ED) {
-                       const aD = DD.slice(0, ED),
-                         cD = Math.max(aD.lastIndexOf(". "), aD.lastIndexOf("! "), aD.lastIndexOf("? ")),
-                         mD = DD.slice(ED).search(/[.!?](?:\s|$)/);
-                       return DD.slice(-1 === cD ? 0 : cD + 2, -1 === mD ? DD.length : ED + mD)
-                     }
+                       function fB(UU, pU) {
+                         const aU = TB(pU);
+                         return UU.sentences.some((UU => {
+                           const pU = [...UU].filter((UU => aU.has(UU)));
+                           return UU.size > 0 && pU.length >= .7 * UU.size
+                         }))
+                       }
```

#### 1138. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16993-L17034` → after: `L19779-L19788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19779-L19788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19779-L19788) · [Before (L16993-L17034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L16993-L17034)

```diff
-                     function sP(DD, ED, aD, cD) {
-                       const mD = function(DD) {
-                         return null !== DD && DD.events.length > 0 && !DD.events.some((DD => (0, LI.m)(DD.eventType)))
-                       }(cD);
-                       if (0 === ED.length && null === aD && !mD) return {
-                         markdown: DD,
-                         repairs: []
-                       };
-                       const kD = [];
-                       let TD = !1;
-                       const vD = DD.split("\n").map((DD => un.test(DD) ? (TD = !TD, DD) : TD || /^\s*#/.test(DD) ? DD : function(DD, ED, aD, cD, mD) {
-                         const kD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => ({
-                           start: DD.index,
-                           end: DD.index + DD[0].length
-                         })));
-                         let TD = "",
- ... (26 more removed lines; see GitHub link above)
+                       function WB(UU) {
+                         let pU = !1,
+                           aU = !1;
+                         return UU.map((UU => {
+                           const EU = ED.test(UU),
+                             cU = pU || EU ? null : pD(UU);
+                           null === cU || !mh(cU.text) && cU.isBold && null === HD(cU.text) || (aU = mh(cU.text));
+                           const XU = pU || EU || aU;
+                           return pU = EU ? !pU : pU, XU
+                         }))
```

#### 1139. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17040-L17079` → after: `L19791-L19829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19791-L19829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19791-L19829) · [Before (L17040-L17079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17040-L17079)

```diff
-                     function yP(DD) {
-                       const ED = [];
-                       for (const aD of DD.matchAll(IP)) {
-                         const cD = DD.slice(aD.index).search(/[.!?](?=\s|\*|_|$)|\n|$/),
-                           mD = aD.index + cD,
-                           kD = DD.slice(aD.index, mD),
-                           TD = nP(DD, aD.index);
-                         if (/\d|\[\[|`/.test(kD) || uP.test(TD)) continue;
-                         const vD = mD + /^[.!?]?[*_]*/.exec(DD.slice(mD))[0].length;
-                         ED.at(-1) !== vD && ED.push(vD)
-                       }
-                       return ED
-                     }
-                     const SP = 12,
-                       CP = new Set(["tick", "onBlockStand"]),
-                       FP = "  ",
- ... (24 more removed lines; see GitHub link above)
+                       function qB(UU, pU) {
+                         const aU = WB(UU),
+                           EU = new Set,
+                           cU = (UU, pU) => {
+                             for (let aU = UU; aU < pU; aU++) EU.add(aU)
+                           },
+                           XU = [],
+                           dU = new Map;
+                         let HU = 0;
+                         for (let DU = 0; DU < UU.length; DU++) {
+                           const dU = KB.exec(UU[DU]);
+                           if (null === dU || aU[DU]) continue;
+                           const sU = !/^\s/.test(UU[DU]),
+                             {
+                               end: hU,
+                               textEnd: vU
+ ... (23 more added lines; see GitHub link above)
```

#### 1140. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17119-L17171` → after: `L19852-L19873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19852-L19873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19852-L19873) · [Before (L17119-L17171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17119-L17171)

```diff
-                     function GP(DD, ED, aD) {
-                       var cD, mD, kD;
-                       let TD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-                       if (null === DD || null === ED || null === aD || void 0 === aD || DD.length > fk.r || "" === DD.trim()) return null;
-                       if (!XF(DD).isBalanced) return null;
-                       const vD = eP.exec(ED);
-                       var nD, sD;
-                       if (null !== vD) return function(DD, ED, aD, cD) {
-                         var mD, kD;
-                         const TD = MP(ED),
-                           vD = cD.constants.filter((DD => void 0 !== DD.at && MP(DD.at.text) === TD)),
-                           nD = [...(null === aD ? vD : vD.filter((DD => DD.name.startsWith(`${aD}.`)))).map((DD => {
-                             let {
-                               at: ED
-                             } = DD;
-                             return ED
- ... (37 more removed lines; see GitHub link above)
+                       function lB(UU, pU, aU, EU) {
+                         if (null === pU) return [];
+                         const cU = [];
+                         for (const {
+                             change: XU,
+                             verdict: dU,
+                             isChecked: HU
+                           }
+                           of nB(UU, pU)) {
+                           const {
+                             constant: pU
+                           } = XU, sU = aU.find((UU => UU.goal.name === pU.name)), hU = void 0 !== sU && "fits" === dU && XU.to > XU.from === sU.turned > sU.from && fB(sU, rB(UU, XU)) && !EU ? "turned" : "backwards" !== dU || HU ? null : "direction";
+                           if (null === hU || cU.some((UU => UU.name === pU.name && UU.kind === hU))) continue;
+                           const DU = MB(pU, XU.key, XU.to > XU.from ? "bigger" : "smaller"),
+                             vU = (0, kd.N)(UU, XU.end);
+                           cU.push({
+ ... (6 more added lines; see GitHub link above)
```

#### 1141. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17173-L17200` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19875) · [Before (L17173-L17200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17173-L17200)

```diff
-                         const TD = AP(kD.split("\n"));
-                         return 0 === TD.length || TD.length > SP ? null : TD
-                       }(DD, uD, null === SD || void 0 === SD ? void 0 : SD.params), FD = new Set([...yD.next, ...[...null !== (mD = aD.messages) && void 0 !== mD ? mD : [], ...null !== (kD = aD.calls) && void 0 !== kD ? kD : []].flatMap((DD => {
-                         let {
-                           where: ED,
-                           line: aD
-                         } = DD;
-                         return void 0 !== aD && ED.split(">").pop().trim() === uD ? [aD] : []
-                       }))].map(MP)), jD = null === CD ? null : CD.filter((DD => DD.startsWith(" ") || /[{}]/.test(DD) || !FD.has(MP(DD))));
-                       if (null === jD || 0 === jD.length) return null;
-                       const VD = Cu(jD.join("\n")),
-                         eD = yD.locals.some((DD => Ku(VD, DD) && !tu(VD, DD))),
-                         bD = function(DD, ED) {
-                           var aD, cD;
-                           return !!CP.has(DD) || [...ED.events, ...null !== (aD = ED.messages) && void 0 !== aD ? aD : [], ...null !== (cD = ED.calls) && void 0 !== cD ? cD : []].some((ED => {
-                             let {
- ... (12 more removed lines; see GitHub link above)
+                         return cU
```

#### 1142. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17202-L17224` → after: `L19877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19877) · [Before (L17202-L17224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17202-L17224)

```diff
-                     }
-                     const tP = /\b(?:void|abyss|out[\s_-]?of[\s_-]?(?:the[\s_-]?)?(?:world|map|bounds))\b/i,
-                       KP = /kill|death|\b(?:die[sd]?|dead|cause)\b|[a-z](?:Die[sd]?|Dead|Cause)\b/i,
-                       HP = /^[-+*/().\d\s_]+$/;
- 
-                     function QP(DD, ED, aD) {
-                       const cD = new RegExp(`["'\`]${(0,fk.g)(ED)}["'\`](?!\\s*[!=]=)`, "i"),
-                         mD = (0, lk.g)(DD, cD, (0, lk.i)(/(?:[!=]=\s*|\bcase\s+)$/i))[0];
-                       if (void 0 === mD) return !1;
-                       const kD = `${DD.slice(0,mD.index)}${DD.slice(mD.index+mD[0].length)}`,
-                         TD = new RegExp(`${(0,fk.g)(aD)}(?![\\w$])`, "g");
-                       return KP.test((0, lk.v)(kD, TD, lk.l, (() => " ")))
-                     }
-                     const rP = /(?:^|[^\w$])(?:args|argv|arguments|parts|words)$|split\([^()]*\)$/;
- 
-                     function qP(DD, ED) {
- ... (7 more removed lines; see GitHub link above)
+                       const RB = 30;
```

#### 1143. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17226-L17238` → after: `L19879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19879) · [Before (L17226-L17238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17226-L17238)

```diff
-                     function BP(DD, ED) {
-                       const aD = function(DD) {
-                         if (null === DD) return null;
-                         const ED = DD.indexOf(": "),
-                           aD = -1 === ED ? "" : DD.slice(ED + 2).trim();
-                         return "" === aD ? null : aD
-                       }(DD);
-                       if (null === ED || void 0 === ED || null === aD) return null;
-                       const cD = RI(ED),
-                         mD = tP.test(aD.replace(/[_-]/g, " ")),
-                         kD = new Map,
-                         TD = new Map;
-                       for (const ID of ED.constants) {
+                       function FB(UU, pU, aU) {
```

#### 1144. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17242` → after: `L19882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19882) · [Before (L17242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17242)

```diff
-                           usedIn: DD
+                           measure: cU
```

#### 1145. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17244-L17300` → after: `L19884-L19905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19884-L19905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19884-L19905) · [Before (L17244-L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17244-L17300)

```diff
-                         void 0 !== DD && !cD.has(ID.name) && HP.test(ID.value) && ((QP(DD, aD, ID.name) || mD && qP(DD, ID.name)) && kD.set(ID.name, ID.value))
-                       }
-                       if (1 !== kD.size) return null;
-                       const [nD, sD] = [...kD][0];
-                       return 1 === TD.get(nD).size ? {
-                         name: nD,
-                         value: sD
-                       } : null
-                     }
- 
-                     function JP(DD, ED) {
-                       const aD = DD.findLastIndex((DD => "string" === typeof DD)),
-                         cD = DD[aD];
-                       if (null === ED || "string" !== typeof cD) return [...DD];
-                       const mD = [{
-                           code: ED.name
- ... (41 more removed lines; see GitHub link above)
+                         if (null === aU || aU <= 0 || "flowStep" !== cU.kind && "progressStep" !== cU.kind) return null;
+                         const XU = "flowStep" === cU.kind ? pU.flowSteps : pU.progressSteps,
+                           dU = XU.find((UU => UU.from === cU.from && UU.to === cU.to));
+                         if (void 0 === dU) return null;
+                         const HU = Math.max(...XU.filter((UU => UU.group === dU.group)).map((UU => UU.fromPlayers))),
+                           sU = "progressStep" === cU.kind,
+                           hU = HU > 0 && (sU || HU > aU) ? Math.min(1, aU / HU) : 1,
+                           DU = dU.fromPlayers * hU,
+                           vU = null !== (EU = UU.goal) && void 0 !== EU ? EU : UU.helped,
+                           AU = DU * (vU - UU.now) / 100;
+                         return DU < RB || AU < 1 ? null : {
+                           from: cU.from,
+                           to: cU.to,
+                           isCode: "flowStep" === cU.kind,
+                           isOrLater: "flowStep" === cU.kind && cU.isOrLater,
+                           now: UU.now,
+ ... (6 more added lines; see GitHub link above)
```

#### 1146. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17316-L17318` → after: `L19908-L19911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19908-L19911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19908-L19911) · [Before (L17316-L17318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17316-L17318)

```diff
-                     function ZP(DD) {
-                       return /\bleader ?boards?\b/i.test(DD)
-                     }
+                       function PB(UU) {
+                         return (UU < 100 ? Math.round(UU) : Number(UU.toPrecision(2))).toLocaleString("en-US")
+                       }
+                       const IB = 3;
```

#### 1147. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17320-L17332` → after: `L19913-L19917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19913-L19917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19913-L19917) · [Before (L17320-L17332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17320-L17332)

```diff
-                     function OP(DD, ED, aD, cD, mD) {
-                       if ("young" !== mD && "medium" !== mD && "advanced" !== mD) return null;
-                       const kD = DD.filter((DD => void 0 === DD.fewPlayers && "steps" !== DD.fact.kind && function(DD, ED) {
-                         const {
-                           fact: aD
-                         } = DD, cD = "values" === aD.kind ? aD.values[0].name : "spot" === aD.kind ? aD.value : "", mD = (0, fk.C)(`${DD.name} ${cD}`).split(" "), kD = (0, fk.C)(DD.eventType).split(" ");
-                         return !mD.some((DD => pP.test(DD))) && !gP.test(kD[0]) && null === (0, bn.f)(DD.eventType, DD.name, ED)
-                       }(DD, ED) && !cD.some((ED => ED.eventType === DD.eventType || YW(ED, DD))))).sort(((DD, ED) => ED.players - DD.players || DD.eventType.localeCompare(ED.eventType)));
-                       for (const TD of kD) {
-                         const DD = hP(TD.eventType, ED);
-                         if (!(null === DD ? hW(TD, aD) || UP(TD.eventType, aD) : ZP(aD))) return {
-                           event: TD,
-                           leaderboardColumn: DD
+                       function ZB(UU) {
+                         const pU = UU.lastIndexOf(": ");
+                         return pU <= 0 ? null : {
+                           type: UU.slice(0, pU),
+                           value: UU.slice(pU + 2)
```

#### 1148. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17339-L17376` → after: `L19921-L19924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19921-L19924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19921-L19924) · [Before (L17339-L17376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17339-L17376)

```diff
-                     function DN(DD, ED, aD) {
-                       const {
-                         event: cD,
-                         leaderboardColumn: mD
-                       } = DD;
-                       if ("young" === ED) {
-                         const DD = function(DD, ED) {
-                           const {
-                             fact: aD
-                           } = DD, cD = {
-                             stat: DD.statKey,
-                             selection: DD.selection
-                           };
-                           if ("count" === aD.kind) return [`${(0,fk.j)(aD.players)} ${ED("players did it so far")} `, cD];
-                           if ("values" === aD.kind) return [`${(aD.isFirstAndLast?aD.values:aD.values.slice(0,dP)).map((DD=>{let{name:aD,players:cD}=DD;return`
-                             $ {
- ... (22 more removed lines; see GitHub link above)
+                       function xB(UU, pU) {
+                         const aU = UU.replace(/`[^`\n]*`/g, " "),
+                           EU = (0, kd.j)(pU).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
+                         return new RegExp(`(?:^|[^\\w-])${EU}(?![\\w-]|\\.\\d)`, "i").test(aU)
```

#### 1149. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17378-L17396` → after: `L19926-L19959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19926-L19959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19926-L19959) · [Before (L17378-L17396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17378-L17396)

```diff
-                       const {
-                         parts: kD
-                       } = UW(cD, ED, aD);
-                       if (null === mD) return {
-                         label: [`${aD("Your")} `, {
-                           code: cD.name
-                         }, ` ${aD("event")}`],
-                         parts: kD
-                       };
-                       const TD = [`${aD("Your")} ${(0,fk.C)(cD.eventType)} ${aD("leaderboard")}`];
-                       if ("count" === cD.fact.kind) {
-                         const DD = Math.round(cD.fact.players).toLocaleString("en-US"),
-                           ED = kD[kD.length - 1];
-                         return {
-                           label: TD,
-                           parts: [`${aD("it counts your")} `, {
- ... (3 more removed lines; see GitHub link above)
+ 
+                       function zB(UU, pU, aU) {
+                         var EU;
+                         const cU = ZB(UU),
+                           XU = ZB(pU);
+                         if (null === cU || null === XU || cU.type !== XU.type) return null;
+                         const dU = UU => /[a-z]/i.test(UU) && /\s\d+$/.test(UU);
+                         return null !== (EU = (/^-?\d+$/.test(cU.value) && /^-?\d+$/.test(XU.value) ? (0, kd.D)(cU.type).filter((UU => UU.length >= IB && !/\d/.test(UU))).map((UU => ({
+                           from: `${UU} ${cU.value}`,
+                           to: `${UU} ${XU.value}`
+                         }))) : dU(cU.value) && dU(XU.value) ? [{
+                           from: cU.value,
+                           to: XU.value
+                         }] : []).find((UU => xB(aU, UU.from) || xB(aU, UU.to)))) && void 0 !== EU ? EU : null
+                       }
+ 
+ ... (18 more added lines; see GitHub link above)
```

#### 1150. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17398-L17402` → after: `L19961-L19963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19961-L19963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19961-L19963) · [Before (L17398-L17402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17398-L17402)

```diff
-                       return {
-                         label: TD,
-                         parts: [`${aD("its")} `, {
-                           code: cD.name
-                         }, ` ${aD("event")}: `, ...kD]
+ 
+                       function LB(UU, pU) {
+                         return `${UU}|${NB(pU)}`
```

#### 1151. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17424-L17426` → after: `L19966-L19969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19966-L19969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19966-L19969) · [Before (L17424-L17426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17424-L17426)

```diff
-                     function FN(DD, ED) {
-                       return -1 !== CN(DD, ED)
-                     }
+                       function GB(UU) {
+                         const pU = UU;
+                         return "number" === typeof(null === pU || void 0 === pU ? void 0 : pU.savedAt) && Array.isArray(pU.steps) && pU.steps.every((UU => Number.isInteger(UU) && UU >= 0))
+                       }
```

#### 1152. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17428-L17432` → after: `L19971-L19974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19971-L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19971-L19974) · [Before (L17428-L17432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17428-L17432)

```diff
-                     function jN(DD) {
-                       const ED = DD[DD.length - 1],
-                         aD = /(?:s|x|ch|sh)$/.test(ED) ? `${ED}es` : /[^aeiou]y$/.test(ED) ? `${ED.slice(0,-1)}ies` : `${ED}s`;
-                       return [...DD.slice(0, -1), aD].join(" ")
-                     }
+                       function SB(UU, pU) {
+                         const aU = UU[pU];
+                         return GB(aU) ? aU.steps : []
+                       }
```

#### 1153. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17434-L17438` → after: `L19976-L19989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19976-L19989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19976-L19989) · [Before (L17434-L17438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17434-L17438)

```diff
-                     function VN(DD, ED) {
-                       const aD = ED ? DD / 1e3 : DD,
-                         cD = Math.round(100 * aD) / 100;
-                       return Math.abs(cD - aD) < 1e-9 && aD > 0 ? cD : null
-                     }
+                       function iB(UU, pU, aU, EU) {
+                         const cU = Object.entries(UU).filter((UU => {
+                             let [aU, EU] = UU;
+                             return aU !== pU && GB(EU)
+                           })),
+                           XU = [...new Set(aU)].sort(((UU, pU) => UU - pU));
+                         return cU.push([pU, {
+                           steps: XU,
+                           savedAt: EU
+                         }]), cU.sort(((UU, pU) => {
+                           let [, aU] = UU, [, EU] = pU;
+                           return EU.savedAt - aU.savedAt
+                         })), Object.fromEntries(cU.slice(0, YB))
+                       }
```

#### 1154. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17440-L17443` → after: `L19991-L19994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19991-L19994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19991-L19994) · [Before (L17440-L17443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17440-L17443)

```diff
-                     function eN(DD, ED) {
-                       const aD = Math.round(DD * 10 ** ED) / 10 ** ED;
-                       return Math.abs(aD - DD) < 1e-9 ? String(aD) : `about ${aD}`
-                     }
+                       function jB() {
+                         const UU = Gh.g.getItem(uB);
+                         return "object" === typeof UU && null !== UU ? UU : {}
+                       }
```

#### 1155. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17445-L17449` → after: `L19996-L20006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R19996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L19996-L20006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L19996-L20006) · [Before (L17445-L17449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17445-L17449)

```diff
-                     function bN(DD, ED) {
-                       const aD = 0 === Math.round(DD) || 0 === Math.round(ED) ? 1 : 0,
-                         cD = [eN(DD, aD), eN(ED, aD)];
-                       return [DD, ED].some((DD => 0 === Math.round(DD * 10 ** aD))) || cD[0] === cD[1] ? null : cD
-                     }
+                       function eB(UU, pU) {
+                         Gh.g.setItem(uB, iB(jB(), UU, pU, Date.now()))
+                       }
+                       const QB = /\b(?:remove|delete|replac\w*|instead|swap\w*|take (?:it |that |this )?out|get rid|erase|rid of)\b/i,
+                         tB = /\b(?:message|messages|welcome|greeting|text|chat|intro|says?|saying|tells?|telling|announce\w*|words?)\b/i,
+                         JB = /^(?:[A-Za-z_$][\w$]*\.)*([A-Za-z_$][\w$]*)\s*\(.*\)\s*;?$/,
+                         yB = /^(?:if|else|return|await|case|for|while|const|let|var|function)\b/,
+                         kB = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`([^`]*)`/g,
+                         oB = 3,
+                         gB = 6,
+                         mB = [new Set(["sendMessage", "broadcastMessage", "sendFlyingMiddleMessage", "sendTopRightHelper", "sendMessageToTeam"]), new Set(["giveItem", "setItemSlot", "clearInventory", "removeItemName", "setItemAmount", "giveStandardKit"]), new Set(["applyEffect",  … [truncated]
```

#### 1156. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17451-L17454` → after: `L20008-L20010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20008-L20010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20008-L20010) · [Before (L17451-L17454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17451-L17454)

```diff
-                     function WN(DD) {
-                       if (DD.some((DD => vN.has(DD)))) return "ms";
-                       return DD.some((DD => nN.has(DD))) ? "s" : null
-                     }
+                       function wB(UU) {
+                         return new Set([...UU.matchAll(/([A-Za-z_$][\w$]*)\s*\(/g)].map((UU => UU[1])))
+                       }
```

#### 1157. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17456-L17611` → after: `L20012-L20021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20012-L20021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20012-L20021) · [Before (L17456-L17611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17456-L17611)

```diff
-                     function wN(DD) {
-                       if (null === DD || void 0 === DD) return null;
-                       const ED = function(DD) {
-                           return DD.constants.flatMap((DD => {
-                             const ED = DD.value.trim();
-                             return /^-?\d+(?:\.\d+)?$/.test(ED) && void 0 !== DD.usedIn ? [{
-                               name: DD.name,
-                               value: Number(ED),
-                               usedIn: DD.usedIn
-                             }] : []
-                           }))
-                         }(DD),
-                         aD = [new Map, new Map, new Map];
-                       ! function(DD, ED) {
-                         const aD = new Map;
-                         for (const kD of DD) {
- ... (140 more removed lines; see GitHub link above)
+                       function OB(UU) {
+                         return ` ${UU.toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()} `
+                       }
+ 
+                       function Uu(UU) {
+                         return [...UU.matchAll(kB)].flatMap((UU => {
+                           var pU, aU, EU;
+                           const cU = OB((null !== (pU = null !== (aU = null !== (EU = UU[1]) && void 0 !== EU ? EU : UU[2]) && void 0 !== aU ? aU : UU[3]) && void 0 !== pU ? pU : "").replace(/\$\{[^}]*\}/g, " ")).trim().split(" ").slice(0, oB).join(" ");
+                           return /\p{L}{2}/u.test(cU) && cU.length >= gB ? [` ${cU} `] : []
+                         }))
```

#### 1158. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17617-L17621` → after: `L20024-L20025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20024-L20025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20024-L20025) · [Before (L17617-L17621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17617-L17621)

```diff
-                     function AN(DD, ED) {
-                       let aD = ED;
-                       for (const cD of ["`", "**", "__"]) {
-                         const ED = DD.slice(0, aD).split(cD).length % 2 === 0 ? DD.indexOf(cD, aD) : -1;
-                         aD = -1 === ED ? aD : ED + cD.length
+                       function pu(UU, pU) {
+                         return pU.constants.some((pU => void 0 !== pU.at && pU.at.source === UU.source && pU.at.line === UU.line))
```

#### 1159. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17626-L17634` → after: `L20028-L20031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20028-L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20028-L20031) · [Before (L17626-L17634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17626-L17634)

```diff
-                     function PN(DD, ED) {
-                       var aD, cD;
-                       const mD = Math.max(ED, null !== (aD = null === (cD = MN.exec(DD)) || void 0 === cD ? void 0 : cD[0].length) && void 0 !== aD ? aD : 0),
-                         kD = DD.slice(mD),
-                         TD = /[.!?;]([*_`]+)?(?=\s|$)|\s*\[\[|\s+-\s|\s+\u2014\s/.exec(kD);
-                       return AN(DD, mD + (null === TD ? kD.trimEnd().length : void 0 === TD[1] ? TD.index : TD.index + TD[0].length))
-                     }
-                     const NN = 16,
-                       GN = 80;
+                       function au(UU, pU) {
+                         var aU;
+                         return (null !== (aU = pU.messages) && void 0 !== aU ? aU : []).some((pU => void 0 !== pU.at && pU.at.source === UU.source && pU.at.line === UU.line))
+                       }
```

#### 1160. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17636-L17640` → after: `L20033-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20033-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20033-L20036) · [Before (L17636-L17640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17636-L17640)

```diff
-                     function tN(DD, ED) {
-                       let aD = 0;
-                       for (let cD = DD.indexOf(ED); - 1 !== cD; cD = DD.indexOf(ED, cD + 1)) aD++;
-                       return aD
-                     }
+                       function Eu(UU, pU) {
+                         var aU, EU;
+                         return [...null !== (aU = pU.messages) && void 0 !== aU ? aU : [], ...null !== (EU = pU.calls) && void 0 !== EU ? EU : []].some((pU => void 0 !== pU.at && pU.at.source === UU.source && pU.at.line === UU.line))
+                       }
```

#### 1161. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17642-L17655` → after: `L20038-L20044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20038-L20044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20038-L20044) · [Before (L17642-L17655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17642-L17655)

```diff
-                     function KN(DD, ED, aD, cD) {
-                       for (let mD = cD - 1; mD >= aD; mD--)
-                         if ("prose" === ED[mD] && mj.test(DD[mD])) {
-                           const {
-                             end: ED
-                           } = Sj(DD, mD);
-                           return ED > cD ? [mD, ED] : null
-                         } return null
-                     }
-                     const HN = /-?\d[\d,]*(?:\.\d+)?`?(\s?%|\s*[a-z]+)/gi,
-                       QN = {
-                         ms: new Set(["ms", "millisecond", "milliseconds"]),
-                         s: new Set(["s", "sec", "secs", "second", "seconds"])
-                       };
+                       function cu(UU, pU, aU, EU) {
+                         const cU = UU.replace(/\s+/g, " ").toLowerCase();
+                         if (QB.test(cU) || EU && tB.test(cU)) return !0;
+                         if ((0, od.e)(cU, new RegExp(String.raw`${aU.replace(/\$/g,"\\$")}(?![\w$])`, "i"), (0, od.l)("\\w$")).length > 0) return !0;
+                         const XU = OB(UU);
+                         return Uu(pU).some((UU => XU.includes(UU)))
+                       }
```

#### 1162. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17657-L17730` → after: `L20046-L20061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20046-L20061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20046-L20061) · [Before (L17657-L17730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17657-L17730)

```diff
-                     function rN(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                       const cD = [],
-                         mD = new Set,
-                         kD = DD.join("\n"),
-                         TD = (DD, ED) => !mD.has(`${DD.constant.name} ${DD.to}`) && DD.from === DD.constant.value && function(DD, ED) {
-                           const aD = WN((0, fk.t)(DD.constant.name));
-                           return (0, lk.g)(ED.slice(DD.start, DD.end), HN, lk.l).every((DD => {
-                             const ED = DD[1].trim().toLowerCase();
-                             return !Ps(ED) || null !== aD && QN[aD].has(ED)
-                           }))
-                         }(DD, ED) && cD.length < EN,
-                         vD = (DD, ED, aD, TD) => {
-                           mD.add(`${DD.constant.name} ${DD.to}`);
-                           const vD = TD ? null : DD.constant.explain(DD.from, DD.to),
-                             nD = null === vD ? null : function(DD, ED, aD) {
- ... (58 more removed lines; see GitHub link above)
+                       function Xu(UU, pU, aU) {
+                         var EU;
+                         if (null === UU || "replace" !== UU.kind || null === aU || void 0 === aU) return UU;
+                         const cU = OI(UU.at.text),
+                           XU = null === (EU = JB.exec(cU)) || void 0 === EU ? void 0 : EU[1];
+                         if (void 0 === XU || yB.test(cU) || pu(UU.at, aU) || !Eu(UU.at, aU)) return UU;
+                         const dU = UU.added.join("\n"),
+                           HU = UU.added.some((UU => OI(UU) === cU)),
+                           sU = mB.find((UU => UU.has(XU))),
+                           hU = void 0 !== sU && [...wB(dU)].some((UU => sU.has(UU))),
+                           DU = OB(dU),
+                           vU = Uu(cU).some((UU => DU.includes(UU)));
+                         return wB(dU).has(XU) || HU || hU || vU || cu(pU, cU, XU, au(UU.at, aU)) ? UU : {
+                           kind: "after",
+                           at: UU.at,
+                           added: UU.added
```

#### 1163. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17732-L17734` → after: `L20063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20063) · [Before (L17732-L17734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17732-L17734)

```diff
-                       })), cD
-                     }
-                     const qN = /\*\*|\s*(?:->|\u2192|=>)\s*/g;
+                       }
```

#### 1164. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17736-L17744` → after: `L20065-L20067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20065-L20067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20065-L20067) · [Before (L17736-L17744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17736-L17744)

```diff
-                     function BN(DD) {
-                       let ED = "";
-                       const aD = [];
-                       let cD = 0;
-                       for (const mD of [...DD.matchAll(qN), null]) {
-                         const kD = null === mD ? DD.length : mD.index;
-                         ED += DD.slice(cD, kD);
-                         for (let DD = cD; DD < kD; DD++) aD.push(DD + 1);
-                         null !== mD && "**" !== mD[0] && (ED += "\u2192", aD.push(mD.index + mD[0].length)), cD = null === mD ? DD.length : mD.index + mD[0].length
+                       function du(UU) {
+                         const pU = /\b(r)eplace the line\s+(`[^`]+`)\s+with\s+/i;
+                         return pU.test(UU) ? UU.replace(pU, ((UU, pU, aU) => `${"R"===pU?"A":"a"}fter the line ${aU}, add `)) : UU.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((UU, pU, aU) => `${"R"===pU?"A":"a"}dd it after the line ${aU}`))
```

#### 1165. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17746-L17748` → after: `L20069-L20071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20069-L20071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20069-L20071) · [Before (L17746-L17748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17746-L17748)

```diff
-                       return {
-                         plain: ED,
-                         ends: aD
+ 
+                       function Hu(UU) {
+                         return "young" === UU
```

#### 1166. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17750` → after: `L20073-L20094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20073-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20073-L20094) · [Before (L17750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17750)

```diff
-                     }
+                       const su = {
+                           currentPlayers: "Players on now",
+                           playersOverTime: "Players on each day",
+                           ranks: "Your rank",
+                           rankingMetrics: "Your last few days",
+                           historicalMetrics: "Day by day",
+                           totalPlays: "Plays each day",
+                           averageSessionLength: "How long a game lasts",
+                           sessionsPerPlayer: "Who comes back",
+                           sessionDropoff: "When players leave",
+                           playersStillPlaying: "Who keeps playing",
+                           eventsPerGame: "How often it happens",
+                           playersPerEvent: "How many did it",
+                           eventFlow: "Who gets how far",
+                           eventValues: "Your game's numbers",
+                           heatmap: "Where players go"
+ ... (6 more added lines; see GitHub link above)
```

#### 1167. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17752-L17794` → after: `L20096-L20099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20096-L20099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20096-L20099) · [Before (L17752-L17794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17752-L17794)

```diff
-                     function JN(DD, ED) {
-                       let aD = null;
-                       return ED.flatMap((ED => {
-                         const cD = DD.indexOf(ED.anchor);
-                         if (-1 !== cD) return [{
-                           at: cD + ED.anchor.length,
-                           note: ED
-                         }];
-                         const {
-                           plain: mD,
-                           ends: kD
-                         } = aD ??= BN(DD), TD = BN(ED.anchor).plain, vD = "" === TD ? -1 : mD.indexOf(TD);
-                         return -1 === vD ? [] : [{
-                           at: AN(DD, kD[vD + TD.length - 1]),
-                           note: ED
-                         }]
- ... (27 more removed lines; see GitHub link above)
+                       function Mu(UU) {
+                         return 0 === UU.index || /^[.!?]\s$/.test(UU.input.slice(Math.max(0, UU.index - 2), UU.index))
+                       }
+                       const Ku = /[,;:\u2014(]|\s-\s|\.(?=[*_]*(?:\s|$))|(?=[*_]+$)|$/g;
```

#### 1168. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17796-L17802` → after: `L20101-L20110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20101-L20110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20101-L20110) · [Before (L17796-L17802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17796-L17802)

```diff
-                     function kG(DD) {
-                       const ED = DD.replace(oN, (DD => DD.replace(/[.!?]/g, " "))),
-                         aD = [];
-                       let cD = 0;
-                       for (const TD of ED.matchAll(LN)) {
-                         var mD, kD;
-                         aD.push(DD.slice(cD, TD.index + (null !== (mD = null === (kD = TD[1]) || void 0 === kD ? void 0 : kD.length) && void 0 !== mD ? mD : 0))), cD = TD.index + TD[0].length
+                       function Vu(UU, pU) {
+                         const aU = UU.lastIndexOf("(", pU),
+                           EU = UU.indexOf(")", pU);
+                         if (-1 === aU || -1 === EU || UU.slice(aU + 1, pU).includes(")") || UU.slice(pU, EU).includes("(")) return null;
+                         let cU = aU;
+                         for (; cU > 0 && " " === UU[cU - 1];) cU--;
+                         return {
+                           start: cU,
+                           end: EU + 1
+                         }
```

#### 1169. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17807-L17809` → after: `L20113-L20115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20113-L20115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20113-L20115) · [Before (L17807-L17809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17807-L17809)

```diff
-                     function TG(DD) {
-                       return Number(DD.replace(/\u2212/g, "-").replace(/[,_]/g, ""))
-                     }
+                       function bu(UU, pU) {
+                         return Ku.lastIndex = pU, Ku.exec(UU).index
+                       }
```

#### 1170. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17811-L17841` → after: `L20117-L20126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20117-L20126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20117-L20126) · [Before (L17811-L17841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17811-L17841)

```diff
-                     function vG(DD) {
-                       const ED = DD.trim();
-                       if (!EG.test(ED)) return null;
-                       const [aD, ...cD] = ED.split(/\s*(?=[*/])/);
-                       return cD.reduce(((DD, ED) => {
-                         const aD = TG(ED.slice(1).trim());
-                         return ED.startsWith("*") ? DD * aD : DD / aD
-                       }), TG(aD))
-                     }
-                     const nG = {
-                       ms: .001,
-                       millisecond: .001,
-                       milliseconds: .001,
-                       sec: 1,
-                       secs: 1,
-                       second: 1,
- ... (15 more removed lines; see GitHub link above)
+                       function Cu(UU, pU, aU) {
+                         const EU = UU.slice(aU, pU),
+                           cU = Math.max(EU.lastIndexOf(","), EU.lastIndexOf("\u2014"));
+                         if (-1 === cU) return null;
+                         const XU = aU + cU;
+                         return Du.test(UU.slice(XU + 1)) ? {
+                           start: XU,
+                           end: bu(UU, pU)
+                         } : null
+                       }
```

#### 1171. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17843-L17850` → after: `L20128-L20138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20128-L20138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20128-L20138) · [Before (L17843-L17850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17843-L17850)

```diff
-                     function IG(DD) {
-                       const ED = DD.constant.value;
-                       if (null === ED || 0 === ED || 0 === DD.from) return null;
-                       const aD = cG.filter((aD => Math.abs(DD.from * aD - ED) <= 1e-9 * Math.abs(ED)));
-                       return 1 === aD.length ? aD[0] : null
-                     }
-                     const uG = new WeakMap,
-                       yG = Object.keys(nG).map((DD => `[${DD[0]}${DD[0].toUpperCase()}]${DD.slice(1)}`)).join("|");
+                       function ru(UU, pU, aU) {
+                         const EU = [...UU.slice(aU, pU).matchAll(vu)],
+                           cU = EU[EU.length - 1];
+                         if (void 0 === cU) return null;
+                         const XU = aU + cU.index,
+                           dU = bu(UU, pU);
+                         return !/^(?:\.|[*_]*$)/.test(UU.slice(dU)) || /[,;:\u2014(]/.test(UU.slice(XU, pU)) || Au.test(UU.slice(0, XU)) ? null : {
+                           start: XU,
+                           end: dU
+                         }
+                       }
```

#### 1172. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17852-L17886` → after: `L20140-L20146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20140-L20146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20140-L20146) · [Before (L17852-L17886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17852-L17886)

```diff
-                     function SG(DD, ED) {
-                       const aD = Us(DD, ED).flatMap((ED => /^\s*[*/]\s*\d/.test(DD.slice(ED.end)) ? [] : [{
-                           ...ED,
-                           factor: IG(ED)
-                         }])),
-                         cD = function(DD) {
-                           if (!uG.has(DD)) {
-                             const ED = [...DD].filter((DD => {
-                                 let [, ED] = DD;
-                                 return null !== ED.secondsPerUnit
-                               })).map((DD => {
-                                 let [ED] = DD;
-                                 return (0, fk.g)(ED)
-                               })).sort(((DD, ED) => ED.length - DD.length)),
-                               aD = `(${ED.join("|")})(?![\\w$])(?:(?![.!?;]\\s)[^\\d\\n]){0,40}?\\bto\\s+[*_\`]*(\\d[\\d,_]*(?:\\.\\d+)?)[*_\`]*\\s+(${yG})\\b`;
-                             uG.set(DD, 0 === ED.length ? null : new RegExp(aD, "g"))
- ... (19 more removed lines; see GitHub link above)
+                       function Tu(UU, pU) {
+                         for (const aU of (0, od.e)(UU, nu, Mu))
+                           if (aU.index <= pU && pU < aU.index + aU[0].length) return {
+                             start: aU.index,
+                             end: aU.index + aU[0].length
+                           };
+                         return null
```

#### 1173. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17891-L17896` → after: `L20149-L20150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20149-L20150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20149-L20150) · [Before (L17891-L17896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17891-L17896)

```diff
-                     function CG(DD, ED) {
-                       const aD = ED.start + ED.key.length,
-                         cD = [...DD.slice(aD, ED.end).matchAll(aG)].at(-1);
-                       return void 0 === cD ? null : {
-                         at: aD + cD.index,
-                         written: cD[0]
+                       function fu(UU, pU) {
+                         return "" === pU || /^\s*[.,;:!?)\u2014*_]/.test(pU) ? UU.trimEnd() + pU.trimStart() : `${UU.trimEnd()} ${pU.trimStart()}`
```

#### 1174. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17900-L17904` → after: `L20153-L20182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20153-L20182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20153-L20182) · [Before (L17900-L17904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17900-L17904)

```diff
-                     function FG(DD, ED) {
-                       var aD;
-                       if (!xN.test(DD) || !iN.test(DD)) return null;
-                       const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.messages) && void 0 !== aD ? aD : [];
-                       for (const TD of DD.matchAll(oN)) {
+                       function Wu(UU) {
+                         let pU = UU;
+                         for (;;) {
+                           var aU, EU, cU;
+                           const XU = [...pU.matchAll(hu)];
+                           if (XU.length < 2) return pU;
+                           const dU = XU[0].index + XU[0][0].length,
+                             HU = XU[1].index,
+                             sU = null !== (aU = null !== (EU = null !== (cU = Vu(pU, HU)) && void 0 !== cU ? cU : Tu(pU, HU)) && void 0 !== EU ? EU : Cu(pU, HU, dU)) && void 0 !== aU ? aU : ru(pU, HU, dU);
+                           if (null === sU || sU.start < dU) return UU;
+                           const hU = pU.slice(0, sU.start),
+                             DU = pU.slice(sU.end),
+                             vU = [...pU.slice(sU.start, sU.end).matchAll(new RegExp(Fu.source, "g"))].map((UU => {
+                               let [pU] = UU;
+                               return pU
+                             })).filter((UU => !hU.includes(UU) && !DU.includes(UU)));
+ ... (14 more added lines; see GitHub link above)
```

#### 1175. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17906-L17915` → after: `L20184-L20193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20184-L20193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20184-L20193) · [Before (L17906-L17915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17906-L17915)

```diff
-                         const ED = mG(null !== (mD = TD[1]) && void 0 !== mD ? mD : TD[2]),
-                           aD = cD.find((DD => {
-                             let {
-                               text: aD
-                             } = DD;
-                             const cD = mG(aD.replace(/\u2026/g, " "));
-                             return ED.length >= 6 && cD.length >= 6 && (cD.includes(ED) || ED.includes(cD))
-                           }));
-                         if (void 0 !== aD) return `message:${mG(aD.text)}`;
-                         if (/^\s*(?:message|text)\b/i.test(DD.slice(TD.index + TD[0].length))) return `message:${ED}`
+                         const aU = (0, bC.D)(UU).find((UU => "paragraph" === UU.kind || "list" === UU.kind && UU.items.length > 0)),
+                           EU = (void 0 === aU ? "" : "list" === aU.kind ? aU.items[0].text : "paragraph" === aU.kind ? aU.text : "").replace(lu, "").trim();
+                         if ("" === EU) return null;
+                         const cU = Ru.exec(EU),
+                           XU = null === cU ? EU : EU.slice(0, cU.index + 1),
+                           dU = null !== (pU = Fu.exec(XU)) && void 0 !== pU ? pU : Fu.exec(EU.slice(XU.length)),
+                           HU = Wu(XU.replace(Pu, "").replace(new RegExp(`\\s*${Fu.source}`, "g"), "").trim()),
+                           sU = /[.!?]$/.test(HU) ? HU.slice(-1) : "",
+                           hU = null === dU ? HU : `${HU.slice(0,HU.length-sU.length)} ${dU[0]}${sU}`;
+                         return `${hU.charAt(0).toUpperCase()}${hU.slice(1)}`
```

#### 1176. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17928-L17931` → after: `L20196-L20206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20196-L20206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20196-L20206) · [Before (L17928-L17931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17928-L17931)

```diff
-                     function VG(DD, ED) {
-                       const aD = `(?:(?!(?:${jG})\\b)[\\w'-]+:?\\s+){0,4}?`;
-                       return new RegExp(`(?:${fN.source})\\s+${aD}[\`*_]*${ED.replace(/[.$]/g,"\\$&")}(?![\\w$])`, "i").test(DD)
-                     }
+                       function Zu(UU) {
+                         const pU = UU.findIndex((UU => "paragraph" === UU.kind || "list" === UU.kind && UU.items.length > 0)),
+                           aU = UU[pU];
+                         if (void 0 === aU) return [...UU];
+                         const EU = "list" === aU.kind ? aU.items.slice(1) : [],
+                           cU = "list" === aU.kind && EU.length > 0 ? [{
+                             ...aU,
+                             items: EU
+                           }] : [];
+                         return [...UU.slice(0, pU), ...cU, ...UU.slice(pU + 1)]
+                       }
```

#### 1177. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17933-L17938` → after: `L20208-L20212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20208-L20212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20208-L20212) · [Before (L17933-L17938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17933-L17938)

```diff
-                     function eG(DD, ED, aD, cD, mD) {
-                       const kD = new Map,
-                         TD = new Set,
-                         vD = (DD, ED) => {
-                           var aD;
-                           null === ED && kD.has(DD) || kD.set(DD, null !== (aD = null !== ED && void 0 !== ED ? ED : kD.get(DD)) && void 0 !== aD ? aD : null)
+                       function xu(UU) {
+                         const pU = UU.findIndex((UU => "list" === UU.kind && UU.items.length > 0));
+                         if (-1 === pU) return {
+                           first: UU.slice(0, 1),
+                           rest: UU.slice(1)
```

#### 1178. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17940-L17944` → after: `L20214-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20214-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20214-L20224) · [Before (L17940-L17944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17940-L17944)

```diff
-                       for (const ID of kG(DD)) {
-                         if (ON.test(ID)) continue;
-                         for (const ED of SG(ID, mD)) {
-                           const DD = ED.factor;
-                           vD(`constant:${ED.constant.name}`, null === DD ? null : ED.to * DD)
+                         const aU = UU[pU],
+                           EU = aU.items.slice(1);
+                         return {
+                           first: [{
+                             ...aU,
+                             items: aU.items.slice(0, 1)
+                           }],
+                           rest: [...UU.slice(0, pU), ...0 === EU.length ? [] : [{
+                             ...aU,
+                             items: EU
+                           }], ...UU.slice(pU + 1)]
```

#### 1179. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17950-L17958` → after: `L20227-L20236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20227-L20236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20227-L20236) · [Before (L17950-L17958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17950-L17958)

```diff
-                       const nD = [...DD.matchAll(/`([^`\n]+)`/g)].map((DD => DD[1]));
-                       for (const ID of [...ED.split("\n"), ...nD]) {
-                         var sD;
-                         const aD = ID.length > 200 ? null : DG.exec(ID),
-                           mD = null === aD ? void 0 : cD.get(aD[1]),
-                           vD = null === aD ? null : vG(aD[2]),
-                           nD = void 0 === mD || aD[1].includes(".") || null === (sD = (0, ts.k)(mD.name)) || void 0 === sD ? void 0 : sD.object,
-                           uD = void 0 === nD || `${DD}\n${ED}`.includes(nD.split(".").pop());
-                         void 0 !== mD && null !== vD && mD.value !== vD && uD && (kD.set(`constant:${mD.name}`, vD), TD.add(`constant:${mD.name}`))
+                       const zu = /"([^"\n]+)"|\u201c([^\u201d\n]+)\u201d/g,
+                         Bu = /(\b(?:red|orange|yellow|gold|green|lime|aqua|cyan|blue|purple|pink|magenta|white|black|gray|grey|brown|dark ?red|dark ?green|dark ?blue|light ?blue)|#[0-9a-f]{3,8})\b/gi,
+                         uu = /^[\s*_]*(?:(?:then|and|also)\s+)?(?:write|set|make|use|keep|give|type|choose|pick|colou?r)\b/i,
+                         Yu = /\b(?:sign|block|blocks|spawn|teleport|place|move|world|map|editor|build|torch|torches)\b/i,
+                         Nu = /\b(?:add|send|change|show|put|paste|make|write|give|update)\b/i,
+                         Lu = /\b(?:message|text|line|tip|hint|chat|sendMessage|says?)\b/i,
+                         Gu = /[.!?]["\u201d')\]*_]*$/;
+ 
+                       function Su(UU) {
+                         return (0, od.e)(UU, Bu, (UU => !UU[0].startsWith("#") || !(0, od.c)(UU, "\\w#"))).map((UU => UU[1].toLowerCase()))
```

#### 1180. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17960-L17962` → after: `L20238-L20249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20238-L20249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20238-L20249) · [Before (L17960-L17962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17960-L17962)

```diff
-                       return {
-                         keys: kD,
-                         codeKeys: TD
+ 
+                       function iu(UU, pU) {
+                         const aU = UU.text.replace(zu, " ");
+                         if (UU.children.length > 0 || !uu.test(UU.text) || Yu.test(aU) || UU.text.includes("[[")) return !1;
+                         const EU = [...UU.text.matchAll(zu)].map((UU => {
+                           var pU;
+                           return null !== (pU = UU[1]) && void 0 !== pU ? pU : UU[2]
+                         }));
+                         const cU = Su(aU);
+                         if (0 === EU.length && 0 === cU.length) return !1;
+                         const XU = pU.toLowerCase();
+                         return EU.every((UU => pU.includes(UU) || XU.includes(`"${UU.toLowerCase()}"`))) && cU.every((UU => XU.includes(`"${UU}"`) || XU.includes(`'${UU}'`)))
```

#### 1181. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17975-L17988` → after: `L20252-L20254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20252-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20252-L20254) · [Before (L17975-L17988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17975-L17988)

```diff
-                     function MG(DD, ED) {
-                       let aD = Sj(DD, ED).end;
-                       for (;;) {
-                         let ED = aD;
-                         for (; ED < DD.length && "" === DD[ED].trim();) ED++;
-                         if (ED >= DD.length || !/^\s+\S/.test(DD[ED])) break;
-                         aD = un.test(DD[ED]) ? wG(DD, ED) : ED + 1
-                       }
-                       let cD = aD;
-                       for (; cD < DD.length && "" === DD[cD].trim();) cD++;
-                       if (cD >= DD.length || !un.test(DD[cD]) || cD - aD > 1) return aD;
-                       for (aD = wG(DD, cD); aD < DD.length && "" !== DD[aD].trim() && !RN.test(DD[aD]) && !un.test(DD[aD]) && null === sn(DD[aD]);) aD++;
-                       return aD + 1 < DD.length && "" === DD[aD].trim() && WG.test(DD[aD + 1]) && (aD += 2), aD
-                     }
+                       function ju(UU, pU) {
+                         return Nu.test(UU.text) && Lu.test(UU.text) && !iu(UU, pU)
+                       }
```

#### 1182. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L17990-L18021` → after: `L20256-L20258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20256-L20258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20256-L20258) · [Before (L17990-L18021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L17990-L18021)

```diff
-                     function AG(DD, ED, aD, cD, mD, kD) {
-                       const TD = [];
-                       let vD = 0;
-                       if (aD) {
-                         const ED = DD.findIndex((DD => {
-                             const ED = sn(DD);
-                             return null !== ED && kn(ED.text)
-                           })),
-                           aD = function(DD, ED) {
-                             let aD = !1,
-                               cD = !1;
-                             for (let mD = ED + 1; mD < DD.length;) {
-                               const ED = DD[mD];
-                               if (un.test(ED)) mD = wG(DD, mD);
-                               else {
-                                 if (null !== sn(ED) && !/^\s*[-*+]\s/.test(ED)) return mD;
- ... (16 more removed lines; see GitHub link above)
+                       function eu(UU, pU) {
+                         const aU = UU.trimEnd();
+                         return `${Gu.test(aU)?aU:`${aU}.`} ${pU.trimStart()}`
```

#### 1183. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18023-L18033` → after: `L20260-L20301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20260-L20301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20260-L20301) · [Before (L18023-L18033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18023-L18033)

```diff
-                       for (; vD < DD.length;) {
-                         const ED = DD[vD];
-                         if (un.test(ED)) vD = wG(DD, vD);
-                         else if (aD ? XN.test(ED) : RN.test(ED)) {
-                           const ED = MG(DD, vD);
-                           TD.push({
-                             start: vD,
-                             end: ED,
-                             isCard: !1
-                           }), vD = ED
-                         } else vD++
+ 
+                       function Qu(UU) {
+                         const pU = UU.code,
+                           aU = new Map;
+                         if (null === pU || "" === pU.trim()) return {
+                           nextChange: UU,
+                           origins: aU
+                         };
+                         let EU = !1;
+                         const cU = UU.blocks.map((UU => {
+                           if ("list" !== UU.kind) return UU;
+                           const cU = [];
+                           let XU = null;
+                           for (const dU of UU.items)
+                             if (null !== XU && iu(dU, pU)) {
+                               const UU = {
+ ... (26 more added lines; see GitHub link above)
```

#### 1184. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18035-L18040` → after: `L20303-L20333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20303-L20333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20303-L20333) · [Before (L18035-L18040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18035-L18040)

```diff
-                       return TD.map((aD => {
-                         let {
-                           start: TD,
-                           end: vD,
-                           isCard: nD
-                         } = aD;
+ 
+                       function tu(UU, pU) {
+                         const aU = UU.steps[UU.steps.length - 1];
+                         if (void 0 === aU || UU.steps.length < 2 || aU.children.length > 0 || !pU(aU.text)) return null;
+                         const EU = UU.blocks.flatMap((UU => {
+                           if ("list" !== UU.kind || !UU.items.includes(aU)) return [UU];
+                           const pU = UU.items.filter((UU => UU !== aU));
+                           return 0 === pU.length ? [] : [{
+                             ...UU,
+                             items: pU
+                           }]
+                         }));
+                         return {
+                           nextChange: {
+                             ...UU,
+                             blocks: EU,
+ ... (15 more added lines; see GitHub link above)
```

#### 1185. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18042-L18048` → after: `L20335-L20364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20335-L20364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20335-L20364) · [Before (L18042-L18048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18042-L18048)

```diff
-                           prose: sD,
-                           code: ID
-                         } = function(DD) {
-                           const ED = [],
-                             aD = [];
-                           let cD = !1;
-                           for (const mD of DD) un.test(mD) ? cD = !cD : cD ? aD.push(mD) : ED.push(mD);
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
+                         gu = 6,
+                         mu = /\bx\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*(-?\d+))?\s*(?:,|and)?\s*(?:y\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\s*(?:,|and)?\s*)?z\s*[:=]?\s*(-?\d+)(?:\s*(?:to|-)\s*(-?\d+))?(?:\s*\(height y -?\d+\))?/gi,
+ ... (14 more added lines; see GitHub link above)
```

#### 1186. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18050-L18051` → after: `L20366-L20371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20366-L20371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20366-L20371) · [Before (L18050-L18051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18050-L18051)

```diff
-                             prose: ED.join("\n"),
-                             code: aD.join("\n")
+                             x: pU,
+                             z: aU,
+                             xEnd: void 0 === UU[2] ? pU : Number(UU[2]),
+                             zEnd: void 0 === UU[4] ? aU : Number(UU[4]),
+                             start: UU.index,
+                             end: UU.index + UU[0].length
```

#### 1187. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18053-L18066` → after: `L20373-L20399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20373-L20399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20373-L20399) · [Before (L18053-L18066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18053-L18066)

```diff
-                         }(DD.slice(TD, vD)), {
-                           keys: uD,
-                           codeKeys: yD
-                         } = eG(sD, ID, cD, mD, kD), SD = kG(sD).some((DD => !ON.test(DD) && DD.split(ZN).some((DD => gN.test(DD) && 0 === eG(DD, "", cD, mD, kD).keys.size))));
-                         return {
-                           section: ED,
-                           start: TD,
-                           end: vD,
-                           isCard: nD,
-                           hasCode: "" !== ID.trim(),
-                           hasQuote: new RegExp(oN.source).test(sD),
-                           keys: uD,
-                           codeKeys: yD,
-                           doesMore: SD
+                         }))
+                       }
+ 
+                       function sY(UU, pU) {
+                         return pU.spots.find((pU => aT(UU.x, UU.z, pU) && aT(UU.xEnd, UU.zEnd, pU)))
+                       }
+ 
+                       function hY(UU, pU) {
+                         const aU = new Set(UU.toLowerCase().split(/[^a-z\d]+/).filter((UU => UU.length >= 3)).map(Jr).filter((UU => !XY.has(UU))));
+                         const EU = pU.map((UU => {
+                           const pU = new Set(UU.words.filter((UU => UU.length >= 3 && !XY.has(UU) && aU.has(UU))));
+                           return {
+                             layer: UU,
+                             score: pU.size
+                           }
+                         })).filter((UU => UU.score > 0)).sort(((UU, pU) => pU.score - UU.score));
+ ... (11 more added lines; see GitHub link above)
```

#### 1188. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18068-L18073` → after: `L20401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20401) · [Before (L18068-L18073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18068-L18073)

```diff
-                       }))
-                     }
- 
-                     function PG(DD) {
-                       return DD.isCard ? 0 : DD.hasCode ? 1 : DD.hasQuote ? 2 : 3
-                     }
+                       }
```

#### 1189. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18075-L18083` → after: `L20403-L20427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20403-L20427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20403-L20427) · [Before (L18075-L18083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18075-L18083)

```diff
-                     function NG(DD, ED) {
-                       if (Math.abs(100 * DD - Math.round(100 * DD)) > 1e-6) return null;
-                       const aD = Math.round(100 * DD) / 100,
-                         cD = ED.includes(",") ? aD.toLocaleString("en-US", {
-                           maximumFractionDigits: 2
-                         }) : String(aD);
-                       return ED.startsWith("\u2212") ? cD.replace("-", "\u2212") : cD
-                     }
-                     const GG = new RegExp(`^(\\s*\\(\\s*)(\\d[\\d,]*(?:\\.\\d+)?)(?=\\s*(?:ms|${yG})\\s*\\))`);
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

#### 1190. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18085-L18112` → after: `L20429-L20446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20429-L20446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20429-L20446) · [Before (L18085-L18112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18085-L18112)

```diff
-                     function tG(DD, ED, aD, cD) {
-                       const mD = [];
-                       for (const vD of SG(DD, cD)) {
-                         const cD = vD.factor,
-                           kD = CG(DD, vD),
-                           TD = vD.constant.value;
-                         if (vD.constant.name !== ED || null === cD || null === kD || null === TD) continue;
-                         const nD = vD.to * cD,
-                           sD = DD.slice(vD.end, vD.end + 25),
-                           ID = sD.search(/[.!?](?=\s|$)/),
-                           uD = DD.slice(0, vD.end) + (-1 === ID ? sD : sD.slice(0, ID));
-                         if (Math.abs(nD - aD) <= 1e-9 * Math.max(1, Math.abs(aD)) || nD > TD !== aD > TD || dN.test(uD)) continue;
-                         const yD = TG(kD.written),
-                           SD = 0 === yD ? null : NG(aD * yD / nD, kD.written);
-                         if (null === SD) continue;
-                         mD.push({
- ... (12 more removed lines; see GitHub link above)
+                       function nY(UU, pU) {
+                         var aU, EU;
+                         const cU = new Set([...UU.matchAll(AY)].map((UU => {
+                           var pU;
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
+ ... (2 more added lines; see GitHub link above)
```

#### 1191. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18114-L18124` → after: `L20448-L20450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20448-L20450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20448-L20450) · [Before (L18114-L18124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18114-L18124)

```diff
-                       let kD = DD;
-                       const TD = [];
-                       for (const vD of mD.sort(((DD, ED) => ED.at - DD.at))) TD.push({
-                         kind: "value",
-                         key: `constant:${ED}`,
-                         from: kD.slice(vD.at, vD.at + vD.length),
-                         to: vD.text
-                       }), kD = `${kD.slice(0,vD.at)}${vD.text}${kD.slice(vD.at+vD.length)}`;
-                       return {
-                         line: kD,
-                         fixes: TD
+ 
+                       function MY(UU, pU) {
+                         return JSON.stringify(UU) === JSON.stringify(pU)
```

#### 1192. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18128-L18135` → after: `L20453-L20455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20453-L20455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20453-L20455) · [Before (L18128-L18135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18128-L18135)

```diff
-                     function KG(DD, ED) {
-                       let aD = !1;
-                       return DD.map(((DD, cD) => {
-                         const mD = un.test(DD),
-                           kD = aD || mD;
-                         return aD = mD ? !aD : aD, kD ? DD : ED(DD, cD)
-                       }))
-                     }
+                       function KY(UU) {
+                         return UU.replace(mu, " ").replace(/`[^`\n]*`/g, " ").replace(dY, " ")
+                       }
```

#### 1193. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18137-L18139` → after: `L20457-L20470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20457-L20470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20457-L20470) · [Before (L18137-L18139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18137-L18139)

```diff
-                     function HG(DD, ED, aD) {
-                       return null !== DD && null !== ED && null !== aD && DD > aD !== ED > aD
-                     }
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

#### 1194. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18141-L18151` → after: `L20472-L20478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20472-L20478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20472-L20478) · [Before (L18141-L18151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18141-L18151)

```diff
-                     function QG(DD, ED) {
-                       const aD = null === ED ? new Map : function(DD) {
-                           const ED = new Map,
-                             aD = (0, ts.d)(DD.constants),
-                             cD = new Map;
-                           for (const {
-                               name: kD
-                             }
-                             of DD.constants) {
-                             var mD;
-                             cD.set(kD, (null !== (mD = cD.get(kD)) && void 0 !== mD ? mD : 0) + 1)
+                       function bY(UU, pU, aU, EU, cU) {
+                         if (!/\bx\s*[:=]?\s*-?\d/i.test(UU)) return UU;
+                         const XU = [...UU.matchAll(/`[^`\n]*`/g), ...UU.matchAll(EY)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           dU = [];
+                         for (const {
+                             sentence: hU,
+                             start: DU
```

#### 1195. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18153-L18167` → after: `L20480-L20494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20480-L20494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20480-L20494) · [Before (L18153-L18167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18153-L18167)

```diff
-                           for (const {
-                               name: kD,
-                               value: TD
-                             }
-                             of DD.constants) {
-                             const DD = vG(TD);
-                             if (null === DD || cD.get(kD) > 1) continue;
-                             const mD = {
-                               name: kD,
-                               value: DD,
-                               secondsPerUnit: sG(kD, TD)
-                             };
-                             ED.set(kD, mD);
-                             const vD = (0, ts.w)(kD, aD);
-                             null === vD || ED.has(vD) || ED.set(vD, mD)
+                           of DT(UU)) {
+                           if (cY.test(KY(hU))) continue;
+                           const UU = HY(hU);
+                           for (const EU of UU) {
+                             const cU = DU + EU.start;
+                             if (XU.some((UU => {
+                                 let [pU, aU] = UU;
+                                 return cU >= pU && cU < aU
+                               }))) continue;
+                             const HU = CY(hU, EU, UU.length, pU, aU);
+                             null !== HU && dU.push({
+                               ...HU,
+                               start: DU + HU.start,
+                               end: DU + HU.end
+                             })
```

#### 1196. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18185-L18212` → after: `L20497-L20553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20497-L20553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20497-L20553) · [Before (L18185-L18212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18185-L18212)

```diff
-                       const vD = new Set(kD.filter((DD => !DD.isCard && !DD.doesMore && DD.keys.size > 0 && [...DD.keys].every((ED => {
-                           var cD, mD, kD;
-                           let [vD, nD] = ED;
-                           const sD = TD.get(vD),
-                             ID = vD.startsWith("constant:") && null !== (cD = null === (mD = aD.get(vD.slice(9))) || void 0 === mD ? void 0 : mD.value) && void 0 !== cD ? cD : null;
-                           return sD !== DD && (sD.hasCode || !DD.hasCode) && !HG(nD, null !== (kD = sD.keys.get(vD)) && void 0 !== kD ? kD : null, ID)
-                         }))))),
-                         nD = [...vD].map((DD => ({
-                           kind: "duplicate",
-                           key: [...DD.keys.keys()].join(" "),
-                           markdown: mD[DD.section].slice(DD.start, DD.end).join("\n")
-                         }))),
-                         sD = function(DD, ED, aD) {
-                           const cD = new Map,
-                             mD = [...ED].sort(((DD, ED) => PG(DD) - PG(ED)));
-                           for (const [yD, SD] of DD) {
- ... (12 more removed lines; see GitHub link above)
+                         if (0 === dU.length) return UU;
+                         let HU = UU;
+                         const sU = [];
+                         for (const hU of [...dU].reverse()) {
+                           const UU = rY(HU.slice(0, hU.start) + hU.to + HU.slice(hU.end), hU.start + hU.to.length);
+                           TY(HU, UU, hU.layer, EU) && (sU.push(hU), HU = UU)
+                         }
+                         for (const hU of sU.reverse()) cU.push({
+                           from: UU.slice(hU.start, hU.end),
+                           to: hU.to,
+                           spot: hU.spot
+                         });
+                         return HU
+                       }
+ 
+                       function CY(UU, pU, aU, EU, cU) {
+ ... (41 more added lines; see GitHub link above)
```

#### 1197. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18214-L18225` → after: `L20555-L20564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20555-L20564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20555-L20564) · [Before (L18214-L18225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18214-L18225)

```diff
-                           return cD
-                         }(TD, kD.filter((DD => !vD.has(DD))), aD);
-                       if (0 === vD.size && 0 === sD.size) return {
-                         layout: DD,
-                         fixes: nD
-                       };
-                       const ID = (DD, ED) => {
-                           let aD = DD;
-                           for (const [mD, kD] of sD) {
-                             const DD = `constant:${mD}`,
-                               TD = tG(aD, mD, !0 === (null === ED || void 0 === ED ? void 0 : ED.codeKeys.has(DD)) ? ED.keys.get(DD) : kD, cD);
-                             aD = TD.line, nD.push(...TD.fixes)
+                         }
+                         const qU = !aY.test(vU);
+                         return {
+                           start: pU.start,
+                           end: pU.end + DU.length,
+                           to: `${WU}, ${fU}${qU?",":""}`,
+                           layer: bU,
+                           spot: {
+                             x: CU.x,
+                             z: CU.z
```

#### 1198. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18227-L18237` → after: `L20566-L20576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20566-L20576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20566-L20576) · [Before (L18227-L18237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18227-L18237)

```diff
-                           return aD
-                         },
-                         uD = KG(DD.summary.split("\n"), (DD => ID(DD))).join("\n"),
-                         yD = DD.sections.flatMap(((DD, ED) => {
-                           if ("fixFirst" !== DD.key && "tryNext" !== DD.key) return [DD];
-                           const aD = kD.filter((DD => DD.section === ED)),
-                             cD = aD.filter((DD => vD.has(DD)));
-                           if ("tryNext" === DD.key && aD.length > 0 && cD.length === aD.length) return [];
-                           const TD = KG(mD[ED], ((DD, ED) => {
-                               const cD = aD.find((DD => ED >= DD.start && ED < DD.end));
-                               return void 0 !== cD && vD.has(cD) ? DD : ID(DD, cD)
+                         }
+                       }
+ 
+                       function rY(UU, pU) {
+                         const aU = /^\s*\|/.test(UU) ? UU.indexOf("|", pU) : -1;
+                         if (-1 !== aU) {
+                           const EU = UU.lastIndexOf("|", pU - 1) + 1,
+                             cU = UU.slice(EU, aU),
+                             XU = [...cU.matchAll(dY)].some((UU => {
+                               var pU;
+                               return "heatmap" === (null === (pU = ka(UU[1])) || void 0 === pU ? void 0 : pU.key)
```

#### 1199. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18239-L18248` → after: `L20578-L20586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20578-L20586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20578-L20586) · [Before (L18239-L18248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18239-L18248)

```diff
-                             nD = [];
-                           for (let mD = 0; mD < TD.length;) {
-                             const DD = cD.find((DD => DD.start === mD));
-                             void 0 !== DD ? (mD = DD.end, nD.length > 0 && "" === nD[nD.length - 1].trim() && mD < TD.length && "" === TD[mD].trim() && mD++) : (nD.push(TD[mD]), mD++)
-                           }
-                           const sD = nD.join("\n").replace(/^(?:[ \t]*\n)+|(?:\n[ \t]*)+$/g, "");
-                           return "" === sD ? [] : [{
-                             ...DD,
-                             markdown: sD
-                           }]
+                             dU = EU + cU.trimEnd().length;
+                           return XU ? UU : `${UU.slice(0,dU)} [[Heatmap]]${UU.slice(dU)}`
+                         }
+                         const EU = DT(UU).find((UU => {
+                           let {
+                             sentence: aU,
+                             start: EU
+                           } = UU;
+                           return pU >= EU && pU <= EU + aU.length
```

#### 1200. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18250-L18258` → after: `L20588-L20594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20588-L20594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20588-L20594) · [Before (L18250-L18258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18250-L18258)

```diff
-                       return 0 === nD.length ? {
-                         layout: DD,
-                         fixes: nD
-                       } : {
-                         layout: {
-                           summary: uD,
-                           sections: yD
-                         },
-                         fixes: nD
+                         if (void 0 === EU) return UU;
+                         if ([...EU.sentence.matchAll(dY)].some((UU => {
+                             var pU;
+                             return "heatmap" === (null === (pU = ka(UU[1])) || void 0 === pU ? void 0 : pU.key)
+                           }))) return UU;
+                         const cU = EU.start + EU.sentence.replace(/[\s*_]*[.!?]?[\s*_]*$/, "").length;
+                         return `${UU.slice(0,cU)} [[Heatmap]]${UU.slice(cU)}`
```

#### 1201. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18278-L18286` → after: `L20597-L20617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20597-L20617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20597-L20617) · [Before (L18278-L18286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18278-L18286)

```diff
-                     function hG(DD) {
-                       const ED = DD.includes("on"),
-                         aD = DD.includes("off"),
-                         cD = DD.find((DD => rG.has(DD)));
-                       return ED !== aD && void 0 !== cD && lG(DD, qG) ? {
-                         isOn: ED,
-                         hazard: cD.replace(/s$/, "")
-                       } : null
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

#### 1202. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18288-L18300` → after: `L20619-L20627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20619-L20627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20619-L20627) · [Before (L18288-L18300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18288-L18300)

```diff
-                     function YG(DD, ED, aD, cD) {
-                       const mD = `${(0,fk.g)(DD)}(?![\\w$])`;
-                       if (/^min_?players$/i.test(DD.split(".").pop())) return "minPlayers";
-                       if (!lG(cD, fG) && new RegExp(`\\b\\w*(?:[Tt]ick|[Cc]ount|[Cc]ontador|[Tt]imer)\\w*\\s*>=?\\s*${mD}`).test(ED)) return "wait";
-                       if (new RegExp(`applyHealthChange\\([^,()]+,\\s*-\\s*${mD}\\s*,\\s*[\\w$.]*(?:owner|player|shooter|attacker|pid)\\b`, "i").test(ED)) return "playerDamage";
-                       if (lG(cD, RG) && null !== aD && aD > 0 && aD <= 1) return "often";
-                       if (lG(cD, XG) && lG(cD, oG)) return "start";
-                       if (lG(cD, LG) && (LG.has(cD.at(-1)) || lG(cD, iG))) {
-                         if (lG((0, fk.y)(DD), xG)) return "enemyHealth";
-                         if (cD.every((DD => LG.has(DD) || iG.has(DD)))) return "health"
-                       }
-                       return cD.includes("damage") || cD.includes("dmg") ? "damage" : /^(?:cost|price)$/.test(cD.at(-1)) && !lG(cD, zG) ? "cost" : /^(?:need|needed|required)$/.test(cD[0]) || /^(?:needed|required)$/.test(cD.at(-1)) ? "need" : cD.includes("batch") || /_?(?:per|por) … [truncated]
-                     }
+                       function FY(UU) {
+                         let pU = null,
+                           aU = -1;
+                         for (let EU = 0; EU < UU.length; EU++) {
+                           const cU = UU[EU];
+                           null !== pU ? "\\" === cU ? EU++ : cU === pU && (pU = null) : '"' === cU || "'" === cU || "`" === cU ? pU = cU : " " === cU && (aU = EU)
+                         }
+                         return aU
+                       }
```

#### 1203. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18302-L18320` → after: `L20629-L20634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20629-L20634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20629-L20634) · [Before (L18302-L18320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18302-L18320)

```diff
-                     function UG(DD, ED) {
-                       switch (DD) {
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
+                       function PY(UU) {
+                         if (UU.length <= fY) return UU;
+                         const pU = (0, kd.o)(UU, WY + 1),
+                           aU = FY(pU),
+                           EU = aU >= qY ? aU : pU.lastIndexOf(" ");
+                         return `${(EU>=qY?pU.slice(0,EU):(0,kd.o)(pU,WY)).trimEnd()}\u2026`
```

#### 1204. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18385-L18386` → after: `L20637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20637) · [Before (L18385-L18386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18385-L18386)

```diff
-                     function ct(DD, ED) {
-                       const aD = (DD instanceof RegExp ? [DD] : DD).flatMap((DD => {
+                       function IY(UU, pU, aU) {
```

#### 1205. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18388-L18392` → after: `L20639-L20665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20639-L20665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20639-L20665) · [Before (L18388-L18392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18388-L18392)

```diff
-                         const cD = DD instanceof RegExp ? DD.exec(ED) : null !== (aD = (0, lk.g)(ED, DD[0], DD[1])[0]) && void 0 !== aD ? aD : null;
-                         return null === cD ? [] : [cD.index]
-                       }));
-                       return 0 === aD.length ? -1 : Math.min(...aD)
-                     }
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
+                       }
+                       const ZY = 3,
+                         xY = /[A-Za-z_$][\w$]*(?![\w$])/g,
+                         zY = /([A-Za-z_$][\w$]*)\s*\[\s*([A-Za-z_$][\w$]*)\s*\](\s*\.\s*[A-Za-z_$][\w$]*)?/g,
+ ... (11 more added lines; see GitHub link above)
```

#### 1206. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18394-L18397` → after: `L20667-L20669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20667-L20669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20667-L20669) · [Before (L18394-L18397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18394-L18397)

```diff
-                     function mt(DD, ED) {
-                       const aD = null === DD ? -1 : ct(DD, ED);
-                       return -1 !== aD && !Et.test(ED.slice(0, aD))
-                     }
+                       function GY(UU) {
+                         return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ").toLowerCase().split(/\s+/).filter((UU => "" !== UU && !BY.has(UU))).map((UU => UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU))
+                       }
```

#### 1207. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18399-L18406` → after: `L20671-L20675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20671-L20675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20671-L20675) · [Before (L18399-L18406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18399-L18406)

```diff
-                     function kt(DD, ED) {
-                       const aD = ED.some((ED => mt(DD.bigger, ED))),
-                         cD = ED.some((ED => mt(DD.smaller, ED)));
-                       return aD && cD ? "both" : aD ? "bigger" : cD ? "smaller" : null
-                     }
-                     const Tt = /^\s*[*_]*(?:this|that|it|doing this)\b(?: (?:change|tweak|small \w+))?\s+(?:makes?|will|should|gives?|helps?|lets?|means|reduces?|keeps?|cuts?|stops?|prevents?)\b/i,
-                       vt = /(?:^|[,;(]|\s[\u2014\u2013-])\s*(?:because|since|as|after|when|whenever|while|once|if|until)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)|\b(?:because|since)\b[^,;)]*?(?=[,;)]|\s(?:so|making|which)\b|$)/gi,
-                       nt = /\b(?:so|to|making|makes?|which|by|for|letting|giving|helping|and (?:make|give|let|help|keep)s?)\b/i;
+                       function SY(UU, pU) {
+                         const aU = GY(UU),
+                           EU = GY(pU);
+                         return aU.length > 0 && aU.join(" ") === EU.join(" ")
+                       }
```

#### 1208. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18408-L18410` → after: `L20677-L20697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20677-L20697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20677-L20697) · [Before (L18408-L18410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18408-L18410)

```diff
-                     function st(DD) {
-                       return DD.replace(vt, " ")
-                     }
+                       function iY(UU, pU) {
+                         var aU;
+                         const EU = new Set([...UU.replace(/[`*]/g, "").matchAll(/[A-Za-z_$][\w$]*/g)].map((UU => {
+                             let [pU] = UU;
+                             return pU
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
+ ... (5 more added lines; see GitHub link above)
```

#### 1209. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18412-L18415` → after: `L20699-L20708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20699-L20708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20699-L20708) · [Before (L18412-L18415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18412-L18415)

```diff
-                     function It(DD) {
-                       const ED = new Set(DD.filter((DD => null !== DD)));
-                       return 0 === ED.size ? null : ED.size > 1 ? "both" : [...ED][0]
-                     }
+                       function jY(UU, pU) {
+                         var aU;
+                         const EU = null === (aU = pU.callbacks.find((pU => {
+                           let {
+                             name: aU
+                           } = pU;
+                           return aU === UU
+                         }))) || void 0 === aU ? void 0 : aU.params;
+                         return void 0 !== EU ? EU.flatMap((UU => null === UU ? [] : [UU])) : Object.hasOwn(AD.v, UU) ? [...AD.v[UU]] : []
+                       }
```

#### 1210. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18417-L18444` → after: `L20710-L20757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20710-L20757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20710-L20757) · [Before (L18417-L18444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18417-L18444)

```diff
-                     function ut(DD, ED) {
-                       const aD = Us(DD, ED);
-                       return aD.flatMap(((ED, cD) => {
-                         var mD, kD, TD, vD;
-                         const {
-                           constant: nD
-                         } = ED, sD = ED.to > ED.from ? "bigger" : "smaller", ID = null !== (mD = null === (kD = aD[cD + 1]) || void 0 === kD ? void 0 : kD.start) && void 0 !== mD ? mD : DD.length, uD = null !== (TD = null === (vD = aD[cD - 1]) || void 0 === vD ? void 0 : vD.end)  … [truncated]
-                           clauses: yD,
-                           after: SD,
-                           whole: CD
-                         } = function(DD, ED, aD, cD) {
-                           const mD = Math.min((0, fk.J)(DD, ED.end), cD),
-                             kD = st(DD.slice(ED.end, mD)),
-                             TD = kD.search(nt),
-                             vD = -1 === TD ? "" : kD.slice(TD),
-                             nD = [vD];
- ... (12 more removed lines; see GitHub link above)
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
+ 
+                       function QY(UU) {
+                         var pU, aU, EU;
+                         return [...UU.events.flatMap((UU => {
+                           let {
+                             guard: pU,
+ ... (32 more added lines; see GitHub link above)
```

#### 1211. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18446-L18475` → after: `L20759-L20803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20759-L20803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20759-L20803) · [Before (L18446-L18475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18446-L18475)

```diff
-                         }(DD, ED, uD, ID), FD = null === nD.codeKind || Et.test(SD) ? null : kI(nD.codeKind, SD), jD = dG[nD.kind], VD = null === nD.easier ? null : kt({
-                           bigger: ZG,
-                           smaller: OG
-                         }, yD), eD = "bigger" === nD.easier ? "smaller" : "bigger", bD = It([FD, void 0 === jD ? null : kt(jD, yD), null === VD || "both" === VD ? VD : "bigger" === VD ? nD.easier : eD]);
-                         if (null === bD) return [];
-                         const WD = Dt[nD.kind],
-                           wD = void 0 === WD ? null : It([-1 !== ct(WD.bigger, CD) ? "bigger" : null, -1 !== ct(WD.smaller, CD) ? "smaller" : null]),
-                           MD = null === nD.codeKind ? null : kI(nD.codeKind, DD.slice(ED.end, ID)),
-                           AD = null !== MD && MD !== sD;
-                         if ("both" === bD || "both" === wD) return [{
-                           change: ED,
-                           verdict: "unsure",
-                           isTurnable: !1,
-                           isChecked: AD
-                         }];
-                         if (bD === sD) return [{
- ... (14 more removed lines; see GitHub link above)
+                           of [...UU.callbacks, ...null !== (aU = UU.functions) && void 0 !== aU ? aU : []]) {
+                           var aU;
+                           for (const UU of [...null !== EU && void 0 !== EU ? EU : [], ...null !== cU && void 0 !== cU ? cU : []]) null !== UU && /id$|^p$|player/i.test(UU) && pU.add(UU)
+                         }
+                         return pU
+                       }
+ 
+                       function JY(UU, pU, aU) {
+                         const EU = iF(UU, pU);
+                         let cU = null;
+                         for (const HU of EU) {
+                           var XU, dU;
+                           const EU = new RegExp(`^${(0,kd.g)(pU)}\\s*\\[\\s*([A-Za-z_$][\\w$]*)\\s*\\](\\s*\\.\\s*[A-Za-z_$][\\w$]*)?`).exec(UU.slice(HU));
+                           if (null === EU || !aU.has(EU[1])) return null;
+                           const sU = null !== (XU = null === (dU = EU[2]) || void 0 === dU ? void 0 : dU.replace(/[\s.]/g, "")) && void 0 !== XU ? XU : "";
+                           if (null !== cU && cU !== sU) return null;
+ ... (29 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18477-L18503` → after: `L20805-L20824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20805-L20824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20805-L20824) · [Before (L18477-L18503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18477-L18503)

```diff
-                     function yt(DD, ED, aD) {
-                       var cD;
-                       if (null !== DD.codeKind) return vI(DD.codeKind, ED, aD, DD.usedIn);
-                       const mD = "bigger" === aD,
-                         kD = mD ? "more" : "less",
-                         TD = `the ${null!==(cD=DD.hazard)&&void 0!==cD?cD:"hazard"}`,
-                         vD = {
-                           caughtSooner: "catches players " + (mD ? "sooner" : "later"),
-                           caughtLater: "catches players " + (mD ? "later" : "sooner"),
-                           hazardOn: mD ? `keeps ${TD} on longer` : `turns ${TD} off sooner`,
-                           hazardOff: mD ? `keeps ${TD} off longer` : `brings ${TD} back sooner`,
-                           longer: null === DD.easier ? "makes it " + (mD ? "last longer" : "end sooner") : "makes the break " + (mD ? "longer" : "shorter"),
-                           wait: null === DD.easier ? "makes the wait " + (mD ? "longer" : "shorter") : "makes the break " + (mD ? "longer" : "shorter"),
-                           often: `makes it happen ${kD} often`,
-                           cost: `costs ${kD}`,
-                           need: `means players need ${kD}`,
- ... (11 more removed lines; see GitHub link above)
+                       function mY(UU) {
+                         const pU = SF(UU),
+                           aU = [];
+                         let EU = 0,
+                           cU = 0,
+                           XU = !1;
+                         for (let dU = 0; dU <= pU.length; dU++) {
+                           const HU = pU[dU];
+                           if ("(" === HU || "{" === HU || "[" === HU ? EU++ : ")" !== HU && "}" !== HU && "]" !== HU || EU--, dU === pU.length || 0 === EU && (";" === HU || "\n" === HU)) {
+                             const EU = pU.slice(cU, dU).trim();
+                             if ("" !== EU) {
+                               const pU = kY.test(EU) && !/(?:\+\+|--)$/.test(EU);
+                               if (XU && oY.test(EU) || "\n" === HU && (pU || gY.test(EU) && !EU.endsWith("}"))) return null;
+                               aU.push(UU.slice(cU, dU).trim()), XU = "\n" === HU
+                             } else ";" === HU && (XU = !1);
+                             cU = dU + 1
+ ... (4 more added lines; see GitHub link above)
```

#### 1213. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18505-L18507` → after: `L20826-L20841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20826-L20841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20826-L20841) · [Before (L18505-L18507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18505-L18507)

```diff
-                     function Ct(DD) {
-                       return -1 === DD.replace(/\s*\[\[[^\]\n]*\]\]/g, "").search(/[.!?](?=\s+\S)/)
-                     }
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
+                       }
```

#### 1214. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18509-L18515` → after: `L20843-L20870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20843-L20870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20843-L20870) · [Before (L18509-L18515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18509-L18515)

```diff
-                     function Ft(DD, ED, aD) {
-                       var cD;
-                       if (aD.includes("%")) return 100;
-                       if (DD <= 1) return 1;
-                       const mD = null === (cD = /Math\.random\(\)\s*\*\s*(\d+(?:\.\d+)?)\b/.exec(ED)) || void 0 === cD ? void 0 : cD[1];
-                       return void 0 === mD ? null : Number(mD)
-                     }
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
+                             if (!LY.test(pU)) return null;
+ ... (12 more added lines; see GitHub link above)
```

#### 1215. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18517-L18559` → after: `L20872-L20891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20872-L20891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20872-L20891) · [Before (L18517-L18559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18517-L18559)

```diff
-                     function jt(DD, ED) {
-                       if (null === ED || 0 === ED.size) return {
-                         markdown: DD,
-                         turned: [],
-                         dropped: 0
-                       };
-                       const aD = DD => {
-                           let {
-                             verdict: ED,
-                             isTurnable: aD
-                           } = DD;
-                           return "backwards" === ED && aD
-                         },
-                         cD = new Set(DD.split("\n").flatMap((DD => ut(DD, ED).flatMap((DD => aD(DD) ? [DD.change.constant.name] : [])))));
-                       let mD = DD;
-                       const kD = [];
- ... (27 more removed lines; see GitHub link above)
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
+ ... (4 more added lines; see GitHub link above)
```

#### 1216. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18563-L18581` → after: `L20896-L20903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20896-L20903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20896-L20903) · [Before (L18563-L18581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18563-L18581)

```diff
-                       const {
-                         lines: TD,
-                         dropped: vD
-                       } = function(DD, ED) {
-                         const aD = function(DD) {
-                             let ED = !1,
-                               aD = !1;
-                             return DD.map((DD => {
-                               const cD = un.test(DD),
-                                 mD = ED || cD ? null : sn(DD);
-                               null === mD || !kn(mD.text) && mD.isBold && null === Fn(mD.text) || (aD = kn(mD.text));
-                               const kD = ED || cD || aD;
-                               return ED = cD ? !ED : ED, kD
-                             }))
-                           }(DD),
-                           cD = new Set,
- ... (3 more removed lines; see GitHub link above)
+ 
+                       function pN(UU, pU, aU) {
+                         var EU;
+                         if (null === aU || void 0 === aU || void 0 === aU.declaredNames) return null;
+                         const cU = UU.once,
+                           XU = null === cU ? [] : [cU.name];
+                         let dU = UU.code;
+                         const HU = null === UU.renamed ? [] : [UU.renamed],
```

#### 1217. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18583-L18614` → after: `L20905-L20910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20905-L20910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20905-L20910) · [Before (L18583-L18614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18583-L18614)

```diff
-                           TD = new Map;
-                         let vD = 0;
-                         for (let ID = 0; ID < DD.length; ID++) {
-                           const TD = St.exec(DD[ID]);
-                           if (null === TD || aD[ID]) continue;
-                           const nD = !/^\s/.test(DD[ID]),
-                             {
-                               end: sD,
-                               textEnd: uD
-                             } = Sj(DD, ID),
-                             yD = nD ? MG(DD, ID) : sD,
-                             SD = DD.slice(ID, uD).join(" "),
-                             CD = !cD.has(ID) && Ct(SD.slice(TD[0].length)) && ED(SD);
-                           if (CD && (mD(ID, yD), vD++), !nD) continue;
-                           const FD = kD.at(-1),
-                             jD = null === FD || void 0 === FD ? void 0 : FD.at(-1),
- ... (16 more removed lines; see GitHub link above)
+                           hU = null === pU ? null : iY(pU, aU),
+                           DU = [],
+                           vU = (null === hU ? [] : jY(hU, aU)).filter((UU => /id$|player/i.test(UU)));
+                         for (const {
+                             from: lU,
+                             to: RU
```

#### 1218. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18616-L18618` → after: `L20912-L20933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20912-L20933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20912-L20933) · [Before (L18616-L18618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18616-L18618)

```diff
-                           const cD = /^(\d+)[.)]/.exec(DD[ID[0].start]);
-                           null !== cD && ED.forEach(((DD, ED) => {
-                             TD.set(DD.start, Number(cD[1]) + ED)
+                           of UN(dU, hU, aU)) null === RU || iF(SF(dU), RU).length > 0 ? DU.push(lU) : (dU = eF(dU, SF(dU), lU, RU), HU.push({
+                           from: lU,
+                           to: RU
+                         }));
+                         let AU = en(dU, pU, aU, XU, vU);
+                         if (null === AU) return null;
+                         const nU = [...AU.unmade, ...AU.lines.filter((UU => {
+                           let {
+                             kind: pU
+                           } = UU;
+                           return "joinTime" === pU
+                         })).map((UU => {
+                           let {
+                             name: pU
+                           } = UU;
+                           return pU
+ ... (6 more added lines; see GitHub link above)
```

#### 1219. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18622-L18628` → after: `L20961-L20997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R20961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L20961-L20997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L20961-L20997) · [Before (L18622-L18628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18622-L18628)

```diff
-                         for (let ID = 0; ID < DD.length; ID++) {
-                           var sD;
-                           const ED = DD[ID];
-                           if (cD.has(ID)) cD.has(ID + 1) || "" !== (null === (sD = DD[ID + 1]) || void 0 === sD ? void 0 : sD.trim()) || 0 !== nD.length && "" !== nD.at(-1).trim() || ID++;
-                           else {
-                             const DD = TD.get(ID);
-                             nD.push(void 0 === DD ? ED : ED.replace(/^\d+/, String(DD)))
+                         HU.length > 0 && CU.push("renamed"), sU.length > 0 && CU.push("rewritten");
+                         const rU = [...null === cU ? [] : [{
+                             name: cU.name,
+                             line: cU.line,
+                             joinLine: void 0
+                           }], ...AU.lines],
+                           TU = rU.map((UU => {
+                             let {
+                               line: pU
+                             } = UU;
+                             return pU
+                           })),
+                           fU = rU.flatMap((UU => {
+                             let {
+                               joinLine: pU
+                             } = UU;
+ ... (21 more added lines; see GitHub link above)
```

#### 1220. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18631-L18633` → after: `L21000-L21007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21000-L21007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21000-L21007) · [Before (L18631-L18633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18631-L18633)

```diff
-                         return {
-                           lines: nD,
-                           dropped: vD
+                         return TU.length > 0 && CU.push(1 === TU.length && 0 === fU.length ? "addedLine" : "addedLines"), {
+                           ...qU,
+                           added: 0 === TU.length ? null : {
+                             top: TU,
+                             join: fU
+                           },
+                           tiers: CU,
+                           unresolved: []
```

#### 1221. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18666-L18691` → after: `L21011-L21023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21011-L21023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21011-L21023) · [Before (L18666-L18691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18666-L18691)

```diff
-                     function wt(DD, ED, aD) {
-                       var cD;
-                       const {
-                         measure: mD
-                       } = DD;
-                       if (null === aD || aD <= 0 || "flowStep" !== mD.kind && "progressStep" !== mD.kind) return null;
-                       const kD = "flowStep" === mD.kind ? ED.flowSteps : ED.progressSteps,
-                         TD = kD.find((DD => DD.from === mD.from && DD.to === mD.to));
-                       if (void 0 === TD) return null;
-                       const vD = Math.max(...kD.filter((DD => DD.group === TD.group)).map((DD => DD.fromPlayers))),
-                         nD = "progressStep" === mD.kind,
-                         sD = vD > 0 && (nD || vD > aD) ? Math.min(1, aD / vD) : 1,
-                         ID = TD.fromPlayers * sD,
-                         uD = null !== (cD = DD.goal) && void 0 !== cD ? cD : DD.helped,
-                         yD = ID * (uD - DD.now) / 100;
-                       return ID < Wt || yD < 1 ? null : {
- ... (10 more removed lines; see GitHub link above)
+                       function aN(UU, pU, aU) {
+                         var EU, cU, XU, dU, HU;
+                         return null !== (dU = null === (HU = [...[...UU.callbacks, ...null !== (EU = UU.functions) && void 0 !== EU ? EU : []].map((UU => {
+                           let {
+                             body: pU
+                           } = UU;
+                           return null === pU || void 0 === pU ? void 0 : pU.at
+                         })), ...[...UU.constants, ...null !== (cU = UU.messages) && void 0 !== cU ? cU : [], ...null !== (XU = UU.calls) && void 0 !== XU ? XU : []].map((UU => {
+                           let {
+                             at: pU
+                           } = UU;
+                           return pU
+                         }))].find((UU => void 0 !== UU && UU.source === pU && UU.line === aU))) || void 0 === HU ? void 0 : HU.text) && void 0 !== dU ? dU : null
```

#### 1222. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18700-L18704` → after: `L21026-L21057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21026-L21057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21026-L21057) · [Before (L18700-L18704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18700-L18704)

```diff
-                     function Pt(DD) {
-                       const ED = DD.lastIndexOf(": ");
-                       return ED <= 0 ? null : {
-                         type: DD.slice(0, ED),
-                         value: DD.slice(ED + 2)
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
+                           }))) return null;
+                         const XU = {
+                           kind: "top",
+                           source: cU,
+ ... (16 more added lines; see GitHub link above)
```

#### 1223. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18706` → after: `L21059-L21075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21059-L21075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21059-L21075) · [Before (L18706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18706)

```diff
-                     }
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
+                         },
+ ... (1 more added lines; see GitHub link above)
```

#### 1224. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18708-L18712` → after: `L21077-L21083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21077-L21083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21077-L21083) · [Before (L18708-L18712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18708-L18712)

```diff
-                     function Nt(DD, ED) {
-                       const aD = DD.replace(/`[^`\n]*`/g, " "),
-                         cD = (0, fk.g)(ED).replace(/([a-z]) (?=\d)/i, "$1s? ").replace(/ /g, "\\s+");
-                       return new RegExp(`(?:^|[^\\w-])${cD}(?![\\w-]|\\.\\d)`, "i").test(aD)
-                     }
+                       function HN(UU) {
+                         var pU;
+                         return null !== (pU = XN[UU.toLowerCase()]) && void 0 !== pU ? pU : Number(UU)
+                       }
+                       const sN = /^- Stayed for (\d+) minutes or more: (\d+)% of sessions, so (\d+)% left\b[^(]*\(median custom game: (\d+)%/,
+                         hN = /^- Played (\d+) minutes or more: (\d+)% of sessions\b[^(]*\(median custom game: (\d+)%/,
+                         DN = /\bTarget to aim for: \d+(?:\.\d+)?% -> (\d+(?:\.\d+)?)% of sessions still going after (\d+) minutes?\b/;
```

#### 1225. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18714-L18716` → after: `L21085-L21089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21085-L21089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21085-L21089) · [Before (L18714-L18716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18714-L18716)

```diff
-                     function Gt(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-                       const cD = DD.isCode ? function(DD, ED, aD) {
+                       function vN(UU) {
+                         const pU = new Map,
+                           aU = new Map;
+                         let EU = null;
+                         for (const dU of UU.split(/\r?\n/)) {
```

#### 1226. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18718-L18832` → after: `L21091-L21142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21091-L21142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21091-L21142) · [Before (L18718-L18832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18718-L18832)

```diff
-                           const mD = Pt(DD),
-                             kD = Pt(ED);
-                           if (null === mD || null === kD || mD.type !== kD.type) return null;
-                           const TD = DD => /[a-z]/i.test(DD) && /\s\d+$/.test(DD);
-                           return null !== (cD = (/^-?\d+$/.test(mD.value) && /^-?\d+$/.test(kD.value) ? (0, fk.y)(mD.type).filter((DD => DD.length >= At && !/\d/.test(DD))).map((DD => ({
-                             from: `${DD} ${mD.value}`,
-                             to: `${DD} ${kD.value}`
-                           }))) : TD(mD.value) && TD(kD.value) ? [{
-                             from: mD.value,
-                             to: kD.value
-                           }] : []).find((DD => Nt(aD, DD.from) || Nt(aD, DD.to)))) && void 0 !== cD ? cD : null
-                         }(DD.from, DD.to, aD) : null,
-                         mD = (ED, aD) => void 0 !== aD ? aD : DD.isCode ? {
-                           code: ED
-                         } : ED,
-                         kD = DD.isEstimate ? `${ED("about")} ${Mt(DD.weekly)}` : Math.round(DD.weekly).toLocaleString("en-US"),
- ... (99 more removed lines; see GitHub link above)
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
+                               stayed: UU,
+                               left: 100 - UU,
+                               otherStayed: [Number(HU[3])]
+                             })
+                           }
+                           const sU = DN.exec(dU);
+ ... (36 more added lines; see GitHub link above)
```

#### 1227. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18834-L18839` → after: `L21144-L21149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21144-L21149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21144-L21149) · [Before (L18834-L18839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18834-L18839)

```diff
-                     }
- 
-                     function Ut(DD) {
-                       const ED = /\b(r)eplace the line\s+(`[^`]+`)\s+with\s+/i;
-                       return ED.test(DD) ? DD.replace(ED, ((DD, ED, aD) => `${"R"===ED?"A":"a"}fter the line ${aD}, add `)) : DD.replace(/\b(r)eplace the line\s+(`[^`]+`)/i, ((DD, ED, aD) => `${"R"===ED?"A":"a"}dd it after the line ${aD}`))
-                     }
+                       const AN = /^(?:before|within|by|in the first|in under|under|less than)$/i,
+                         nN = /^(?:past|after|over|beyond|longer than|more than|at least|for|until|to)$/i,
+                         MN = /^(?:before|within|by|in the first|in under|under|past|after|over|beyond|in|at)$/i,
+                         KN = /^(?:at|to|for|until|around)$/i,
+                         VN = "before|within|by|in the first|in under|under|less than|past|after|over|beyond|longer than|more than|at least|for|until|to|at|in|around",
+                         bN = new RegExp(`\\b(?:(${VN})\\s+)?(?:the\\s+)?(first[\\s-]+)?${dN}[\\s-]*(?:minutes?|mins?)\\b(\\s+or\\s+(?:more|longer))?(\\s+mark\\b)?`, "gi");
```

#### 1228. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18841-L18880` → after: `L21151-L21152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21151-L21152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21151-L21152) · [Before (L18841-L18880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18841-L18880)

```diff
-                     function pt(DD) {
-                       return "young" === DD
-                     }
-                     const gt = {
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
+                       function CN(UU) {
+                         return void 0 !== UU[1] || void 0 !== UU[2] || /^the\s/i.test(UU[0]) || !(0, od.c)(UU, "\\d.,")
```

#### 1229. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18888-L18897` → after: `L21155-L21159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21155-L21159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21155-L21159) · [Before (L18888-L18897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18888-L18897)

```diff
-                     function TK(DD, ED, aD) {
-                       const cD = DD.slice(aD, ED),
-                         mD = Math.max(cD.lastIndexOf(","), cD.lastIndexOf("\u2014"));
-                       if (-1 === mD) return null;
-                       const kD = aD + mD;
-                       return Ot.test(DD.slice(kD + 1)) ? {
-                         start: kD,
-                         end: kK(DD, ED)
-                       } : null
-                     }
+                       function rN(UU) {
+                         return (0, od.e)(UU, bN, CN)
+                       }
+                       const TN = new RegExp(`\\b(?:(${VN}|during)\\s+)?(?:the\\s+|that\\s+|your\\s+)?first[\\s-]+minute\\b`, "gi"),
+                         fN = new RegExp(`\\b(?:(${VN})\\s+)?minute\\s+${dN}\\b(?!\\s?%)`, "gi");
```

#### 1230. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18899-L18907` → after: `L21161-L21162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21161-L21162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21161-L21162) · [Before (L18899-L18907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18899-L18907)

```diff
-                     function vK(DD, ED, aD) {
-                       const cD = [...DD.slice(aD, ED).matchAll(dt)],
-                         mD = cD[cD.length - 1];
-                       if (void 0 === mD) return null;
-                       const kD = aD + mD.index,
-                         TD = kK(DD, ED);
-                       return !/^(?:\.|[*_]*$)/.test(DD.slice(TD)) || /[,;:\u2014(]/.test(DD.slice(kD, ED)) || DK.test(DD.slice(0, kD)) ? null : {
-                         start: kD,
-                         end: TD
+                       function WN(UU, pU, aU) {
+                         return aU || nN.test(UU) ? "stayed" : pU || AN.test(UU) ? "left" : null
```

#### 1231. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18911-L18918` → after: `L21165-L21209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21165-L21209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21165-L21209) · [Before (L18911-L18918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18911-L18918)

```diff
-                     function nK(DD, ED) {
-                       for (const aD of (0, lk.g)(DD, EK, aK))
-                         if (aD.index <= ED && ED < aD.index + aD[0].length) return {
-                           start: aD.index,
-                           end: aD.index + aD[0].length
-                         };
-                       return null
-                     }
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
+                             isFirstMinute: !1
+                           })
+                         }
+                         for (const XU of UU.matchAll(TN)) {
+ ... (29 more added lines; see GitHub link above)
```

#### 1232. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L18920-L18922` → after: `L21211-L21217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R21211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L21211-L21217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L21211-L21217) · [Before (L18920-L18922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L18920-L18922)

```diff
-                     function sK(DD, ED) {
-                       return "" === ED || /^\s*[.,;:!?)\u2014*_]/.test(ED) ? DD.trimEnd() + ED.trimStart() : `${DD.trimEnd()} ${ED.trimStart()}`
-                     }
+                       function FN(UU, pU) {
+                         var aU;
+                         const EU = [...UU.matchAll(lN)].map((UU => [UU.index, "left"])).concat([...UU.matchAll(RN)].map((UU => [UU.index, "stayed"]))).sort(((UU, pU) => UU[0] - pU[0])),
+                           cU = pU ? EU.at(-1) : EU[0];
+                         return null !== (aU = null === cU || void 0 === cU ? void 0 : cU[1]) && void 0 !== aU ? aU : null
+                       }
+                       const PN = /[,;:!?()\u2014\u2013]|\[\[|\.(?!\d)|\s-\s|\b(?:so|but|and|while|which|because|whereas|compared|versus|vs)\b/gi;
```
