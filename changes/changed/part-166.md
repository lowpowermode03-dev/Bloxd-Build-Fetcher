# Changed — Bundle Modifications Report (Part 166 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `166 / 172` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 165](part-165.md) · [Part 167 →](part-167.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/main.js` (13831 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 10978. `bundles/bloxd.io/main.js` (Changed code · before: `L138289-L138297` → after: `L138090-L138094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138090-L138094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138090-L138094) · [Before (L138289-L138297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138289-L138297)

```diff
-                 return FU(pU[UU[0]] = UU[3], pU[UU[3]] = (pU[UU[1]] & UU[43]) + (pU[UU[2]] & UU[43]), pU[UU[23]] = (pU[UU[1]] >> UU[7]) + (pU[UU[2]] >> UU[7]) + (pU[UU[3]] >> UU[7])), pU[UU[23]] << UU[7] | pU[UU[3]] & UU[43]
-               }
-               return aU = "", EU = new Array(UU[118], UU[119], -UU[120], -UU[121], UU[122], UU[123], -UU[124], -UU[125], -UU[126], UU[127], UU[128], UU[129], UU[130], -UU[131], -UU[132], -UU[133], -UU[134], -UU[135], UU[136], UU[137], UU[138], UU[139], UU[140], UU[141], -UU[142], … [truncated]
-                 hex: XU,
-                 b64: HU,
-                 any: sU,
-                 hex_hmac: dU,
-                 b64_hmac: HU,
-                 any_hmac: sU
+                 HC(FC[CC[4]] = CC[5], FC[CC[19]] = function(...FC) {
+                   for (HC(FC[CC[4]] = CC[9], FC[CC[19]] = FC[CC[5]].length, FC[CC[10]] = [], FC[CC[15]] = CC[5]), FC[CC[12]] = CC[5]; FC[CC[12]] < FC[CC[19]]; FC[CC[12]]++) FC[CC[10]].push(FC[CC[12]] !== CC[5] && FC[CC[5]][FC[CC[12]]] > FC[CC[5]][FC[CC[12]] - CC[9]] ? FC[CC[10]][ … [truncated]
+                   for (FC[CC[38]] = FC[CC[19]] - CC[9]; FC[CC[38]] >= CC[5]; FC[CC[38]]--) FC[CC[38]] !== FC[CC[19]] - CC[9] && FC[CC[5]][FC[CC[38]]] > FC[CC[5]][FC[CC[38]] + CC[9]] && (FC[CC[10]][FC[CC[38]]] = Math.max(FC[CC[10]][FC[CC[38]]], FC[CC[10]][FC[CC[38]] + CC[9]] + CC[ … [truncated]
+                   return FC[CC[15]]
+                 }, console.log(FC[CC[19]]))
```

#### 10979. `bundles/bloxd.io/main.js` (Changed code · before: `L138299-L138304` → after: `L138096-L138097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138096-L138097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138096-L138097) · [Before (L138299-L138304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138299-L138304)

```diff
-             }(), console.log(aU[UU[26]]))
-           }(), EU[UU[2]] <= UU[1] ? UU[6] : (EU[UU[1]] + EU[UU[2]]) % UU[6]),
-           RU = function(pU) {
-             let aU = arguments[UU[0]] > UU[2] && arguments[UU[2]] !== UU[59] ? arguments[UU[2]] : UU[73];
-             var EU;
-             (Date.now() + Math.round(Math.random()) & UU[2]) !== UU[1] && (aU ? qU = lU((EU = qU) !== UU[46] && EU !== void UU[1] ? EU : cU, pU) : (qU !== UU[46] && (qU = lU(qU, pU)), cU = lU(cU, pU)))
+               "K8JHCT" in FC && yC()
+             }
```

#### 10980. `bundles/bloxd.io/main.js` (Changed code · before: `L138311` → after: `L138104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138104) · [Before (L138311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138311)

```diff
-           if (EU[UU[0]] = UU[1], vU !== UU[46]) {
+           if (IC[CC[4]] = CC[5], zC !== CC[31]) {
```

#### 10981. `bundles/bloxd.io/main.js` (Changed code · before: `L138313-L138328` → after: `L138106-L138121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138106-L138121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138106-L138121) · [Before (L138313-L138328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138313-L138328)

```diff
-               FU(pU[UU[0]] = UU[1], pU[UU[7]] = function(...aU) {
-                 return aU[UU[0]] = UU[3], pU[UU[23]]({}, aU[UU[1]], aU[UU[2]])
-               }, pU[UU[23]] = function(...aU) {
-                 if (FU(aU[UU[0]] = UU[4], aU[UU[4]] = {}), aU[UU[1]][aU[UU[2]] + aU[UU[3]]] !== UU[59]) return aU[UU[1]][aU[UU[2]] + aU[UU[3]]];
-                 if (aU[UU[2]] === aU[UU[3]]) return UU[81];
-                 for (aU[UU[23]] = UU[1]; aU[UU[23]] < aU[UU[2]].length; aU[UU[23]]++) aU[UU[4]][aU[UU[2]][aU[UU[23]]]] === UU[59] && (aU[UU[4]][aU[UU[2]][aU[UU[23]]]] = UU[1]), aU[UU[4]][aU[UU[3]][aU[UU[23]]]] === UU[59] && (aU[UU[4]][aU[UU[3]][aU[UU[23]]]] = UU[1]), FU(aU[UU[4]] … [truncated]
-                 for (aU[UU[15]] in aU[UU[4]])
-                   if (aU[UU[4]][aU[UU[15]]] !== UU[1]) return aU[UU[1]][aU[UU[2]] + aU[UU[3]]] = UU[73], UU[73];
-                 for (aU[UU[47]] = UU[2]; aU[UU[47]] < aU[UU[2]].length; aU[UU[47]]++)
-                   if (pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(UU[1], aU[UU[47]]), aU[UU[3]].substr(UU[1], aU[UU[47]])) && pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(aU[UU[47]]), aU[UU[3]].substr(aU[UU[47]])) || pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(UU[1], aU[UU[47]]), aU[UU[3]].subst … [truncated]
-                 return aU[UU[1]][aU[UU[2]] + aU[UU[3]]] = UU[73], UU[73]
-               }, console.log(pU[UU[7]]))
-             }
-             return "tzIo6D" in aU && DU(), vU
-           }
-           FU(vU = UU[73], EU[UU[23]] = UU[46]);
+               HC(FC[CC[4]] = CC[5], FC[CC[67]] = function(...zC) {
+                 return zC[CC[4]] = CC[6], FC[CC[10]]({}, zC[CC[5]], zC[CC[9]])
+               }, FC[CC[10]] = function(...zC) {
+                 if (HC(zC[CC[4]] = CC[7], zC[CC[65]] = {}), zC[CC[5]][zC[CC[9]] + zC[CC[6]]] !== CC[58]) return zC[CC[5]][zC[CC[9]] + zC[CC[6]]];
+                 if (zC[CC[9]] === zC[CC[6]]) return CC[26];
+                 for (zC[CC[10]] = CC[5]; zC[CC[10]] < zC[CC[9]].length; zC[CC[10]]++) zC[CC[65]][zC[CC[9]][zC[CC[10]]]] === CC[58] && (zC[CC[65]][zC[CC[9]][zC[CC[10]]]] = CC[5]), zC[CC[65]][zC[CC[6]][zC[CC[10]]]] === CC[58] && (zC[CC[65]][zC[CC[6]][zC[CC[10]]]] = CC[5]), HC(zC[CC … [truncated]
+                 for (zC[CC[66]] in zC[CC[65]])
+                   if (zC[CC[65]][zC[CC[66]]] !== CC[5]) return zC[CC[5]][zC[CC[9]] + zC[CC[6]]] = CC[20], CC[20];
+                 for (zC[CC[37]] = CC[9]; zC[CC[37]] < zC[CC[9]].length; zC[CC[37]]++)
+                   if (FC[CC[10]](zC[CC[5]], zC[CC[9]].substr(CC[5], zC[CC[37]]), zC[CC[6]].substr(CC[5], zC[CC[37]])) && FC[CC[10]](zC[CC[5]], zC[CC[9]].substr(zC[CC[37]]), zC[CC[6]].substr(zC[CC[37]])) || FC[CC[10]](zC[CC[5]], zC[CC[9]].substr(CC[5], zC[CC[37]]), zC[CC[6]].subst … [truncated]
+                 return zC[CC[5]][zC[CC[9]] + zC[CC[6]]] = CC[20], CC[20]
+               }, console.log(FC[CC[67]]))
+             }
+             return "fRfIfM" in FC && vC(), zC
+           }
+           HC(zC = CC[20], IC[CC[68]] = CC[31]);
```

#### 10982. `bundles/bloxd.io/main.js` (Changed code · before: `L138331-L138337` → after: `L138124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138124) · [Before (L138331-L138337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138331-L138337)

```diff
-               FU(pU[UU[0]] = UU[1], pU[UU[12]] = function(...pU) {
-                 for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = UU[1], pU[-UU[190]] = {}, pU[UU[4]] = UU[1], pU[UU[47]] = UU[1], pU[UU[25]] = UU[1], pU[UU[18]] = pU[UU[1]].length), pU[UU[91]] = UU[1]; pU[UU[91]] < pU[UU[18]]; pU[UU[91]]++) {
-                   for (FU(pU[-UU[190]] = {}, pU[UU[4]] = UU[1], pU[UU[47]] = UU[2]), pU[UU[6]] = pU[UU[91]] + UU[2]; pU[UU[6]] < pU[UU[18]]; pU[UU[6]]++) pU[UU[1]][pU[UU[91]]].x !== pU[UU[1]][pU[UU[6]]].x || pU[UU[1]][pU[UU[91]]].y !== pU[UU[1]][pU[UU[6]]].y ? (pU[UU[1]][pU[UU[91 … [truncated]
-                   FU(pU[UU[4]] += pU[UU[47]], pU[UU[12]] = Math.max(pU[UU[12]], pU[UU[4]]))
-                 }
-                 return pU[UU[12]]
-               }, console.log(pU[UU[12]]))
+               FC[CC[4]] = CC[5]
```

#### 10983. `bundles/bloxd.io/main.js` (Changed code · before: `L138339-L138361` → after: `L138126-L138127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138126-L138127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138126-L138127) · [Before (L138339-L138361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138339-L138361)

```diff
-             "Lf9j70" in aU && AU(), EU[UU[23]] = window.Error
-           } catch {
-             function nU(...pU) {
-               function aU(...pU) {
-                 return pU[UU[0]] = UU[2], pU[UU[1]][UU[2]] * UU[88] + (pU[UU[1]][UU[1]] < UU[1] ? UU[87] | pU[UU[1]][UU[1]] : pU[UU[1]][UU[1]])
-               }
- 
-               function EU(...pU) {
-                 switch (pU[UU[0]] = UU[2], ((pU[UU[1]] & UU[87]) !== UU[1]) * UU[2] + (pU[UU[1]] < UU[1]) * UU[3]) {
-                   case UU[1]:
-                     return [pU[UU[1]] % UU[87], Math.trunc(pU[UU[1]] / UU[88])];
-                   case UU[2]:
-                     return [pU[UU[1]] % UU[87] - UU[87], Math.trunc(pU[UU[1]] / UU[88]) + UU[2]];
-                   case UU[3]:
-                     return [((pU[UU[1]] + UU[87]) % UU[87] + UU[87]) % UU[87], Math.round(pU[UU[1]] / UU[88])];
-                   case UU[4]:
- ... (7 more removed lines; see GitHub link above)
+             "LJ172ho" in FC && pC(), IC[CC[68]] = window.Error
+           } catch {}
```

#### 10984. `bundles/bloxd.io/main.js` (Changed code · before: `L138363-L138371` → after: `L138129-L138138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138129-L138138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138129-L138138) · [Before (L138363-L138371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138363-L138371)

```diff
-             let MU, KU, VU = UU[73],
-               bU = UU[73];
-             Object[UU[202] + UU[203] + UU[204]](window, "BABYLO" + UU[193], {
-               [UU[205]]: () => {
-                 if ("kPxx8W" in aU && function(...pU) {
-                     FU(pU[UU[0]] = UU[1], pU[-UU[65]] = function(...pU) {
-                       for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = UU[1], pU[UU[23]] = {}, pU[UU[15]] = UU[1], pU[UU[192]] = UU[1], pU[UU[20]] = UU[1], pU[UU[18]] = pU[UU[1]].length), pU[UU[38]] = UU[1]; pU[UU[38]] < pU[UU[18]]; pU[UU[38]]++) {
-                         for (FU(pU[UU[23]] = {}, pU[UU[15]] = UU[1], pU[UU[192]] = UU[2]), pU[UU[6]] = pU[UU[38]] + UU[2]; pU[UU[6]] < pU[UU[18]]; pU[UU[6]]++) pU[UU[1]][pU[UU[38]]].x !== pU[UU[1]][pU[UU[6]]].x || pU[UU[1]][pU[UU[38]]].y !== pU[UU[1]][pU[UU[6]]].y ? (pU[UU[1]][pU … [truncated]
-                         FU(pU[UU[15]] += pU[UU[192]], pU[UU[12]] = Math.max(pU[UU[12]], pU[UU[15]]))
+             let nC, MC, NC = CC[20],
+               iC = CC[20];
+             Object[CC[97] + CC[98] + CC[99]](window, "BABYLON", {
+               [CC[100]]: (...zC) => {
+                 if (zC[CC[4]] = CC[5], iC) {
+                   function wC() {
+                     ! function(...FC) {
+                       function zC(...FC) {
+                         for (HC(FC[CC[4]] = CC[9], FC[CC[19]] = [], FC[CC[69]] = CC[5], FC[CC[15]] = FC[CC[5]].length, FC[-CC[70]] = CC[58], FC[CC[71]] = CC[58]); FC[CC[69]] < FC[CC[15]];) HC(FC[-CC[70]] = FC[CC[5]].charCodeAt(FC[CC[69]]++), FC[-CC[70]] >= CC[77] && FC[-CC[70]] < … [truncated]
+                         return FC[CC[19]]
```

#### 10985. `bundles/bloxd.io/main.js` (Changed code · before: `L138474-L138484` → after: `L138141-L138144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138141-L138144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138141-L138144) · [Before (L138474-L138484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138474-L138484)

```diff
-                         function VU(...pU) {
-                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ ~pU[UU[1]] & pU[UU[3]]
-                         }
- 
-                         function bU(...pU) {
-                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ pU[UU[1]] & pU[UU[3]] ^ pU[UU[2]] & pU[UU[3]]
-                         }
- 
-                         function CU(...pU) {
-                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[3]) ^ MU(pU[UU[1]], UU[70]) ^ MU(pU[UU[1]], UU[111])
-                         }
+                       function IC(...zC) {
+                         for (HC(zC[CC[4]] = CC[9], zC[-CC[42]] = zC[CC[5]].length, zC[-CC[73]] = -CC[9], zC[CC[7]] = CC[58], zC[CC[12]] = ""); ++zC[-CC[73]] < zC[-CC[42]];) zC[CC[7]] = zC[CC[5]][zC[-CC[73]]], zC[CC[7]] > 65535 && HC(zC[CC[7]] -= CC[74], zC[CC[12]] += FC[-CC[75]]( … [truncated]
+                         return zC[CC[12]]
+                       }
```

#### 10986. `bundles/bloxd.io/main.js` (Changed code · before: `L138486-L138488` → after: `L138146-L138148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138146-L138148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138146-L138148) · [Before (L138486-L138488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138486-L138488)

```diff
-                         function rU(...pU) {
-                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[21]) ^ MU(pU[UU[1]], UU[52]) ^ MU(pU[UU[1]], UU[112])
-                         }
+                       function wC(...FC) {
+                         if (FC[CC[4]] = CC[9], FC[CC[5]] >= CC[77] && FC[CC[5]] <= 57343) throw Error("Lone surrogate U+" + FC[CC[5]].toString(16).toUpperCase() + " is not a scalar value")
+                       }
```

#### 10987. `bundles/bloxd.io/main.js` (Changed code · before: `L138490-L138492` → after: `L138150-L138152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138150-L138152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138150-L138152) · [Before (L138490-L138492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138490-L138492)

```diff
-                         function TU(...pU) {
-                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[38]) ^ MU(pU[UU[1]], UU[39]) ^ KU(pU[UU[1]], UU[4])
-                         }
+                       function cC(...zC) {
+                         return zC[CC[4]] = CC[6], FC[-CC[75]](zC[CC[5]] >> zC[CC[9]] & CC[80] | CC[81])
+                       }
```

#### 10988. `bundles/bloxd.io/main.js` (Changed code · before: `L138494-L138496` → after: `L138154-L138156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138154-L138156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138154-L138156) · [Before (L138494-L138496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138494-L138496)

```diff
-                         function fU(...pU) {
-                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[102]) ^ MU(pU[UU[1]], UU[41]) ^ KU(pU[UU[1]], UU[40])
-                         }
+                       function gC(...zC) {
+                         return zC[CC[4]] = CC[9], (4294967168 & zC[CC[5]]) == CC[5] ? FC[-CC[75]](zC[CC[5]]) : (zC[CC[71]] = "", (4294965248 & zC[CC[5]]) == CC[5] ? zC[CC[71]] = FC[-CC[75]](zC[CC[5]] >> CC[27] & CC[89] | CC[85]) : (4294901760 & zC[CC[5]]) == CC[5] ? HC(wC(zC[CC[5 … [truncated]
+                       }
```

#### 10989. `bundles/bloxd.io/main.js` (Changed code · before: `L138498-L138505` → after: `L138158-L138162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138158-L138162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138158-L138162) · [Before (L138498-L138505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138498-L138505)

```diff
-                         function WU(...pU) {
-                           var EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU;
-                           for (FU(pU[UU[0]] = UU[3], pU[UU[3]] = new Array(UU[182], -UU[183], UU[184], -UU[185], UU[186], -UU[187], UU[188], UU[189]), pU[UU[51]] = new Array(UU[42])), FU(pU[UU[1]][pU[UU[2]] >> UU[20]] |= UU[30] << UU[37] - pU[UU[2]] % UU[35], pU[UU[1]][(pU[UU[2]] … [truncated]
-                             for (FU(EU = pU[UU[3]][UU[1]], cU = pU[UU[3]][UU[2]], XU = pU[UU[3]][UU[3]], dU = pU[UU[3]][UU[4]], HU = pU[UU[3]][UU[9]], sU = pU[UU[3]][UU[20]], hU = pU[UU[3]][UU[21]], DU = pU[UU[3]][UU[38]]), AU = UU[1]; AU < UU[42]; AU++) FU(AU < UU[7] ? pU[UU[51] … [truncated]
-                             FU(pU[UU[3]][UU[1]] = qU(EU, pU[UU[3]][UU[1]]), pU[UU[3]][UU[2]] = qU(cU, pU[UU[3]][UU[2]]), pU[UU[3]][UU[3]] = qU(XU, pU[UU[3]][UU[3]]), pU[UU[3]][UU[4]] = qU(dU, pU[UU[3]][UU[4]]), pU[UU[3]][UU[9]] = qU(HU, pU[UU[3]][UU[9]]), pU[UU[3]][UU[20]] = qU(s … [truncated]
-                           }
-                           return pU[UU[3]]
-                         }
+                       function yC(...zC) {
+                         if (zC[CC[4]] = CC[5], FC[CC[83]] >= FC[CC[15]]) throw Error(CC[87]);
+                         if (HC(zC[CC[84]] = FC[CC[37]][FC[CC[83]]] & CC[88], FC[CC[83]]++), (zC[CC[84]] & CC[85]) == CC[81]) return zC[CC[84]] & CC[80];
+                         throw Error(CC[90])
+                       }
```

#### 10990. `bundles/bloxd.io/main.js` (Changed code · before: `L138507-L138508` → after: `L138164-L138170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138164-L138170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138164-L138170) · [Before (L138507-L138508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138507-L138508)

```diff
-                         function qU(...pU) {
-                           return FU(pU[UU[0]] = UU[3], pU[-UU[197]] = (pU[UU[1]] & UU[43]) + (pU[UU[2]] & UU[43]), pU[UU[4]] = (pU[UU[1]] >> UU[7]) + (pU[UU[2]] >> UU[7]) + (pU[-UU[197]] >> UU[7])), pU[UU[4]] << UU[7] | pU[-UU[197]] & UU[43]
+                       function kC(...zC) {
+                         if (HC(zC[CC[4]] = CC[5], zC[-CC[86]] = CC[58], zC[CC[9]] = CC[58], zC[-CC[92]] = CC[58], zC[CC[37]] = CC[58], zC[CC[38]] = CC[58]), FC[CC[83]] > FC[CC[15]]) throw Error(CC[87]);
+                         if (FC[CC[83]] == FC[CC[15]]) return CC[20];
+                         if (HC(zC[-CC[86]] = FC[CC[37]][FC[CC[83]]] & CC[88], FC[CC[83]]++), (zC[-CC[86]] & CC[81]) == CC[5]) return zC[-CC[86]];
+                         if ((zC[-CC[86]] & CC[86]) == CC[85]) {
+                           if (HC(zC[CC[9]] = yC(), zC[CC[38]] = (zC[-CC[86]] & CC[89]) << CC[27] | zC[CC[9]]), zC[CC[38]] >= CC[81]) return zC[CC[38]];
+                           throw Error(CC[90])
```

#### 10991. `bundles/bloxd.io/main.js` (Changed code · before: `L138510-L138520` → after: `L138172-L138174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138172-L138174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138172-L138174) · [Before (L138510-L138520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138510-L138520)

```diff
-                         return FU(aU[UU[0]] = UU[1], aU[UU[15]] = UU[1], aU[UU[47]] = ""), aU[UU[25]] = new Array(UU[118], UU[119], -UU[120], -UU[121], UU[122], UU[123], -UU[124], -UU[125], -UU[126], UU[127], UU[128], UU[129], UU[130], -UU[131], -UU[132], -UU[133], -UU[134], -UU[ … [truncated]
-                           hex: function(...pU) {
-                             return pU[UU[0]] = UU[2], HU(XU(vU(pU[UU[1]])))
-                           },
-                           b64: EU,
-                           any: cU,
-                           hex_hmac: function(...pU) {
-                             return pU[UU[0]] = UU[3], HU(dU(vU(pU[UU[1]]), vU(pU[UU[2]])))
-                           },
-                           b64_hmac: EU,
-                           any_hmac: cU
+                         if ((zC[-CC[86]] & CC[91]) == CC[86]) {
+                           if (HC(zC[CC[9]] = yC(), zC[-CC[92]] = yC(), zC[CC[38]] = (zC[-CC[86]] & CC[93]) << CC[79] | zC[CC[9]] << CC[27] | zC[-CC[92]]), zC[CC[38]] >= 2048) return wC(zC[CC[38]]), zC[CC[38]];
+                           throw Error(CC[90])
```

#### 10992. `bundles/bloxd.io/main.js` (Changed code · before: `L138522-L138524` → after: `L138176-L138187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138176-L138187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138176-L138187) · [Before (L138522-L138524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138522-L138524)

```diff
-                       }(), console.log(aU[UU[15]]))
-                     }
-                     "MnlP5y2" in aU && KU()
+                         if ((zC[-CC[86]] & CC[82]) == CC[91] && (HC(zC[CC[9]] = yC(), zC[-CC[92]] = yC(), zC[CC[37]] = yC(), zC[CC[38]] = (zC[-CC[86]] & CC[57]) << CC[94] | zC[CC[9]] << CC[79] | zC[-CC[92]] << CC[27] | zC[CC[37]]), zC[CC[38]] >= CC[74] && zC[CC[38]] <= 1114111))  … [truncated]
+                         throw Error("Invalid UTF-8 detected")
+                       }
+                       HC(FC[CC[4]] = CC[9], FC[-CC[75]] = String.fromCharCode), HC(FC[CC[37]] = CC[58], FC[CC[15]] = CC[58], FC[CC[83]] = CC[58]), HC(FC[CC[5]].version = "3.0.0", FC[CC[5]].encode = function(...FC) {
+                         for (HC(FC[CC[4]] = CC[9], FC[CC[19]] = zC(FC[CC[5]]), FC[CC[10]] = FC[CC[19]].length, FC[-CC[82]] = -CC[9], FC[CC[12]] = CC[58], FC[CC[17]] = ""); ++FC[-CC[82]] < FC[CC[10]];) HC(FC[CC[12]] = FC[CC[19]][FC[-CC[82]]], FC[CC[17]] += gC(FC[CC[12]]));
+                         return FC[CC[17]]
+                       }, FC[CC[5]].decode = function(...wC) {
+                         for (HC(wC[CC[4]] = CC[9], FC[CC[37]] = zC(wC[CC[5]]), FC[CC[15]] = FC[CC[37]].length, FC[CC[83]] = CC[5], wC[CC[19]] = [], wC[CC[6]] = CC[58]);
+                           (wC[CC[6]] = kC()) !== CC[20];) wC[CC[19]].push(wC[CC[6]]);
+                         return IC(wC[CC[19]])
+                       })
+                     }("undefined" === typeof exports ? this.utf8 = {} : exports)
```

#### 10993. `bundles/bloxd.io/main.js` (Changed code · before: `L138526` → after: `L138189-L138213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138189-L138213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138189-L138213) · [Before (L138526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138526)

```diff
-                   vU = WU(cU);
+                   return "MXyScN" + CC[61] in FC && wC(), aC(CC[5]), nC
+                 }
+                 HC(iC = CC[26], zC[CC[19]] = "", zC[CC[96]] = CC[31], zC[CC[15]] = fC);
+                 try {
+                   try {
+                     const vC = IC[CC[68]] === CC[31] ? CC[58] : (new IC[CC[68]]).stack;
+                     if ("string" === typeof vC) {
+                       function pC(...FC) {
+                         HC(FC[CC[4]] = CC[5], FC[CC[95]] = function(...zC) {
+                           return zC[CC[4]] = CC[6], FC[CC[37]]({}, zC[CC[5]], zC[CC[9]])
+                         }, FC[CC[37]] = function(...zC) {
+                           if (HC(zC[CC[4]] = CC[7], zC[CC[19]] = {}), zC[CC[5]][zC[CC[9]] + zC[CC[6]]] !== CC[58]) return zC[CC[5]][zC[CC[9]] + zC[CC[6]]];
+                           if (zC[CC[9]] === zC[CC[6]]) return CC[26];
+                           for (zC[CC[10]] = CC[5]; zC[CC[10]] < zC[CC[9]].length; zC[CC[10]]++) zC[CC[19]][zC[CC[9]][zC[CC[10]]]] === CC[58] && (zC[CC[19]][zC[CC[9]][zC[CC[10]]]] = CC[5]), zC[CC[19]][zC[CC[6]][zC[CC[10]]]] === CC[58] && (zC[CC[19]][zC[CC[6]][zC[CC[10]]]] = CC[5]) … [truncated]
+                           for (zC[CC[82]] in zC[CC[19]])
+                             if (zC[CC[19]][zC[CC[82]]] !== CC[5]) return zC[CC[5]][zC[CC[9]] + zC[CC[6]]] = CC[20], CC[20];
+ ... (9 more added lines; see GitHub link above)
```

#### 10994. `bundles/bloxd.io/main.js` (Changed code · before: `L138528` → after: `L138215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138215) · [Before (L138528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138528)

```diff
-                     (vU === fU && !VU ? HU === UU[46] : vU !== TU && XU === UU[46]) && (DU = document.currentScript)
+                     (zC[CC[15]] === SC && !NC ? yC === CC[31] : zC[CC[15]] !== UC && cC === CC[31]) && (zC[CC[96]] = document.currentScript)
```

#### 10995. `bundles/bloxd.io/main.js` (Changed code · before: `L138531-L138550` → after: `L138218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138218) · [Before (L138531-L138550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138531-L138550)

```diff
-                   bU = UU[73]
-                 }
-                 if (vU === TU) return hU++, MU;
-                 if (vU === fU && !VU) {
-                   function CU(...pU) {
-                     FU(pU[UU[0]] = UU[1], pU[UU[15]] = function(...pU) {
-                       for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = pU[UU[1]].length, pU[UU[80]] = [], pU[UU[15]] = UU[1], pU[-UU[198]] = UU[1], pU[UU[1]].sort(((UU, pU) => UU - pU))), pU[UU[95]] = UU[1]; pU[UU[95]] < pU[UU[12]]; pU[UU[95]]++)
-                         if (!(pU[UU[95]] > UU[1] && pU[UU[1]][pU[UU[95]]] === pU[UU[1]][pU[UU[95]] - UU[2]]))
-                           for (FU(pU[UU[15]] = pU[UU[95]] + UU[2], pU[-UU[198]] = pU[UU[12]] - UU[2]); pU[UU[15]] < pU[-UU[198]];)
-                             if (pU[UU[1]][pU[UU[95]]] + pU[UU[1]][pU[UU[15]]] + pU[UU[1]][pU[-UU[198]]] < UU[1]) pU[UU[15]]++;
-                             else if (pU[UU[1]][pU[UU[95]]] + pU[UU[1]][pU[UU[15]]] + pU[UU[1]][pU[-UU[198]]] > UU[1]) pU[-UU[198]]--;
-                       else {
-                         for (pU[UU[80]].push([pU[UU[1]][pU[UU[95]]], pU[UU[1]][pU[UU[15]]], pU[UU[1]][pU[-UU[198]]]]); pU[UU[15]] < pU[-UU[198]] && pU[UU[1]][pU[UU[15]]] === pU[UU[1]][pU[UU[15]] + UU[2]];) pU[UU[15]]++;
-                         for (; pU[UU[15]] < pU[-UU[198]] && pU[UU[1]][pU[-UU[198]]] === pU[UU[1]][pU[-UU[198]] - UU[2]];) pU[-UU[198]]--;
-                         FU(pU[UU[15]]++, pU[-UU[198]]--)
-                       }
- ... (4 more removed lines; see GitHub link above)
+                   iC = CC[20]
```

#### 10996. `bundles/bloxd.io/main.js` (Changed code · before: `L138552` → after: `L138220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138220) · [Before (L138552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138552)

```diff
-                 return RU(UU[1]), XU === UU[46] && FU(XU = cU, dU = DU), MU
+                 return zC[CC[15]] === UC ? (GC++, nC) : zC[CC[15]] !== SC || NC ? (aC(CC[5]), cC === CC[31] && HC(cC = zC[CC[19]], gC = zC[CC[96]]), nC) : (aC(CC[5], CC[26]), yC === CC[31] && HC(yC = zC[CC[19]], kC = zC[CC[96]]), nC)
```

#### 10997. `bundles/bloxd.io/main.js` (Changed code · before: `L138554-L138590` → after: `L138222-L138223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138222-L138223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138222-L138223) · [Before (L138554-L138590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138554-L138590)

```diff
-               [UU[206]]: (...pU) => {
-                 if (pU[UU[0]] = UU[2], "HOsKCH" in aU && function(...pU) {
-                     pU[UU[0]] = UU[1]
-                   }(), VU = UU[81], qU !== UU[46] && FU(cU = qU, qU = UU[46]), HU !== UU[46] && XU === UU[46]) {
-                   function EU(...pU) {
-                     function aU(...pU) {
-                       if (pU[UU[0]] = UU[2], !pU[UU[1]]) return -UU[2];
-                       const EU = aU(pU[UU[1]].left),
-                         cU = aU(pU[UU[1]].right),
-                         XU = Math.abs(EU - cU);
-                       if (EU === 1 / 0 || cU === 1 / 0 || XU > UU[2]) return 1 / 0;
-                       return Math.max(EU, cU) + UU[2]
-                     }
-                     pU[UU[0]] = UU[1], window.__GLOBAL__HELPERS__ = {
-                       buildCharacterMap: function(...pU) {
-                         pU[UU[0]] = UU[2];
- ... (21 more removed lines; see GitHub link above)
+               [CC[101]]: (...FC) => {
+                 HC(FC[CC[4]] = CC[9], NC = CC[26]), WC !== CC[31] && HC(wC = WC, WC = CC[31]), yC !== CC[31] && cC === CC[31] && HC(cC = yC, gC = kC, yC = CC[31], kC = CC[31]), HC(aC(CC[9]), nC = FC[CC[5]])
```

#### 10998. `bundles/bloxd.io/main.js` (Changed code · before: `L138592-L138595` → after: `L138225-L138228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138225-L138228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138225-L138228) · [Before (L138592-L138595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138592-L138595)

```diff
-             }), FU(Object[UU[202] + UU[203] + UU[204]](window, "GpuPipelineInterface", {
-               [UU[205]]: () => (RU(UU[3]), KU),
-               [UU[206]]: (...pU) => {
-                 FU(pU[UU[0]] = UU[2], RU(UU[9]), KU = pU[UU[1]])
+             }), HC(Object[CC[97] + CC[98] + CC[99]](window, "GpuPipelineInterface", {
+               [CC[100]]: () => (aC(CC[6]), MC),
+               [CC[101]]: (...FC) => {
+                 HC(FC[CC[4]] = CC[9], aC(CC[12]), MC = FC[CC[5]])
```

#### 10999. `bundles/bloxd.io/main.js` (Changed code · before: `L138597` → after: `L138230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138230) · [Before (L138597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138597)

```diff
-             }), vU = UU[81])
+             }), zC = CC[26])
```

#### 11000. `bundles/bloxd.io/main.js` (Changed code · before: `L138602` → after: `L138235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138235) · [Before (L138602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138602)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , (CC, FC, zC) => {
```

#### 11001. `bundles/bloxd.io/main.js` (Changed code · before: `L138604-L138605` → after: `L138237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138237) · [Before (L138604-L138605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138604-L138605)

```diff
-         b: () => hU,
-         e: () => HU,
+         d: () => GC,
```

#### 11002. `bundles/bloxd.io/main.js` (Changed code · before: `L138607` → after: `L138239-L138240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138239-L138240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138239-L138240) · [Before (L138607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138607)

```diff
-         k: () => sU
+         k: () => cC,
+         l: () => kC
```

#### 11003. `bundles/bloxd.io/main.js` (Changed code · before: `L138609-L138610` → after: `L138242-L138243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138242-L138243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138242-L138243) · [Before (L138609-L138610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138609-L138610)

```diff
-       var EU = aU(2791),
-         cU = aU(5093);
+       var IC = zC(2778),
+         wC = zC(5096);
```

#### 11004. `bundles/bloxd.io/main.js` (Changed code · before: `L138614-L138618` → after: `L138247-L138251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138247-L138251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138247-L138251) · [Before (L138614-L138618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138614-L138618)

```diff
-         const pU = (0, cU.h)("_spectatorHud"),
-           aU = (0, cU.h)("respawnButtonText"),
-           EU = (0, cU.h)("creative"),
-           XU = (0, cU.h)("gameCamera");
-         return null !== (null !== (UU = null === pU || void 0 === pU ? void 0 : pU.watching) && void 0 !== UU ? UU : null) || dU({
+         const FC = (0, wC.l)("_spectatorHud"),
+           zC = (0, wC.l)("respawnButtonText"),
+           IC = (0, wC.l)("creative"),
+           cC = (0, wC.l)("gameCamera");
+         return null !== (null !== (CC = null === FC || void 0 === FC ? void 0 : FC.watching) && void 0 !== CC ? CC : null) || gC({
```

#### 11005. `bundles/bloxd.io/main.js` (Changed code · before: `L138628` → after: `L138261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138261) · [Before (L138628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138628)

```diff
-         return null === (null !== (pU = UU.hud) && void 0 !== pU ? pU : null) && UU.creative && "sessionBasedGame:spectate" === UU.respawnButtonText && void 0 !== (null === (aU = UU.camera) || void 0 === aU ? void 0 : aU.switchSeq)
+         return null === (null !== (FC = CC.hud) && void 0 !== FC ? FC : null) && CC.creative && "sessionBasedGame:spectate" === CC.respawnButtonText && void 0 !== (null === (zC = CC.camera) || void 0 === zC ? void 0 : zC.switchSeq)
```

#### 11006. `bundles/bloxd.io/main.js` (Changed code · before: `L138632` → after: `L138265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138265) · [Before (L138632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138632)

```diff
-         return null !== (0, cU.h)("_spectatorHud")
+         return null !== (0, wC.l)("_spectatorHud")
```

#### 11007. `bundles/bloxd.io/main.js` (Changed code · before: `L138637` → after: `L138270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138270) · [Before (L138637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138637)

```diff
-         return null !== (null !== (UU = (0, cU.h)("_spectatorItems")) && void 0 !== UU ? UU : null)
+         return null !== (null !== (CC = (0, wC.l)("_spectatorItems")) && void 0 !== CC ? CC : null)
```

#### 11008. `bundles/bloxd.io/main.js` (Changed code · before: `L138642` → after: `L138275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138275) · [Before (L138642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138642)

```diff
-         return null !== (null !== (UU = EU.e.get("_spectatorItems")) && void 0 !== UU ? UU : null)
+         return null !== (null !== (CC = IC.d.get("_spectatorItems")) && void 0 !== CC ? CC : null)
```

#### 11009. `bundles/bloxd.io/main.js` (Changed code · before: `L138644` → after: `L138277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138277) · [Before (L138644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138644)

```diff
-     }, , , , , , , , (UU, pU, aU) => {
+     }, , , , , , , (CC, FC, zC) => {
```

#### 11010. `bundles/bloxd.io/main.js` (Changed code · before: `L138646-L138647` → after: `L138279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138279) · [Before (L138646-L138647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138646-L138647)

```diff
-         b: () => DU,
-         c: () => WU,
+         d: () => vC,
```

#### 11011. `bundles/bloxd.io/main.js` (Changed code · before: `L138653` → after: `L138286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138286) · [Before (L138653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138653)

```diff
-         p: () => nU
+         r: () => MC
```

#### 11012. `bundles/bloxd.io/main.js` (Changed code · before: `L138655` → after: `L138288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138288) · [Before (L138655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138655)

```diff
-       var EU = aU(428);
+       var IC = zC(450);
```

#### 11013. `bundles/bloxd.io/main.js` (Changed code · before: `L138678` → after: `L138311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138311) · [Before (L138678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138678)

```diff
-           nameColour: void 0 !== cU && cU in EU.o ? cU : null,
+           nameColour: void 0 !== wC && wC in IC.v ? wC : null,
```

#### 11014. `bundles/bloxd.io/main.js` (Changed code · before: `L138761` → after: `L138394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138394) · [Before (L138761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138761)

```diff
-           return dU.shown > EU ? dU : XU
+           return gC.shown > IC ? gC : cC
```

#### 11015. `bundles/bloxd.io/main.js` (Changed code · before: `L138767` → after: `L138400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138400) · [Before (L138767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138767)

```diff
-         const cU = Math.min(UU.length, pU.portrait ? HU : dU);
+         const wC = Math.min(CC.length, FC.portrait ? yC : gC);
```

#### 11016. `bundles/bloxd.io/main.js` (Changed code · before: `L138797` → after: `L138430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138430) · [Before (L138797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138797)

```diff
-               HU = XU.more > 0 && !EU ? aU : 0;
+               yC = cC.more > 0 && !IC ? zC : 0;
```

#### 11017. `bundles/bloxd.io/main.js` (Changed code · before: `L138805` → after: `L138438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138438) · [Before (L138805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138805)

```diff
-           cU = Math.min(UU.length, pU.portrait ? HU : dU),
+           wC = Math.min(CC.length, FC.portrait ? yC : gC),
```

#### 11018. `bundles/bloxd.io/main.js` (Changed code · before: `L138834-L138836` → after: `L138467-L138468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138467-L138468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138467-L138468) · [Before (L138834-L138836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138834-L138836)

```diff
-         g: () => VU,
-         j: () => lU,
-         l: () => RU,
+         i: () => tC,
+         k: () => aC,
```

#### 11019. `bundles/bloxd.io/main.js` (Changed code · before: `L138838-L138839` → after: `L138470-L138472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138470-L138472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138470-L138472) · [Before (L138838-L138839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138838-L138839)

```diff
-         p: () => TU,
-         s: () => rU,
+         o: () => PC,
+         q: () => SC,
+         u: () => UC,
```

#### 11020. `bundles/bloxd.io/main.js` (Changed code · before: `L138841` → after: `L138474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138474) · [Before (L138841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138841)

```diff
-         y: () => CU
+         z: () => fC
```

#### 11021. `bundles/bloxd.io/main.js` (Changed code · before: `L138843` → after: `L138476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138476) · [Before (L138843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138843)

```diff
-       var EU = aU(43);
+       var IC = zC(53);
```

#### 11022. `bundles/bloxd.io/main.js` (Changed code · before: `L138858-L138859` → after: `L138491-L138492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138491-L138492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138491-L138492) · [Before (L138858-L138859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138858-L138859)

```diff
-           const UU = EU.g.getItem(cU);
-           nU = "object" === typeof UU && null !== UU && "string" === typeof UU.picture ? UU : null
+           const CC = IC.k.getItem(wC);
+           MC = "object" === typeof CC && null !== CC && "string" === typeof CC.picture ? CC : null
```

#### 11023. `bundles/bloxd.io/main.js` (Changed code · before: `L138861` → after: `L138494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138494) · [Before (L138861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138861)

```diff
-         return UU.isYou && (null === (pU = nU) || void 0 === pU ? void 0 : pU.name) === UU.name ? nU : null
+         return CC.isYou && (null === (FC = MC) || void 0 === FC ? void 0 : FC.name) === CC.name ? MC : null
```

#### 11024. `bundles/bloxd.io/main.js` (Changed code · before: `L138871` → after: `L138504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138504) · [Before (L138871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138871)

```diff
-         return null !== (pU = XU.get(UU.name)) && void 0 !== pU ? pU : null === aU || !aU.figure && void 0 === aU.fit ? null : aU.picture
+         return null !== (FC = cC.get(CC.name)) && void 0 !== FC ? FC : null === zC || !zC.figure && void 0 === zC.fit ? null : zC.picture
```

#### 11025. `bundles/bloxd.io/main.js` (Changed code · before: `L138877` → after: `L138510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138510) · [Before (L138877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138877)

```diff
-         return EU || (null !== (pU = null === (aU = MU(UU)) || void 0 === aU ? void 0 : aU.nametag) && void 0 !== pU ? pU : null)
+         return IC || (null !== (FC = null === (zC = NC(CC)) || void 0 === zC ? void 0 : zC.nametag) && void 0 !== FC ? FC : null)
```

#### 11026. `bundles/bloxd.io/main.js` (Changed code · before: `L138904` → after: `L138537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138537) · [Before (L138904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138904)

```diff
-         if (MU < (null !== (aU = sU.get(UU.name)) && void 0 !== aU ? aU : Number.NEGATIVE_INFINITY)) return !1;
+         if (NC < (null !== (zC = kC.get(CC.name)) && void 0 !== zC ? zC : Number.NEGATIVE_INFINITY)) return !1;
```

#### 11027. `bundles/bloxd.io/main.js` (Changed code · before: `L138924` → after: `L138557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138557) · [Before (L138924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138924)

```diff
-           nU = dU, VU ? WU() : (vU = !1, EU.g.setItem(cU, dU))
+           MC = gC, tC ? WC() : (pC = !1, IC.k.setItem(wC, gC))
```

#### 11028. `bundles/bloxd.io/main.js` (Changed code · before: `L138938` → after: `L138571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138571) · [Before (L138938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138938)

```diff
-         vU && nU && (document.removeEventListener("visibilitychange", qU), window.removeEventListener("pagehide", lU), vU = !1, EU.g.setItem(cU, nU))
+         pC && MC && (document.removeEventListener("visibilitychange", VC), window.removeEventListener("pagehide", aC), pC = !1, IC.k.setItem(wC, MC))
```

#### 11029. `bundles/bloxd.io/main.js` (Changed code · before: `L138949` → after: `L138582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138582) · [Before (L138949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138949)

```diff
-         }, vU || EU.g.setItem(cU, nU))
+         }, pC || IC.k.setItem(wC, MC))
```

#### 11030. `bundles/bloxd.io/main.js` (Changed code · before: `L138951` → after: `L138584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138584) · [Before (L138951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138951)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , , , (CC, FC, zC) => {
```

#### 11031. `bundles/bloxd.io/main.js` (Changed code · before: `L138954-L138958` → after: `L138588-L138591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138588-L138591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138588-L138591) · [Before (L138954-L138958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138954-L138958)

```diff
-         e: () => AU,
-         f: () => hU,
-         g: () => nU,
-         j: () => sU,
-         m: () => MU
+         h: () => GC,
+         k: () => MC,
+         m: () => kC,
+         q: () => NC
```

#### 11032. `bundles/bloxd.io/main.js` (Changed code · before: `L138960` → after: `L138593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138593) · [Before (L138960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138960)

```diff
-       var EU = aU(76);
+       var IC = zC(81);
```

#### 11033. `bundles/bloxd.io/main.js` (Changed code · before: `L138990` → after: `L138623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138623) · [Before (L138990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L138990)

```diff
-         pU === XU && DU(null !== UU && void 0 !== UU ? UU : [])
+         FC === cC && vC(null !== CC && void 0 !== CC ? CC : [])
```

#### 11034. `bundles/bloxd.io/main.js` (Changed code · before: `L139004` → after: `L138637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138637) · [Before (L139004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139004)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , , , (CC, FC, zC) => {
```

#### 11035. `bundles/bloxd.io/main.js` (Changed code · before: `L139007` → after: `L138640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138640) · [Before (L139007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139007)

```diff
-         d: () => XU
+         f: () => cC
```

#### 11036. `bundles/bloxd.io/main.js` (Changed code · before: `L139009` → after: `L138642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138642) · [Before (L139009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139009)

```diff
-       var EU = aU(419);
+       var IC = zC(433);
```

#### 11037. `bundles/bloxd.io/main.js` (Changed code · before: `L139012` → after: `L138645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138645) · [Before (L139012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139012)

```diff
-         return `${UU.adType}_${UU.adId}`
+         return `${CC.adType}_${CC.adId}`
```

#### 11038. `bundles/bloxd.io/main.js` (Changed code · before: `L139016` → after: `L138649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138649) · [Before (L139016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139016)

```diff
-         return !(0, EU.d)(UU) || UU.includes("developer")
+         return !(0, IC.b)(CC) || CC.includes("developer")
```

#### 11039. `bundles/bloxd.io/main.js` (Changed code · before: `L139018` → after: `L138651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138651) · [Before (L139018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139018)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , , , , , , (CC, FC, zC) => {
```

#### 11040. `bundles/bloxd.io/main.js` (Changed code · before: `L139020-L139023` → after: `L138653-L138658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138653-L138658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138653-L138658) · [Before (L139020-L139023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139020-L139023)

```diff
-         B: () => lU,
-         F: () => cU,
-         I: () => qU,
-         b: () => rU,
+         A: () => WC,
+         D: () => PC,
+         E: () => aC,
+         G: () => wC,
+         J: () => VC,
+         c: () => UC,
```

#### 11041. `bundles/bloxd.io/main.js` (Changed code · before: `L139029` → after: `L138663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138663) · [Before (L139029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139029)

```diff
-         p: () => PU,
+         q: () => bC,
```

#### 11042. `bundles/bloxd.io/main.js` (Changed code · before: `L139031-L139032` → after: `L138665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138665) · [Before (L139031-L139032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139031-L139032)

```diff
-         u: () => WU,
-         x: () => fU
+         w: () => SC
```

#### 11043. `bundles/bloxd.io/main.js` (Changed code · before: `L139034` → after: `L138667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138667) · [Before (L139034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139034)

```diff
-       var EU = aU(76);
+       var IC = zC(81);
```

#### 11044. `bundles/bloxd.io/main.js` (Changed code · before: `L139089` → after: `L138722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138722) · [Before (L139089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139089)

```diff
-         return (null === (pU = HU) || void 0 === pU ? void 0 : pU.chatKey) === UU ? HU : null
+         return (null === (FC = yC) || void 0 === FC ? void 0 : FC.chatKey) === CC ? yC : null
```

#### 11045. `bundles/bloxd.io/main.js` (Changed code · before: `L139105` → after: `L138738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138738) · [Before (L139105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139105)

```diff
-         return `Fix this in your change: when it ran, the world showed ${1===pU.length?"this error":"these errors"}: ${pU.join(" ")}`
+         return `Fix this in your change: when it ran, the world showed ${1===FC.length?"this error":"these errors"}: ${FC.join(" ")}`
```

#### 11046. `bundles/bloxd.io/main.js` (Changed code · before: `L139109` → after: `L138742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138742) · [Before (L139109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139109)

```diff
-         return `Your change didn't go in, because the code wouldn't run at all: ${UU.join(" ")} Send the whole change again with that fixed.`
+         return `Your change didn't go in, because the code wouldn't run at all: ${CC.join(" ")} Send the whole change again with that fixed.`
```

#### 11047. `bundles/bloxd.io/main.js` (Changed code · before: `L139113` → after: `L138746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138746) · [Before (L139113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139113)

```diff
-         return `Fix this in your change: ${UU.join(" ")}`
+         return `Fix this in your change: ${CC.join(" ")}`
```

#### 11048. `bundles/bloxd.io/main.js` (Changed code · before: `L139122-L139123` → after: `L138755-L138756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138755-L138756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138755-L138756) · [Before (L139122-L139123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139122-L139123)

```diff
-         const aU = Math.max(1, Math.round(((null !== (pU = UU.endedAt) && void 0 !== pU ? pU : UU.ranAt) - UU.ranAt) / 1e3)),
-           EU = `Your change ran in your world for ${aU} ${1===aU?"second":"seconds"}`;
+         const zC = Math.max(1, Math.round(((null !== (FC = CC.endedAt) && void 0 !== FC ? FC : CC.ranAt) - CC.ranAt) / 1e3)),
+           IC = `Your change ran in your world for ${zC} ${1===zC?"second":"seconds"}`;
```

#### 11049. `bundles/bloxd.io/main.js` (Changed code · before: `L139126` → after: `L138759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138759) · [Before (L139126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139126)

```diff
-           text: `${EU} without an error.`
+           text: `${IC} without an error.`
```

#### 11050. `bundles/bloxd.io/main.js` (Changed code · before: `L139128-L139129` → after: `L138761-L138762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138761-L138762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138761-L138762) · [Before (L139128-L139129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139128-L139129)

```diff
-           title: 1 === UU.errors.length ? "Tested: it showed an error" : `Tested: it showed ${UU.errors.length} errors`,
-           text: `${EU} and showed: ${UU.errors.join(" ")}`
+           title: 1 === CC.errors.length ? "Tested: it showed an error" : `Tested: it showed ${CC.errors.length} errors`,
+           text: `${IC} and showed: ${CC.errors.join(" ")}`
```

#### 11051. `bundles/bloxd.io/main.js` (Changed code · before: `L139156` → after: `L138789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138789) · [Before (L139156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139156)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , , , , , , , , (CC, FC, zC) => {
```

#### 11052. `bundles/bloxd.io/main.js` (Changed code · before: `L139158-L139159` → after: `L138791-L138792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138791-L138792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138791-L138792) · [Before (L139158-L139159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139158-L139159)

```diff
-         d: () => sa,
-         b: () => Ha
+         g: () => yz,
+         e: () => gz
```

#### 11053. `bundles/bloxd.io/main.js` (Changed code · before: `L139161-L139163` → after: `L138794-L138796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138794-L138796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138794-L138796) · [Before (L139161-L139163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139161-L139163)

```diff
-       var EU = aU(76),
-         cU = aU(1609),
-         XU = aU(1423),
+       var IC = zC(81),
+         wC = zC(1598),
+         cC = zC(1420),
```

#### 11054. `bundles/bloxd.io/main.js` (Changed code · before: `L139165-L139166` → after: `L138798-L138799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138798-L138799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138798-L138799) · [Before (L139165-L139166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139165-L139166)

```diff
-         HU = aU(5548),
-         sU = aU(3212);
+         yC = zC(5531),
+         kC = zC(3209);
```

#### 11055. `bundles/bloxd.io/main.js` (Changed code · before: `L139176-L139183` → after: `L138809-L138816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138809-L138816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138809-L138816) · [Before (L139176-L139183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139176-L139183)

```diff
-       var DU = aU(7301),
-         vU = aU(7304),
-         AU = aU(106),
-         nU = aU(1628),
-         MU = aU(28),
-         KU = aU(2038),
-         VU = aU(1932),
-         bU = aU(6294);
+       var vC = zC(7311),
+         pC = zC(7320),
+         nC = zC(119),
+         MC = zC(1623),
+         NC = zC(29),
+         iC = zC(2028),
+         tC = zC(1918),
+         JC = zC(6287);
```

#### 11056. `bundles/bloxd.io/main.js` (Changed code · before: `L139188` → after: `L138821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138821) · [Before (L139188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139188)

```diff
-         const aU = (null !== (pU = UU.match(CU)) && void 0 !== pU ? pU : []).filter((UU => UU.length >= 6));
+         const zC = (null !== (FC = CC.match(fC)) && void 0 !== FC ? FC : []).filter((CC => CC.length >= 6));
```

#### 11057. `bundles/bloxd.io/main.js` (Changed code · before: `L139191` → after: `L138824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138824) · [Before (L139191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139191)

```diff
-       var TU = aU(1455);
+       var SC = zC(1449);
```

#### 11058. `bundles/bloxd.io/main.js` (Changed code · before: `L139198` → after: `L138831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138831) · [Before (L139198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139198)

```diff
-         const cU = (0, bU.b)(rU(aU ? `${pU} ${aU}` : pU));
+         const wC = (0, JC.e)(UC(zC ? `${FC} ${zC}` : FC));
```

#### 11059. `bundles/bloxd.io/main.js` (Changed code · before: `L139214` → after: `L138847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138847) · [Before (L139214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139214)

```diff
-       var WU = aU(153);
+       var WC = zC(169);
```

#### 11060. `bundles/bloxd.io/main.js` (Changed code · before: `L139226` → after: `L138859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138859) · [Before (L139226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139226)

```diff
-         return (0, WU.pd)(aU, XU) && (0, WU.pd)(EU, dU) && (0, WU.pd)(cU, HU)
+         return (0, WC.Zc)(zC, cC) && (0, WC.Zc)(IC, gC) && (0, WC.Zc)(wC, yC)
```

#### 11061. `bundles/bloxd.io/main.js` (Changed code · before: `L139228-L139245` → after: `L138861-L138878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138861-L138878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138861-L138878) · [Before (L139228-L139245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139228-L139245)

```diff
-       var lU = aU(2305),
-         RU = aU(2485),
-         FU = aU(2027),
-         PU = aU(2020),
-         IU = aU(1906),
-         ZU = aU(1651),
-         xU = aU(2018),
-         zU = aU(768),
-         BU = aU(6115),
-         uU = aU(7308),
-         YU = aU(7324),
-         NU = aU(6123),
-         LU = aU(2032),
-         GU = aU(89),
-         SU = aU(1320),
-         iU = aU(1550),
- ... (2 more removed lines; see GitHub link above)
+       var aC = zC(2282),
+         HC = zC(2470),
+         RC = zC(2009),
+         OC = zC(2e3),
+         bC = zC(1889),
+         xC = zC(1644),
+         ZC = zC(1992),
+         EC = zC(810),
+         QC = zC(6104),
+         DC = zC(7322),
+         uC = zC(7335),
+         qC = zC(6122),
+         dC = zC(2014),
+         hC = zC(98),
+         TC = zC(1345),
+         BC = zC(1535),
+ ... (2 more added lines; see GitHub link above)
```

#### 11062. `bundles/bloxd.io/main.js` (Changed code · before: `L139254` → after: `L138887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138887) · [Before (L139254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139254)

```diff
-         return (0, SU.e)(MU.e.get("gameState"))
+         return (0, TC.e)(NC.b.get("gameState"))
```

#### 11063. `bundles/bloxd.io/main.js` (Changed code · before: `L139258` → after: `L138891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138891) · [Before (L139258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139258)

```diff
-         oU || (oU = !0, (0, SU.d)(MU.e.get("gameState"), (() => {
+         KC || (KC = !0, (0, TC.c)(NC.b.get("gameState"), (() => {
```

#### 11064. `bundles/bloxd.io/main.js` (Changed code · before: `L139306` → after: `L138939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138939) · [Before (L139306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139306)

```diff
-           rootMargin: (0, iU.d)() ? "50%" : "200%"
+           rootMargin: (0, BC.e)() ? "50%" : "200%"
```

#### 11065. `bundles/bloxd.io/main.js` (Changed code · before: `L139323` → after: `L138956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138956) · [Before (L139323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139323)

```diff
-           yU = null, (0, eU.c)(), Xp()
+           sC = null, (0, mC.e)(), cF()
```

#### 11066. `bundles/bloxd.io/main.js` (Changed code · before: `L139330` → after: `L138963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138963) · [Before (L139330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139330)

```diff
-         if ("unasked" === Ep && (Ep = "free", (0, iU.d)() && (Ep = "held", (0, jU.f)((() => {
+         if ("unasked" === IF && (IF = "free", (0, BC.e)() && (IF = "held", (0, XC.i)((() => {
```

#### 11067. `bundles/bloxd.io/main.js` (Changed code · before: `L139363` → after: `L138996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L138996) · [Before (L139363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139363)

```diff
-         tU.has(UU) || (UU.firstScreen && (0, eU.g)(Hp), tU.set(UU, performance.now()), cp())
+         lC.has(CC) || (CC.firstScreen && (0, mC.f)(yF), lC.set(CC, performance.now()), wF())
```

#### 11068. `bundles/bloxd.io/main.js` (Changed code · before: `L139367` → after: `L139000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139000) · [Before (L139367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139367)

```diff
-         tU.delete(UU) && ((0, eU.c)(), Xp())
+         lC.delete(CC) && ((0, mC.e)(), cF())
```

#### 11069. `bundles/bloxd.io/main.js` (Changed code · before: `L139390` → after: `L139023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139023) · [Before (L139390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139390)

```diff
-           const hU = null !== (cU = null === aU ? null : EU.closest(aU)) && void 0 !== cU ? cU : EU,
+           const GC = null !== (wC = null === zC ? null : IC.closest(zC)) && void 0 !== wC ? wC : IC,
```

#### 11070. `bundles/bloxd.io/main.js` (Changed code · before: `L139399-L139415` → after: `L139032-L139048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139032-L139048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139032-L139048) · [Before (L139399-L139415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139399-L139415)

```diff
-       var vp = aU(1411),
-         Ap = aU(6086),
-         np = aU(5347),
-         Mp = aU(3328),
-         Kp = aU(7337),
-         Vp = aU(144),
-         bp = aU(125),
-         Cp = aU(2105),
-         rp = aU(871),
-         Tp = aU(1404),
-         fp = aU(2056),
-         Wp = aU(1482),
-         qp = aU(7346),
-         lp = aU(7355),
-         Rp = aU(1577),
-         Fp = aU(1618),
- ... (1 more removed lines; see GitHub link above)
+       var pF = zC(1413),
+         nF = zC(6071),
+         MF = zC(5334),
+         NF = zC(3322),
+         iF = zC(7357),
+         tF = zC(162),
+         JF = zC(142),
+         fF = zC(2107),
+         UF = zC(921),
+         SF = zC(1400),
+         PF = zC(2052),
+         WF = zC(1473),
+         VF = zC(7361),
+         aF = zC(7363),
+         HF = zC(1558),
+         RF = zC(1612),
+ ... (1 more added lines; see GitHub link above)
```

#### 11071. `bundles/bloxd.io/main.js` (Changed code · before: `L139418` → after: `L139051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139051) · [Before (L139418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139418)

```diff
-         if (null === UU || !(0, qp.q)(UU)) return null;
+         if (null === CC || !(0, VF.s)(CC)) return null;
```

#### 11072. `bundles/bloxd.io/main.js` (Changed code · before: `L139449` → after: `L139082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139082) · [Before (L139449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139449)

```diff
-         return Tp.d.some((pU => pU === UU.gameNameWithVariation)) ? null : UU.gameNameWithVariation
+         return SF.c.some((FC => FC === CC.gameNameWithVariation)) ? null : CC.gameNameWithVariation
```

#### 11073. `bundles/bloxd.io/main.js` (Changed code · before: `L139457-L139458` → after: `L139090-L139091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139090-L139091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139090-L139091) · [Before (L139457-L139458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139457-L139458)

```diff
-             if ("customGame" === UU.type) aU += null !== (EU = UU.preview.ccu) && void 0 !== EU ? EU : 0;
-             else aU += null !== (cU = (0, np.e)(UU.gameNameWithVariation, pU)) && void 0 !== cU ? cU : 0
+             if ("customGame" === CC.type) zC += null !== (IC = CC.preview.ccu) && void 0 !== IC ? IC : 0;
+             else zC += null !== (wC = (0, MF.c)(CC.gameNameWithVariation, FC)) && void 0 !== wC ? wC : 0
```

#### 11074. `bundles/bloxd.io/main.js` (Changed code · before: `L139465` → after: `L139098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139098) · [Before (L139465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139465)

```diff
-         if (vp.h.includes(EU)) {
+         if (pF.d.includes(IC)) {
```

#### 11075. `bundles/bloxd.io/main.js` (Changed code · before: `L139469` → after: `L139102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139102) · [Before (L139469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139469)

```diff
-         return (0, np.e)(UU, aU)
+         return (0, MF.c)(CC, zC)
```

#### 11076. `bundles/bloxd.io/main.js` (Changed code · before: `L139473` → after: `L139106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139106) · [Before (L139473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139473)

```diff
-         return "game" === UU.type && (0, Vp.i)(UU.gameNameWithVariation) ? (0, Vp.s)(UU.gameNameWithVariation) : null
+         return "game" === CC.type && (0, tF.k)(CC.gameNameWithVariation) ? (0, tF.u)(CC.gameNameWithVariation) : null
```

#### 11077. `bundles/bloxd.io/main.js` (Changed code · before: `L139484` → after: `L139117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139117) · [Before (L139484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139484)

```diff
-           return HU(!1), fp.e.getGame(pU, UU).then((UU => {
+           return yC(!1), PF.d.getGame(FC, CC).then((CC => {
```

#### 11078. `bundles/bloxd.io/main.js` (Changed code · before: `L139492` → after: `L139125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139125) · [Before (L139492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139492)

```diff
-           preview: (null === cU || void 0 === cU ? void 0 : cU.schematicId) === UU ? cU : null,
+           preview: (null === wC || void 0 === wC ? void 0 : wC.schematicId) === CC ? wC : null,
```

#### 11079. `bundles/bloxd.io/main.js` (Changed code · before: `L139502` → after: `L139135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139135) · [Before (L139502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139502)

```diff
-         } = (0, cU.J)(), HU = (0, lp.c)(), sU = Bp(UU), hU = "game" === UU.type && null === sU ? UU.gameNameWithVariation : null, DU = (0, np.j)((UU => null === hU ? null : zp(hU, HU, UU))), vU = null !== hU ? bp.e[hU].countdownInformation : void 0;
+         } = (0, wC.D)(), yC = (0, aF.b)(), kC = QF(CC), GC = "game" === CC.type && null === kC ? CC.gameNameWithVariation : null, vC = (0, MF.h)((CC => null === GC ? null : EF(GC, yC, CC))), pC = null !== GC ? JF.e[GC].countdownInformation : void 0;
```

#### 11080. `bundles/bloxd.io/main.js` (Changed code · before: `L139505` → after: `L139138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139138) · [Before (L139505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139505)

```diff
-           const UU = (0, Cp.A)(hU),
+           const CC = (0, fF.w)(GC),
```

#### 11081. `bundles/bloxd.io/main.js` (Changed code · before: `L139511` → after: `L139144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139144) · [Before (L139511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139511)

```diff
-             } = (0, Kp.b)(pU, dU.code);
+             } = (0, iF.c)(FC, gC.code);
```

#### 11082. `bundles/bloxd.io/main.js` (Changed code · before: `L139513` → after: `L139146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139146) · [Before (L139513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139513)

```diff
-             image: (0, Ap.l)(hU, pU.smallPicture),
+             image: (0, nF.o)(GC, FC.smallPicture),
```

#### 11083. `bundles/bloxd.io/main.js` (Changed code · before: `L139516` → after: `L139149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139149) · [Before (L139516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139516)

```diff
-             videoPreviewUrl: pU.videoPreview ? (0, Fp.i)(`${Rp.clientSideServerUrls.staticUrl}/videos/games/${hU}/${pU.videoPreview}.webm`) : void 0,
+             videoPreviewUrl: FC.videoPreview ? (0, RF.k)(`${HF.clientSideServerUrls.staticUrl}/videos/games/${GC}/${FC.videoPreview}.webm`) : void 0,
```

#### 11084. `bundles/bloxd.io/main.js` (Changed code · before: `L139519` → after: `L139152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139152) · [Before (L139519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139519)

```diff
-             englishTitle: (0, cU.G)(nU.c.ENGLISH, EU),
+             englishTitle: (0, wC.x)(MC.c.ENGLISH, IC),
```

#### 11085. `bundles/bloxd.io/main.js` (Changed code · before: `L139522-L139523` → after: `L139155-L139156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139155-L139156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139155-L139156) · [Before (L139522-L139523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139522-L139523)

```diff
-             badges: null !== (AU = pU.badges) && void 0 !== AU ? AU : [],
-             countdownInformation: (0, Mp.l)(hU),
+             badges: null !== (nC = FC.badges) && void 0 !== nC ? nC : [],
+             countdownInformation: (0, NF.i)(GC),
```

#### 11086. `bundles/bloxd.io/main.js` (Changed code · before: `L139529` → after: `L139162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139162) · [Before (L139529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139529)

```diff
-             customClassName: `AvailableGame${hU.replace("_","")}`,
+             customClassName: `AvailableGame${GC.replace("_","")}`,
```

#### 11087. `bundles/bloxd.io/main.js` (Changed code · before: `L139539` → after: `L139172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139172) · [Before (L139539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139539)

```diff
-           MU = pU.schematicId, KU = null !== (FU = pU.urlId) && void 0 !== FU ? FU : null, VU = pU.name, bU = pU.description, CU = pU.gamePublished, rU = pU.ccu, TU = null !== (PU = pU.customThumbnailId) && void 0 !== PU ? PU : null, fU = pU.customThumbnailBlurhash, WU = pU.custo … [truncated]
+           NC = FC.schematicId, iC = null !== (RC = FC.urlId) && void 0 !== RC ? RC : null, tC = FC.name, JC = FC.description, fC = FC.gamePublished, UC = FC.ccu, SC = null !== (OC = FC.customThumbnailId) && void 0 !== OC ? OC : null, PC = FC.customThumbnailBlurhash, WC = FC.custo … [truncated]
```

#### 11088. `bundles/bloxd.io/main.js` (Changed code · before: `L139543` → after: `L139176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139176) · [Before (L139543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139543)

```diff
-           MU = pU.schematicId, KU = null !== (IU = pU.urlId) && void 0 !== IU ? IU : null, VU = pU.name, bU = pU.description, CU = pU.gamePublished, rU = null, TU = null !== (ZU = pU.customThumbnailId) && void 0 !== ZU ? ZU : null, fU = pU.customThumbnailBlurhash, WU = pU.customT … [truncated]
+           NC = FC.schematicId, iC = null !== (bC = FC.urlId) && void 0 !== bC ? bC : null, tC = FC.name, JC = FC.description, fC = FC.gamePublished, UC = null, SC = null !== (xC = FC.customThumbnailId) && void 0 !== xC ? xC : null, PC = FC.customThumbnailBlurhash, WC = FC.customT … [truncated]
```

#### 11089. `bundles/bloxd.io/main.js` (Changed code · before: `L139548` → after: `L139181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139181) · [Before (L139548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139548)

```diff
-           KU = null !== (xU = null === UU || void 0 === UU ? void 0 : UU.urlId) && void 0 !== xU ? xU : null, VU = null !== (zU = null === UU || void 0 === UU ? void 0 : UU.name) && void 0 !== zU ? zU : "", bU = null !== (BU = null === UU || void 0 === UU ? void 0 : UU.descriptio … [truncated]
+           iC = null !== (ZC = null === CC || void 0 === CC ? void 0 : CC.urlId) && void 0 !== ZC ? ZC : null, tC = null !== (EC = null === CC || void 0 === CC ? void 0 : CC.name) && void 0 !== EC ? EC : "", JC = null !== (QC = null === CC || void 0 === CC ? void 0 : CC.descriptio … [truncated]
```

#### 11090. `bundles/bloxd.io/main.js` (Changed code · before: `L139550-L139551` → after: `L139183-L139184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139183-L139184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139183-L139184) · [Before (L139550-L139551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139550-L139551)

```diff
-         const LU = bp.j[MU],
-           GU = (0, Cp.A)((0, Vp.w)(MU), {
+         const dC = JF.k[NC],
+           hC = (0, fF.w)((0, tF.A)(NC), {
```

#### 11091. `bundles/bloxd.io/main.js` (Changed code · before: `L139564` → after: `L139197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139197) · [Before (L139564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139564)

```diff
-           image: RU ? Ap.o : (0, Ap.g)(iU, SU),
+           image: HC ? nF.q : (0, nF.h)(BC, TC),
```

#### 11092. `bundles/bloxd.io/main.js` (Changed code · before: `L139566` → after: `L139199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139199) · [Before (L139566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139566)

```diff
-           pageImageUrls: RU ? [] : (0, Ap.g)(iU, "large").urls.slice(0, 1),
+           pageImageUrls: HC ? [] : (0, nF.h)(BC, "large").urls.slice(0, 1),
```

#### 11093. `bundles/bloxd.io/main.js` (Changed code · before: `L139569` → after: `L139202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139202) · [Before (L139569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139569)

```diff
-           englishTitle: void 0 !== (null === LU || void 0 === LU ? void 0 : LU.title) ? (0, cU.G)(nU.c.ENGLISH, LU.title) : void 0,
+           englishTitle: void 0 !== (null === dC || void 0 === dC ? void 0 : dC.title) ? (0, wC.x)(MC.c.ENGLISH, dC.title) : void 0,
```

#### 11094. `bundles/bloxd.io/main.js` (Changed code · before: `L139572` → after: `L139205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139205) · [Before (L139572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139572)

```diff
-           badges: null !== (aU = null === LU || void 0 === LU ? void 0 : LU.badges) && void 0 !== aU ? aU : [],
+           badges: null !== (zC = null === dC || void 0 === dC ? void 0 : dC.badges) && void 0 !== zC ? zC : [],
```

#### 11095. `bundles/bloxd.io/main.js` (Changed code · before: `L139587` → after: `L139220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139220) · [Before (L139587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139587)

```diff
-         if (vp.h.includes(UU)) return [];
+         if (pF.d.includes(CC)) return [];
```

#### 11096. `bundles/bloxd.io/main.js` (Changed code · before: `L139589-L139590` → after: `L139222-L139223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139222-L139223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139222-L139223) · [Before (L139589-L139590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139589-L139590)

```diff
-           aU = [(0, Ap.h)(UU, (0, Ap.e)(pU))];
-         for (const cU of null !== (EU = pU.listedVariations) && void 0 !== EU ? EU : []) {
+           zC = [(0, nF.k)(CC, (0, nF.e)(FC))];
+         for (const wC of null !== (IC = FC.listedVariations) && void 0 !== IC ? IC : []) {
```

#### 11097. `bundles/bloxd.io/main.js` (Changed code · before: `L139593` → after: `L139226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139226) · [Before (L139593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139593)

```diff
-           UU && aU.push((0, Ap.h)(cU, (0, Ap.n)(UU)))
+           CC && zC.push((0, nF.k)(wC, (0, nF.p)(CC)))
```

#### 11098. `bundles/bloxd.io/main.js` (Changed code · before: `L139597` → after: `L139230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139230) · [Before (L139597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139597)

```diff
-       var Gp = aU(7357),
+       var dF = zC(7370),
```

#### 11099. `bundles/bloxd.io/main.js` (Changed code · before: `L139605-L139606` → after: `L139238-L139239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139238-L139239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139238-L139239) · [Before (L139605-L139606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139605-L139606)

```diff
-         } = (0, qp.i)(UU), cU = [];
-         return null !== pU && cU.push(`${(0,qp.c)(pU)} plays/day`), null !== aU && cU.push(`${(0,qp.d)(aU)} avg`), null !== EU && cU.push(`${(0,qp.h)(EU)}x retention`), cU
+         } = (0, VF.n)(CC), wC = [];
+         return null !== FC && wC.push(`${(0,VF.e)(FC)} plays/day`), null !== zC && wC.push(`${(0,VF.f)(zC)} avg`), null !== IC && wC.push(`${(0,VF.j)(IC)}x retention`), wC
```

#### 11100. `bundles/bloxd.io/main.js` (Changed code · before: `L139646` → after: `L139279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139279) · [Before (L139646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139646)

```diff
-         } = (0, qp.m)(pU);
+         } = (0, VF.o)(FC);
```

#### 11101. `bundles/bloxd.io/main.js` (Changed code · before: `L139669` → after: `L139302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139302) · [Before (L139669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139669)

```diff
-         } = (0, qp.s)(pU), cU = EU.map((UU => `${UU.rankCategory} #${UU.rank}`));
+         } = (0, VF.w)(FC), wC = IC.map((CC => `${CC.rankCategory} #${CC.rank}`));
```

#### 11102. `bundles/bloxd.io/main.js` (Changed code · before: `L139676` → after: `L139309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139309) · [Before (L139676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139676)

```diff
-               value: (0, zU.H)(Math.round(pU.discoverabilityScore))
+               value: (0, EC.J)(Math.round(FC.discoverabilityScore))
```

#### 11103. `bundles/bloxd.io/main.js` (Changed code · before: `L139679` → after: `L139312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139312) · [Before (L139679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139679)

```diff
-               value: (0, zU.H)(Math.round(pU.engagementScore))
+               value: (0, EC.J)(Math.round(FC.engagementScore))
```

#### 11104. `bundles/bloxd.io/main.js` (Changed code · before: `L139684` → after: `L139317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139317) · [Before (L139684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139684)

```diff
-               value: `#${aU.rank}`
+               value: `#${zC.rank}`
```

#### 11105. `bundles/bloxd.io/main.js` (Changed code · before: `L139698` → after: `L139331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139331) · [Before (L139698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139698)

```diff
-         } = (0, Wp.d)(), [cU, XU] = (0, EU.useState)(null), dU = !1 === aU && pU.playerHasRank("developer") ? (0, Sp.f)(UU, !0) : null;
+         } = (0, WF.d)(), [wC, cC] = (0, IC.useState)(null), gC = !1 === zC && FC.playerHasRank("developer") ? (0, hF.c)(CC, !0) : null;
```

#### 11106. `bundles/bloxd.io/main.js` (Changed code · before: `L139702` → after: `L139335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139335) · [Before (L139702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139702)

```diff
-           return fp.e.getGamesByAnalyticsIds(pU, [dU]).then((pU => {
+           return PF.d.getGamesByAnalyticsIds(FC, [gC]).then((FC => {
```

#### 11107. `bundles/bloxd.io/main.js` (Changed code · before: `L139704` → after: `L139337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139337) · [Before (L139704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139704)

```diff
-             UU || XU(null !== (aU = pU[dU]) && void 0 !== aU ? aU : null)
+             CC || cC(null !== (zC = FC[gC]) && void 0 !== zC ? zC : null)
```

#### 11108. `bundles/bloxd.io/main.js` (Changed code · before: `L139706` → after: `L139339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139339) · [Before (L139706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139706)

```diff
-             console.error(`Failed to get discoverability for ${dU}`, UU)
+             console.error(`Failed to get discoverability for ${gC}`, CC)
```

#### 11109. `bundles/bloxd.io/main.js` (Changed code · before: `L139738` → after: `L139371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139371) · [Before (L139738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139738)

```diff
-           (UU ? fp.e.unfavouriteGame(XU, pU) : fp.e.favouriteGame(XU, pU)).then((() => {
+           (CC ? PF.d.unfavouriteGame(cC, FC) : PF.d.favouriteGame(cC, FC)).then((() => {
```

#### 11110. `bundles/bloxd.io/main.js` (Changed code · before: `L139748` → after: `L139381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139381) · [Before (L139748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139748)

```diff
-         }), [aU, pU]), (0, TU.jsx)(xU.u, {
+         }), [zC, FC]), (0, SC.jsx)(ZC.G, {
```

#### 11111. `bundles/bloxd.io/main.js` (Changed code · before: `L139756-L139759` → after: `L139389-L139392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139389-L139392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139389-L139392) · [Before (L139756-L139759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139756-L139759)

```diff
-       var op = aU(3334),
-         gp = aU(3331),
-         mp = aU(3787),
-         wp = aU(3338);
+       var jF = zC(3332),
+         KF = zC(3327),
+         YF = zC(3819),
+         rF = zC(3340);
```

#### 11112. `bundles/bloxd.io/main.js` (Changed code · before: `L139766` → after: `L139399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139399) · [Before (L139766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139766)

```diff
-         return null === aU ? UU === EU : (0, Vp.s)(UU) === aU
+         return null === zC ? CC === IC : (0, tF.u)(CC) === zC
```

#### 11113. `bundles/bloxd.io/main.js` (Changed code · before: `L139771` → after: `L139404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139404) · [Before (L139771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139771)

```diff
-         const aU = null === (pU = op.c.partyInformation()) || void 0 === pU ? void 0 : pU.leaderSocialPreview,
+         const zC = null === (FC = jF.d.partyInformation()) || void 0 === FC ? void 0 : FC.leaderSocialPreview,
```

#### 11114. `bundles/bloxd.io/main.js` (Changed code · before: `L139773` → after: `L139406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139406) · [Before (L139773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139773)

```diff
-         return (0, gp.b)() && void 0 !== EU && Op(EU, UU) ? aU : null
+         return (0, KF.b)() && void 0 !== IC && AF(IC, CC) ? zC : null
```

#### 11115. `bundles/bloxd.io/main.js` (Changed code · before: `L139793` → after: `L139426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139426) · [Before (L139793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139793)

```diff
-             XU((pU => (null === pU || void 0 === pU ? void 0 : pU.name) === (null === UU || void 0 === UU ? void 0 : UU.name) && (null === pU || void 0 === pU ? void 0 : pU.cosmetics) === (null === UU || void 0 === UU ? void 0 : UU.cosmetics) ? pU : UU))
+             cC((FC => (null === FC || void 0 === FC ? void 0 : FC.name) === (null === CC || void 0 === CC ? void 0 : CC.name) && (null === FC || void 0 === FC ? void 0 : FC.cosmetics) === (null === CC || void 0 === CC ? void 0 : CC.cosmetics) ? FC : CC))
```

#### 11116. `bundles/bloxd.io/main.js` (Changed code · before: `L139795-L139796` → after: `L139428-L139429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139428-L139429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139428-L139429) · [Before (L139795-L139796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139795-L139796)

```diff
-           return UU(), op.c.onPartyChange(UU)
-         }), [pU, aU]), wp.e.leaderStatus && null !== cU ? (0, TU.jsxs)("span", {
+           return CC(), jF.d.onPartyChange(CC)
+         }), [FC, zC]), rF.c.leaderStatus && null !== wC ? (0, SC.jsxs)("span", {
```

#### 11117. `bundles/bloxd.io/main.js` (Changed code · before: `L139798` → after: `L139431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139431) · [Before (L139798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139798)

```diff
-           children: [(0, TU.jsx)(mp.e, {
+           children: [(0, SC.jsx)(YF.c, {
```

#### 11118. `bundles/bloxd.io/main.js` (Changed code · before: `L139805-L139809` → after: `L139438-L139442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139438-L139442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139438-L139442) · [Before (L139805-L139809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139805-L139809)

```diff
-       var aa = aU(2071),
-         Ea = aU(2214),
-         ca = aU(7361),
-         Xa = aU(1432),
-         da = aU(6952);
+       var Fz = zC(2068),
+         zz = zC(2213),
+         Iz = zC(7378),
+         wz = zC(1431),
+         cz = zC(6956);
```

#### 11119. `bundles/bloxd.io/main.js` (Changed code · before: `L139817` → after: `L139450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139450) · [Before (L139817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139817)

```diff
-         return (0, LU.c)(cU), (0, TU.jsx)(DU.b, {
+         return (0, dC.e)(wC), (0, SC.jsx)(vC.e, {
```

#### 11120. `bundles/bloxd.io/main.js` (Changed code · before: `L139821` → after: `L139454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139454) · [Before (L139821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139821)

```diff
-           children: (0, TU.jsx)(ZU.e, {
+           children: (0, SC.jsx)(xC.d, {
```

#### 11121. `bundles/bloxd.io/main.js` (Changed code · before: `L139881` → after: `L139514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139514) · [Before (L139881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139881)

```diff
-         } = (0, cU.J)(), ap = Np(bU, OU), Ep = (0, Gp.u)("gameThumbnailDiscoverability"), cp = Zp(bU), [Xp, dp] = (0, EU.useState)(!1), [Hp, vp] = hU(), [Ap, np] = (0, EU.useState)(!1), Mp = (0, sU.b)(), Kp = null !== qU && void 0 !== qU ? qU : ap.useLongRatio, [Vp, bp] = (0, uU. … [truncated]
+         } = (0, wC.D)(), zF = uF(JC, oC), IF = (0, dF.q)("gameThumbnailDiscoverability"), wF = xF(JC), [cF, gF] = (0, IC.useState)(!1), [yF, pF] = GC(), [nF, MF] = (0, IC.useState)(!1), NF = (0, kC.c)(), iF = null !== VC && void 0 !== VC ? VC : zF.useLongRatio, [tF, JF] = (0, DC. … [truncated]
```

#### 11122. `bundles/bloxd.io/main.js` (Changed code · before: `L139884` → after: `L139517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139517) · [Before (L139884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139884)

```diff
-         }), fp = (0, BU.g)(Vp, {
+         }), PF = (0, QC.e)(tF, {
```

#### 11123. `bundles/bloxd.io/main.js` (Changed code · before: `L139913` → after: `L139546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139546) · [Before (L139913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139913)

```diff
-           null !== Qp && (0, Ea.l)(Qp)
+           null !== mF && (0, zz.r)(mF)
```

#### 11124. `bundles/bloxd.io/main.js` (Changed code · before: `L139923` → after: `L139556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139556) · [Before (L139923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139923)

```diff
-                 }), " ", (0, zU.H)(ap.ccu)]
+                 }), " ", (0, EC.J)(zF.ccu)]
```

#### 11125. `bundles/bloxd.io/main.js` (Changed code · before: `L139962` → after: `L139595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139595) · [Before (L139962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139962)

```diff
-                 children: ["Update in", " ", (0, TU.jsx)(HU.e, {
+                 children: ["Update in", " ", (0, SC.jsx)(yC.d, {
```

#### 11126. `bundles/bloxd.io/main.js` (Changed code · before: `L139974` → after: `L139607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139607) · [Before (L139974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139974)

```diff
-               }), (0, TU.jsx)(HU.e, {
+               }), (0, SC.jsx)(yC.d, {
```

#### 11127. `bundles/bloxd.io/main.js` (Changed code · before: `L139982` → after: `L139615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139615) · [Before (L139982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139982)

```diff
-               children: (0, TU.jsx)(PU.b, {
+               children: (0, SC.jsx)(OC.e, {
```

#### 11128. `bundles/bloxd.io/main.js` (Changed code · before: `L139991` → after: `L139624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139624) · [Before (L139991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139991)

```diff
-                   children: (0, TU.jsx)(vU.c, {
+                   children: (0, SC.jsx)(pC.d, {
```

#### 11129. `bundles/bloxd.io/main.js` (Changed code · before: `L139998` → after: `L139631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139631) · [Before (L139998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L139998)

```diff
-               children: (0, TU.jsx)(FU.c, {})
+               children: (0, SC.jsx)(RC.b, {})
```

#### 11130. `bundles/bloxd.io/main.js` (Changed code · before: `L140016` → after: `L139649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139649) · [Before (L140016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140016)

```diff
-           children: (0, TU.jsx)(DU.b, {
+           children: (0, SC.jsx)(vC.e, {
```

#### 11131. `bundles/bloxd.io/main.js` (Changed code · before: `L140026` → after: `L139659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139659) · [Before (L140026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140026)

```diff
-               ...null === Qp ? (0, xU.bb)({
+               ...null === mF ? (0, ZC.mb)({
```

#### 11132. `bundles/bloxd.io/main.js` (Changed code · before: `L140031-L140032` → after: `L139664-L139665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139664-L139665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139664-L139665) · [Before (L140031-L140032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140031-L140032)

```diff
-               className: dU()("AvailableGame", YU.h, {
-                 [null !== (XU = ap.customClassName) && void 0 !== XU ? XU : ""]: !!ap.customClassName,
+               className: gC()("AvailableGame", uC.j, {
+                 [null !== (cC = zF.customClassName) && void 0 !== cC ? cC : ""]: !!zF.customClassName,
```

#### 11133. `bundles/bloxd.io/main.js` (Changed code · before: `L140036` → after: `L139669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139669) · [Before (L140036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140036)

```diff
-                 "--available-game-art": `url(${fp.src})`
+                 "--available-game-art": `url(${PF.src})`
```

#### 11134. `bundles/bloxd.io/main.js` (Changed code · before: `L140057` → after: `L139690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139690) · [Before (L140057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140057)

```diff
-               children: [(0, TU.jsx)(YU.b, {
+               children: [(0, SC.jsx)(uC.d, {
```

#### 11135. `bundles/bloxd.io/main.js` (Changed code · before: `L140059` → after: `L139692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139692) · [Before (L140059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140059)

```diff
-                 yieldsToCssBackground: void 0 !== ap.customClassName && da.d.pageCssStylesClasses()
+                 yieldsToCssBackground: void 0 !== zF.customClassName && cz.c.pageCssStylesClasses()
```

#### 11136. `bundles/bloxd.io/main.js` (Changed code · before: `L140069` → after: `L139702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139702) · [Before (L140069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140069)

```diff
-                 preload: (0, iU.d)() ? "none" : "metadata"
+                 preload: (0, BC.e)() ? "none" : "metadata"
```

#### 11137. `bundles/bloxd.io/main.js` (Changed code · before: `L140080` → after: `L139713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139713) · [Before (L140080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140080)

```diff
-                   tU && (0, KU.reportAnalyticsClick)(tU), QU && (0, Xa.c)(UU) && (0, MU.m)(QU), "preview" === bU.type && (0, lU.o)(bU.preview)
+                   lC && (0, iC.reportAnalyticsClick)(lC), LC && (0, wz.d)(CC) && (0, NC.m)(LC), "preview" === JC.type && (0, aC.m)(JC.preview)
```

#### 11138. `bundles/bloxd.io/main.js` (Changed code · before: `L140093` → after: `L139726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139726) · [Before (L140093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140093)

```diff
-     }, , , , , , (UU, pU, aU) => {
+     }, , , , , , , (CC, FC, zC) => {
```

#### 11139. `bundles/bloxd.io/main.js` (Changed code · before: `L140095-L140097` → after: `L139728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139728) · [Before (L140095-L140097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140095-L140097)

```diff
-         b: () => CU,
-         d: () => DU,
-         h: () => bU,
+         e: () => fC,
```

#### 11140. `bundles/bloxd.io/main.js` (Changed code · before: `L140099-L140100` → after: `L139730-L139733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139730-L139733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139730-L139733) · [Before (L140099-L140100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140099-L140100)

```diff
-         k: () => KU,
-         l: () => nU
+         j: () => JC,
+         m: () => pC,
+         p: () => iC,
+         s: () => MC
```

#### 11141. `bundles/bloxd.io/main.js` (Changed code · before: `L140102-L140106` → after: `L139735-L139739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139735-L139739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139735-L139739) · [Before (L140102-L140106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140102-L140106)

```diff
-       var EU = aU(76),
-         cU = aU(1199),
-         XU = aU(1473),
-         dU = aU(1304),
-         HU = aU(1455);
+       var IC = zC(81),
+         wC = zC(1245),
+         cC = zC(1470),
+         gC = zC(1327),
+         yC = zC(1449);
```

#### 11142. `bundles/bloxd.io/main.js` (Changed code · before: `L140113` → after: `L139746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139746) · [Before (L140113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140113)

```diff
-         return (0, cU.e)(UU, pU) ? sU(UU) : (0, dU.q)().homeRowSize
+         return (0, wC.h)(CC, FC) ? kC(CC) : (0, gC.l)().homeRowSize
```

#### 11143. `bundles/bloxd.io/main.js` (Changed code · before: `L140119` → after: `L139752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139752) · [Before (L140119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140119)

```diff
-         return (0, cU.m)(null === UU ? hU : (pU, aU) => (0, cU.e)(pU, aU) ? sU(pU) : UU)
+         return (0, wC.q)(null === CC ? GC : (FC, zC) => (0, wC.h)(FC, zC) ? kC(FC) : CC)
```

#### 11144. `bundles/bloxd.io/main.js` (Changed code · before: `L140123` → after: `L139756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139756) · [Before (L140123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140123)

```diff
-         return (0, cU.e)(UU, pU) ? sU(UU) : 0
+         return (0, wC.h)(CC, FC) ? kC(CC) : 0
```

#### 11145. `bundles/bloxd.io/main.js` (Changed code · before: `L140127` → after: `L139760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139760) · [Before (L140127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140127)

```diff
-         return (0, cU.m)(AU)
+         return (0, wC.q)(nC)
```

#### 11146. `bundles/bloxd.io/main.js` (Changed code · before: `L140131` → after: `L139764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139764) · [Before (L140131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140131)

```diff
-         return (0, cU.e)(UU, pU) && UU > 500
+         return (0, wC.h)(CC, FC) && CC > 500
```

#### 11147. `bundles/bloxd.io/main.js` (Changed code · before: `L140135` → after: `L139768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139768) · [Before (L140135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140135)

```diff
-         return (0, cU.m)(MU)
+         return (0, wC.q)(NC)
```

#### 11148. `bundles/bloxd.io/main.js` (Changed code · before: `L140142` → after: `L139775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139775) · [Before (L140142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140142)

```diff
-           HU = aU ? `calc(100% / var(--home-card-columns, ${EU}))` : 100 / EU * (cU ? dU.d : 1) + "%",
+           yC = zC ? `calc(100% / var(--home-card-columns, ${IC}))` : 100 / IC * (wC ? gC.d : 1) + "%",
```

#### 11149. `bundles/bloxd.io/main.js` (Changed code · before: `L140146` → after: `L139779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139779) · [Before (L140146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140146)

```diff
-           aspectRatio: `${sU}/${hU}`,
+           aspectRatio: `${kC}/${GC}`,
```

#### 11150. `bundles/bloxd.io/main.js` (Changed code · before: `L140152` → after: `L139785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139785) · [Before (L140152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140152)

```diff
-         return "homeRow " + (UU && !(0, cU.h)() ? "long" : "square")
+         return "homeRow " + (CC && !(0, wC.l)() ? "long" : "square")
```

#### 11151. `bundles/bloxd.io/main.js` (Changed code · before: `L140169` → after: `L139802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139802) · [Before (L140169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140169)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , , , , , , , , (CC, FC, zC) => {
```

#### 11152. `bundles/bloxd.io/main.js` (Changed code · before: `L140171` → after: `L139804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139804) · [Before (L140171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140171)

```diff
-         c: () => dU
+         d: () => gC
```

#### 11153. `bundles/bloxd.io/main.js` (Changed code · before: `L140173-L140175` → after: `L139806-L139808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139806-L139808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139806-L139808) · [Before (L140173-L140175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140173-L140175)

```diff
-       var EU = aU(467),
-         cU = (aU(76), aU(2716)),
-         XU = aU(1455);
+       var IC = zC(481),
+         wC = (zC(81), zC(2715)),
+         cC = zC(1449);
```

#### 11154. `bundles/bloxd.io/main.js` (Changed code · before: `L140184-L140185` → after: `L139817-L139818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139817-L139818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139817-L139818) · [Before (L140184-L140185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140184-L140185)

```diff
-           }), (0, XU.jsx)(cU.c, {
-             text: (0, EU.Ab)(pU)
+           }), (0, cC.jsx)(wC.d, {
+             text: (0, IC.pb)(FC)
```

#### 11155. `bundles/bloxd.io/main.js` (Changed code · before: `L140189` → after: `L139822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139822) · [Before (L140189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140189)

```diff
-     }, , , , (UU, pU, aU) => {
+     }, , (CC, FC, zC) => {
```

#### 11156. `bundles/bloxd.io/main.js` (Changed code · before: `L140191-L140193` → after: `L139824-L139826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139824-L139826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139824-L139826) · [Before (L140191-L140193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140191-L140193)

```diff
-         d: () => IU,
-         e: () => uU,
-         h: () => YU
+         c: () => bC,
+         g: () => DC,
+         j: () => uC
```

#### 11157. `bundles/bloxd.io/main.js` (Changed code · before: `L140195-L140199` → after: `L139828-L139832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139828-L139832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139828-L139832) · [Before (L140195-L140199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140195-L140199)

```diff
-       var EU = aU(76),
-         cU = aU(89),
-         XU = aU(7315),
-         dU = aU(1199),
-         HU = aU(6728);
+       var IC = zC(81),
+         wC = zC(98),
+         cC = zC(7328),
+         gC = zC(1245),
+         yC = zC(6734);
```

#### 11158. `bundles/bloxd.io/main.js` (Changed code · before: `L140208` → after: `L139841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139841) · [Before (L140208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140208)

```diff
-         return (0, dU.d)(((UU, pU) => `${UU} ${(0,dU.e)(UU,pU)}`))
+         return (0, gC.g)(((CC, FC) => `${CC} ${(0,gC.h)(CC,FC)}`))
```

#### 11159. `bundles/bloxd.io/main.js` (Changed code · before: `L140237` → after: `L139870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139870) · [Before (L140237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140237)

```diff
-         return null === UU || hU.pathname !== window.location.pathname ? null : null !== (pU = hU.sizes.get(UU)) && void 0 !== pU ? pU : null
+         return null === CC || GC.pathname !== window.location.pathname ? null : null !== (FC = GC.sizes.get(CC)) && void 0 !== FC ? FC : null
```

#### 11160. `bundles/bloxd.io/main.js` (Changed code · before: `L140243-L140244` → after: `L139876-L139877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139876-L139877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139876-L139877) · [Before (L140243-L140244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140243-L140244)

```diff
-           width: Math.max(null !== (aU = null === UU || void 0 === UU ? void 0 : UU.width) && void 0 !== aU ? aU : 0, pU.width),
-           height: Math.max(null !== (EU = null === UU || void 0 === UU ? void 0 : UU.height) && void 0 !== EU ? EU : 0, pU.height)
+           width: Math.max(null !== (zC = null === CC || void 0 === CC ? void 0 : CC.width) && void 0 !== zC ? zC : 0, FC.width),
+           height: Math.max(null !== (IC = null === CC || void 0 === CC ? void 0 : CC.height) && void 0 !== IC ? IC : 0, FC.height)
```

#### 11161. `bundles/bloxd.io/main.js` (Changed code · before: `L140330` → after: `L139963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139963) · [Before (L140330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140330)

```diff
-         return null === sU ? UU : BU([UU], (0, XU.e)(UU), sU)[0]
+         return null === kC ? CC : QC([CC], (0, cC.c)(CC), kC)[0]
```

#### 11162. `bundles/bloxd.io/main.js` (Changed code · before: `L140339` → after: `L139972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R139972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L139972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L139972) · [Before (L140339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140339)

```diff
-         const DU = null !== (aU = UU.variants) && void 0 !== aU ? aU : UU.urls.length > 0 ? (0, XU.e)(UU.urls[0]) : [],
+         const vC = null !== (zC = CC.variants) && void 0 !== zC ? zC : CC.urls.length > 0 ? (0, cC.c)(CC.urls[0]) : [],
```

#### 11163. `bundles/bloxd.io/main.js` (Changed code · before: `L140373` → after: `L140006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140006) · [Before (L140373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140373)

```diff
-           }, void 0 === KU && (KU = FU(), (0, HU.k)() || (PU = EU)), MU.set(EU, cU), KU.observe(EU, {
+           }, void 0 === iC && (iC = RC(), (0, yC.f)() || (OC = IC)), NC.set(IC, wC), iC.observe(IC, {
```

#### 11164. `bundles/bloxd.io/main.js` (Changed code · before: `L140381` → after: `L140014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140014) · [Before (L140381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140381)

```diff
-         const LU = null !== (cU = AU.current) && void 0 !== cU ? cU : CU.current ? sU : fU(null === pU ? null : pU());
+         const dC = null !== (wC = nC.current) && void 0 !== wC ? wC : fC.current ? kC : PC(null === FC ? null : FC());
```

#### 11165. `bundles/bloxd.io/main.js` (Changed code · before: `L140387` → after: `L140020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140020) · [Before (L140387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140387)

```diff
-     }, , , , , , , (UU, pU, aU) => {
+     }, , , , , , (CC, FC, zC) => {
```

#### 11166. `bundles/bloxd.io/main.js` (Changed code · before: `L140390-L140391` → after: `L140024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140024) · [Before (L140390-L140391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140390-L140391)

```diff
-         e: () => HU,
-         f: () => hU
+         e: () => GC
```

#### 11167. `bundles/bloxd.io/main.js` (Changed code · before: `L140393-L140396` → after: `L140026-L140029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140026-L140029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140026-L140029) · [Before (L140393-L140396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140393-L140396)

```diff
-       var EU = aU(125),
-         cU = aU(6089),
-         XU = aU(7317),
-         dU = aU(2153);
+       var IC = zC(142),
+         wC = zC(6079),
+         cC = zC(7333),
+         gC = zC(2148);
```

#### 11168. `bundles/bloxd.io/main.js` (Changed code · before: `L140399` → after: `L140032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140032) · [Before (L140399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140399)

```diff
-         const pU = XU.c[UU];
+         const FC = cC.i[CC];
```

#### 11169. `bundles/bloxd.io/main.js` (Changed code · before: `L140403` → after: `L140036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140036) · [Before (L140403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140403)

```diff
-             url: (0, dU.l)(UU, EU),
+             url: (0, gC.k)(CC, IC),
```

#### 11170. `bundles/bloxd.io/main.js` (Changed code · before: `L140412` → after: `L140045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140045) · [Before (L140412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140412)

```diff
-         return null === (pU = XU.c[UU]) || void 0 === pU ? void 0 : pU.source
+         return null === (FC = cC.i[CC]) || void 0 === FC ? void 0 : FC.source
```

#### 11171. `bundles/bloxd.io/main.js` (Changed code · before: `L140417` → after: `L140050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140050) · [Before (L140417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140417)

```diff
-         for (const [pU, aU] of(0, EU.l)()) UU.add((0, cU.g)(pU, aU.smallPicture));
+         for (const [FC, zC] of(0, IC.l)()) CC.add((0, wC.f)(FC, zC.smallPicture));
```

#### 11172. `bundles/bloxd.io/main.js` (Changed code · before: `L140420` → after: `L140053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140053) · [Before (L140420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140420)

```diff
-     }, , (UU, pU, aU) => {
+     }, , , , , (CC, FC, zC) => {
```

#### 11173. `bundles/bloxd.io/main.js` (Changed code · before: `L140422-L140423` → after: `L140055-L140056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140055-L140056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140055-L140056) · [Before (L140422-L140423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L140422-L140423)

```diff
-         b: () => EU,
-         c: () => cU
+         e: () => IC,
+         i: () => wC
```

#### 11174. `bundles/bloxd.io/main.js` (Changed code · before: `L141160` → after: `L140793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140793) · [Before (L141160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141160)

```diff
-     }, , , , , , , (UU, pU, aU) => {
+     }, , (CC, FC, zC) => {
```

#### 11175. `bundles/bloxd.io/main.js` (Changed code · before: `L141162-L141164` → after: `L140795-L140797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140795-L140797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140795-L140797) · [Before (L141162-L141164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141162-L141164)

```diff
-         b: () => lU,
-         f: () => qU,
-         h: () => WU
+         d: () => aC,
+         h: () => VC,
+         j: () => WC
```

#### 11176. `bundles/bloxd.io/main.js` (Changed code · before: `L141166-L141167` → after: `L140799-L140800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140799-L140800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140799-L140800) · [Before (L141166-L141167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141166-L141167)

```diff
-       var EU = aU(76),
-         cU = aU(1423),
+       var IC = zC(81),
+         wC = zC(1420),
```

#### 11177. `bundles/bloxd.io/main.js` (Changed code · before: `L141183` → after: `L140816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140816) · [Before (L141183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141183)

```diff
-         const EU = `${pU}:${UU}`;
+         const IC = `${FC}:${CC}`;
```

#### 11178. `bundles/bloxd.io/main.js` (Changed code · before: `L141185` → after: `L140818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140818) · [Before (L141185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141185)

```diff
-         return void 0 === cU && (cU = hU(UU, pU), HU.set(EU, cU)), null !== (aU = cU) && void 0 !== aU ? aU : void 0
+         return void 0 === wC && (wC = GC(CC, FC), yC.set(IC, wC)), null !== (zC = wC) && void 0 !== zC ? zC : void 0
```

#### 11179. `bundles/bloxd.io/main.js` (Changed code · before: `L141214` → after: `L140847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140847) · [Before (L141214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141214)

```diff
-         if ("string" !== typeof UU || UU.length < 6) return console.warn(`Invalid image blurhash "${UU}": too short`), null;
+         if ("string" !== typeof CC || CC.length < 6) return console.warn(`Invalid image blurhash "${CC}": too short`), null;
```

#### 11180. `bundles/bloxd.io/main.js` (Changed code · before: `L141218` → after: `L140851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140851) · [Before (L141218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141218)

```diff
-         if (UU.length !== 4 + 2 * HU * dU) return console.warn(`Invalid image blurhash "${UU}": length ${UU.length}, not ${4+2*HU*dU}`), null;
+         if (CC.length !== 4 + 2 * yC * gC) return console.warn(`Invalid image blurhash "${CC}": length ${CC.length}, not ${4+2*yC*gC}`), null;
```

#### 11181. `bundles/bloxd.io/main.js` (Changed code · before: `L141284` → after: `L140917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140917) · [Before (L141284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141284)

```diff
-         return `data:image/bmp;base64,${btoa(String.fromCharCode(...cU))}`
+         return `data:image/bmp;base64,${btoa(String.fromCharCode(...wC))}`
```

#### 11182. `bundles/bloxd.io/main.js` (Changed code · before: `L141286-L141287` → after: `L140919-L140920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140919-L140920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140919-L140920) · [Before (L141286-L141287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141286-L141287)

```diff
-       var TU = aU(2032),
-         fU = aU(1455);
+       var SC = zC(2014),
+         PC = zC(1449);
```

#### 11183. `bundles/bloxd.io/main.js` (Changed code · before: `L141292` → after: `L140925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140925) · [Before (L141292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141292)

```diff
-           backgroundImage: `url(${UU.src})`
+           backgroundImage: `url(${CC.src})`
```

#### 11184. `bundles/bloxd.io/main.js` (Changed code · before: `L141310` → after: `L140943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140943) · [Before (L141310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141310)

```diff
-         return (0, TU.c)(DU, nU), vU ? null : (0, fU.jsx)("div", {
+         return (0, SC.e)(vC, MC), pC ? null : (0, PC.jsx)("div", {
```

#### 11185. `bundles/bloxd.io/main.js` (Changed code · before: `L141317` → after: `L140950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140950) · [Before (L141317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141317)

```diff
-             backgroundImage: `url(${AU})`
+             backgroundImage: `url(${nC})`
```

#### 11186. `bundles/bloxd.io/main.js` (Changed code · before: `L141325` → after: `L140958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140958) · [Before (L141325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141325)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , , , (CC, FC, zC) => {
```

#### 11187. `bundles/bloxd.io/main.js` (Changed code · before: `L141327-L141328` → after: `L140960-L140961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140960-L140961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140960-L140961) · [Before (L141327-L141328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141327-L141328)

```diff
-         c: () => HU,
-         f: () => sU
+         e: () => yC,
+         i: () => kC
```

#### 11188. `bundles/bloxd.io/main.js` (Changed code · before: `L141345` → after: `L140978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140978) · [Before (L141345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141345)

```diff
-     }, , , , , , , , (UU, pU, aU) => {
+     }, , , , , , , , , (CC, FC, zC) => {
```

#### 11189. `bundles/bloxd.io/main.js` (Changed code · before: `L141347-L141349` → after: `L140980-L140982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140980-L140982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140980-L140982) · [Before (L141347-L141349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141347-L141349)

```diff
-         c: () => nU,
-         g: () => AU,
-         j: () => MU
+         e: () => MC,
+         f: () => nC,
+         h: () => NC
```

#### 11190. `bundles/bloxd.io/main.js` (Changed code · before: `L141351-L141352` → after: `L140984-L140985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R140984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L140984-L140985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L140984-L140985) · [Before (L141351-L141352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141351-L141352)

```diff
-       var EU = aU(76),
-         cU = aU(2223);
+       var IC = zC(81),
+         wC = zC(2218);
```

#### 11191. `bundles/bloxd.io/main.js` (Changed code · before: `L141377` → after: `L141010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141010) · [Before (L141377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141377)

```diff
-           sU || (sU = !0, (0, cU.k)(hU, (() => {
+           kC || (kC = !0, (0, wC.h)(GC, (() => {
```

#### 11192. `bundles/bloxd.io/main.js` (Changed code · before: `L141379` → after: `L141012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141012) · [Before (L141379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141379)

```diff
-           })), (0, cU.e)(hU, (() => {
+           })), (0, wC.b)(GC, (() => {
```

#### 11193. `bundles/bloxd.io/main.js` (Changed code · before: `L141384` → after: `L141017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141017) · [Before (L141384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141384)

```diff
-               dU && (null === XU ? HU : !XU()) && pU(!0)
+               gC && (null === cC ? yC : !cC()) && FC(!0)
```

#### 11194. `bundles/bloxd.io/main.js` (Changed code · before: `L141392` → after: `L141025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141025) · [Before (L141392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141392)

```diff
-     }, , (UU, pU, aU) => {
+     }, , , , , , , , , (CC, FC, zC) => {
```

#### 11195. `bundles/bloxd.io/main.js` (Changed code · before: `L141394` → after: `L141027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141027) · [Before (L141394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141394)

```diff
-         b: () => cU
+         c: () => wC
```

#### 11196. `bundles/bloxd.io/main.js` (Changed code · before: `L141396` → after: `L141029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141029) · [Before (L141396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141396)

```diff
-       var EU = aU(1609);
+       var IC = zC(1598);
```

#### 11197. `bundles/bloxd.io/main.js` (Changed code · before: `L141405-L141406` → after: `L141038-L141039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141038-L141039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141038-L141039) · [Before (L141405-L141406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141405-L141406)

```diff
-         const cU = UU => (0, EU.j)(pU, UU),
-           XU = UU.cardEyebrow && null !== (aU = UU.variationTitle) && void 0 !== aU ? aU : UU.title,
+         const wC = CC => (0, IC.k)(FC, CC),
+           cC = CC.cardEyebrow && null !== (zC = CC.variationTitle) && void 0 !== zC ? zC : CC.title,
```

#### 11198. `bundles/bloxd.io/main.js` (Changed code · before: `L141410` → after: `L141043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141043) · [Before (L141410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141410)

```diff
-           titleKey: null !== dU && void 0 !== dU ? dU : XU,
+           titleKey: null !== gC && void 0 !== gC ? gC : cC,
```

#### 11199. `bundles/bloxd.io/main.js` (Changed code · before: `L141414` → after: `L141047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141047) · [Before (L141414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141414)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , , (CC, FC, zC) => {
```

#### 11200. `bundles/bloxd.io/main.js` (Changed code · before: `L141416-L141422` → after: `L141049-L141055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141049-L141055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141049-L141055) · [Before (L141416-L141422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141416-L141422)

```diff
-         c: () => vU,
-         d: () => AU,
-         h: () => nU,
-         i: () => DU,
-         m: () => KU,
-         q: () => sU,
-         s: () => MU
+         e: () => pC,
+         f: () => nC,
+         j: () => MC,
+         n: () => vC,
+         o: () => iC,
+         s: () => kC,
+         w: () => NC
```

#### 11201. `bundles/bloxd.io/main.js` (Changed code · before: `L141424` → after: `L141057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141057) · [Before (L141424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141424)

```diff
-       var EU = aU(768);
+       var IC = zC(810);
```

#### 11202. `bundles/bloxd.io/main.js` (Changed code · before: `L141473` → after: `L141106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141106) · [Before (L141473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141473)

```diff
-           playsPerDay: void 0 !== pU && aU ? pU / aU : null,
+           playsPerDay: void 0 !== FC && zC ? FC / zC : null,
```

#### 11203. `bundles/bloxd.io/main.js` (Changed code · before: `L141475` → after: `L141108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141108) · [Before (L141475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141475)

```diff
-           retention: void 0 !== pU && EU ? pU / EU : null
+           retention: void 0 !== FC && IC ? FC / IC : null
```

#### 11204. `bundles/bloxd.io/main.js` (Changed code · before: `L141480` → after: `L141113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141113) · [Before (L141480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141480)

```diff
-         return (0, EU.H)(Math.round(UU))
+         return (0, IC.J)(Math.round(CC))
```

#### 11205. `bundles/bloxd.io/main.js` (Changed code · before: `L141486` → after: `L141119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141119) · [Before (L141486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141486)

```diff
-         return `${Math.floor(pU/60)}:${aU.toString().padStart(2,"0")}`
+         return `${Math.floor(FC/60)}:${zC.toString().padStart(2,"0")}`
```

#### 11206. `bundles/bloxd.io/main.js` (Changed code · before: `L141495` → after: `L141128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141128) · [Before (L141495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141495)

```diff
-         const EU = null !== (pU = UU.rankCategories) && void 0 !== pU ? pU : [],
+         const IC = null !== (FC = CC.rankCategories) && void 0 !== FC ? FC : [],
```

#### 11207. `bundles/bloxd.io/main.js` (Changed code · before: `L141498` → after: `L141131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141131) · [Before (L141498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141498)

```diff
-           headlineRank: null !== (aU = EU.find((UU => UU.rankCategory === cU))) && void 0 !== aU ? aU : null,
+           headlineRank: null !== (zC = IC.find((CC => CC.rankCategory === wC))) && void 0 !== zC ? zC : null,
```

#### 11208. `bundles/bloxd.io/main.js` (Changed code · before: `L141507` → after: `L141140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141140) · [Before (L141507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141507)

```diff
-           detail: `not enough data: ${UU.players} of ${cU}`
+           detail: `not enough data: ${CC.players} of ${wC}`
```

#### 11209. `bundles/bloxd.io/main.js` (Changed code · before: `L141511-L141512` → after: `L141144-L141145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141144-L141145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141144-L141145) · [Before (L141511-L141512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141511-L141512)

```diff
-           value: `${aU}%`,
-           detail: `likely ${EU}-${XU}%, ${UU.players} players`
+           value: `${zC}%`,
+           detail: `likely ${IC}-${cC}%, ${CC.players} players`
```

#### 11210. `bundles/bloxd.io/main.js` (Changed code · before: `L141515` → after: `L141148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141148) · [Before (L141515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141515)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , (CC, FC, zC) => {
```

#### 11211. `bundles/bloxd.io/main.js` (Changed code · before: `L141517` → after: `L141150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141150) · [Before (L141517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141517)

```diff
-         c: () => MU
+         b: () => NC
```

#### 11212. `bundles/bloxd.io/main.js` (Changed code · before: `L141519-L141521` → after: `L141152-L141154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141152-L141154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141152-L141154) · [Before (L141519-L141521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141519-L141521)

```diff
-       var EU = aU(76),
-         cU = aU(2056),
-         XU = aU(1484);
+       var IC = zC(81),
+         wC = zC(2052),
+         cC = zC(1479);
```

#### 11213. `bundles/bloxd.io/main.js` (Changed code · before: `L141538` → after: `L141171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141171) · [Before (L141538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141538)

```diff
-             AU(await cU.e.getCustomGamePlaces(UU))
+             nC(await wC.d.getCustomGamePlaces(CC))
```

#### 11214. `bundles/bloxd.io/main.js` (Changed code · before: `L141560` → after: `L141193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141193) · [Before (L141560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141560)

```diff
-     }, , (UU, pU, aU) => {
+     }, , , , , , , (CC, FC, zC) => {
```

#### 11215. `bundles/bloxd.io/main.js` (Changed code · before: `L141564` → after: `L141199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141199) · [Before (L141564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141564)

```diff
-         j: () => hU,
+         k: () => kC,
```

#### 11216. `bundles/bloxd.io/main.js` (Changed code · before: `L141566-L141568` → after: `L141201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141201) · [Before (L141566-L141568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141566-L141568)

```diff
-         n: () => sU,
-         q: () => AU,
-         u: () => DU
+         q: () => vC
```

#### 11217. `bundles/bloxd.io/main.js` (Changed code · before: `L141570` → after: `L141203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141203) · [Before (L141570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141570)

```diff
-       var EU = aU(28);
+       var IC = zC(29);
```

#### 11218. `bundles/bloxd.io/main.js` (Changed code · before: `L141589` → after: `L141222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141222) · [Before (L141589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141589)

```diff
-         const EU = await Promise.race([Promise.resolve().then((() => aU(1484))).then((UU => {
+         const IC = await Promise.race([Promise.resolve().then((() => zC(1479))).then((CC => {
```

#### 11219. `bundles/bloxd.io/main.js` (Changed code · before: `L141594` → after: `L141227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141227) · [Before (L141594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141594)

```diff
-         })).catch((pU => (console.error(`Debug feature ${UU} stays off without the player's context:`, pU), null))), new Promise((UU => {
+         })).catch((FC => (console.error(`Debug feature ${CC} stays off without the player's context:`, FC), null))), new Promise((CC => {
```

#### 11220. `bundles/bloxd.io/main.js` (Changed code · before: `L141599` → after: `L141232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141232) · [Before (L141599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141599)

```diff
-         return "late" === EU ? (console.warn(`Debug feature ${UU} stays off: no player context within 5 s`), !1) : null !== EU && sU(UU, EU)
+         return "late" === IC ? (console.warn(`Debug feature ${CC} stays off: no player context within 5 s`), !1) : null !== IC && kC(CC, IC)
```

#### 11221. `bundles/bloxd.io/main.js` (Changed code · before: `L141605` → after: `L141238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141238) · [Before (L141605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141605)

```diff
-         } = (0, EU.o)(["enabledDebugFeatures"]);
+         } = (0, IC.q)(["enabledDebugFeatures"]);
```

#### 11222. `bundles/bloxd.io/main.js` (Changed code · before: `L141610` → after: `L141243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141243) · [Before (L141610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141610)

```diff
-         return !0 === EU.e.get("enabledDebugFeatures")[UU]
+         return !0 === IC.b.get("enabledDebugFeatures")[CC]
```

#### 11223. `bundles/bloxd.io/main.js` (Changed code · before: `L141615` → after: `L141248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141248) · [Before (L141615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141615)

```diff
-           ...EU.e.get("enabledDebugFeatures")
+           ...IC.b.get("enabledDebugFeatures")
```

#### 11224. `bundles/bloxd.io/main.js` (Changed code · before: `L141617` → after: `L141250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141250) · [Before (L141617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141617)

```diff
-         !0 === pU[UU] ? delete pU[UU] : pU[UU] = !0, EU.e.set({
+         !0 === FC[CC] ? delete FC[CC] : FC[CC] = !0, IC.b.set({
```

#### 11225. `bundles/bloxd.io/main.js` (Changed code · before: `L141621` → after: `L141254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141254) · [Before (L141621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141621)

```diff
-     }, , , , (UU, pU, aU) => {
+     }, , , , , , , , (CC, FC, zC) => {
```

#### 11226. `bundles/bloxd.io/main.js` (Changed code · before: `L141625` → after: `L141258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141258) · [Before (L141625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141625)

```diff
-       var EU = aU(1718);
+       var IC = zC(1707);
```

#### 11227. `bundles/bloxd.io/main.js` (Changed code · before: `L141630` → after: `L141263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141263) · [Before (L141630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141630)

```diff
-         "AbortError" !== cU && "NotAllowedError" !== cU && (console.error(UU, pU), (0, EU.bC)(new Error(`${UU} (${cU})`), {
+         "AbortError" !== wC && "NotAllowedError" !== wC && (console.error(CC, FC), (0, IC.bS)(new Error(`${CC} (${wC})`), {
```

#### 11228. `bundles/bloxd.io/main.js` (Changed code · before: `L141635` → after: `L141268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141268) · [Before (L141635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141635)

```diff
-     }, , , , , , , (UU, pU, aU) => {
+     }, , , , , , (CC, FC, zC) => {
```

#### 11229. `bundles/bloxd.io/main.js` (Changed code · before: `L141637` → after: `L141270-L141271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141270-L141271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141270-L141271) · [Before (L141637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141637)

```diff
-         c: () => vU,
+         b: () => pC,
+         d: () => nC,
```

#### 11230. `bundles/bloxd.io/main.js` (Changed code · before: `L141639-L141640` → after: `L141273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141273) · [Before (L141639-L141640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141639-L141640)

```diff
-         i: () => DU,
-         m: () => MU
+         g: () => NC
```

#### 11231. `bundles/bloxd.io/main.js` (Changed code · before: `L141642-L141648` → after: `L141275-L141281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141275-L141281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141275-L141281) · [Before (L141642-L141648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141642-L141648)

```diff
-       var EU = aU(76),
-         cU = aU(3977),
-         XU = aU(28),
-         dU = aU(2760),
-         HU = aU(1832),
-         sU = aU(1874),
-         hU = aU(2010);
+       var IC = zC(81),
+         wC = zC(3995),
+         cC = zC(29),
+         gC = zC(2744),
+         yC = zC(1812),
+         kC = zC(1856),
+         GC = zC(1981);
```

#### 11232. `bundles/bloxd.io/main.js` (Changed code · before: `L141651` → after: `L141284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141284) · [Before (L141651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141651)

```diff
-         const [UU, pU] = (0, EU.useState)(HU.y);
+         const [CC, FC] = (0, IC.useState)(yC.t);
```

#### 11233. `bundles/bloxd.io/main.js` (Changed code · before: `L141654` → after: `L141287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141287) · [Before (L141654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141654)

```diff
-             pU((0, HU.y)())
+             FC((0, yC.t)())
```

#### 11234. `bundles/bloxd.io/main.js` (Changed code · before: `L141656` → after: `L141289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141289) · [Before (L141656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141656)

```diff
-           return UU(), (0, sU.i)(UU)
+           return CC(), (0, kC.e)(CC)
```

#### 11235. `bundles/bloxd.io/main.js` (Changed code · before: `L141661` → after: `L141294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141294) · [Before (L141661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141661)

```diff
-         return null === (0, HU.y)() && XU.e.get("clientEscMenuOptions").showChat
+         return null === (0, yC.t)() && cC.b.get("clientEscMenuOptions").showChat
```

#### 11236. `bundles/bloxd.io/main.js` (Changed code · before: `L141665` → after: `L141298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141298) · [Before (L141665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141665)

```diff
-         return (0, XU.o)(["clientEscMenuOptions"]), DU(), vU()
+         return (0, cC.q)(["clientEscMenuOptions"]), vC(), pC()
```

#### 11237. `bundles/bloxd.io/main.js` (Changed code · before: `L141670` → after: `L141303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141303) · [Before (L141670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141670)

```diff
-           key: cU.c,
+           key: wC.e,
```

#### 11238. `bundles/bloxd.io/main.js` (Changed code · before: `L141679` → after: `L141312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141312) · [Before (L141679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141679)

```diff
-         }), [UU]), (0, hU.c)("gameConnectionResumed", (() => {
+         }), [CC]), (0, GC.d)("gameConnectionResumed", (() => {
```

#### 11239. `bundles/bloxd.io/main.js` (Changed code · before: `L141683` → after: `L141316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141316) · [Before (L141683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141683)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , (CC, FC, zC) => {
```

#### 11240. `bundles/bloxd.io/main.js` (Changed code · before: `L141685` → after: `L141318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141318) · [Before (L141685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141685)

```diff
-         b: () => nU
+         d: () => MC
```

#### 11241. `bundles/bloxd.io/main.js` (Changed code · before: `L141687-L141688` → after: `L141320-L141321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141320-L141321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141320-L141321) · [Before (L141687-L141688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141687-L141688)

```diff
-       aU(76);
-       var EU = aU(1423),
+       zC(81);
+       var IC = zC(1420),
```

#### 11242. `bundles/bloxd.io/main.js` (Changed code · before: `L141690-L141697` → after: `L141323-L141330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141323-L141330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141323-L141330) · [Before (L141690-L141697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141690-L141697)

```diff
-         XU = aU(1609),
-         dU = aU(106),
-         HU = aU(3434),
-         sU = aU(1906),
-         hU = aU(1932),
-         DU = aU(3878),
-         vU = aU(3880),
-         AU = aU(1455);
+         cC = zC(1598),
+         gC = zC(119),
+         yC = zC(3465),
+         kC = zC(1889),
+         GC = zC(1918),
+         vC = zC(3896),
+         pC = zC(3904),
+         nC = zC(1449);
```

#### 11243. `bundles/bloxd.io/main.js` (Changed code · before: `L141707` → after: `L141340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141340) · [Before (L141707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141707)

```diff
-         } = (0, XU.J)(), MU = (0, HU.h)(pU);
+         } = (0, cC.D)(), NC = (0, yC.h)(FC);
```

#### 11244. `bundles/bloxd.io/main.js` (Changed code · before: `L141709` → after: `L141342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141342) · [Before (L141709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141709)

```diff
-           children: (0, DU.d)(MU, dU.featureFlags.useSocialFeatures).map((UU => {
+           children: (0, vC.e)(NC, gC.featureFlags.useSocialFeatures).map((CC => {
```

#### 11245. `bundles/bloxd.io/main.js` (Changed code · before: `L141714` → after: `L141347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141347) · [Before (L141714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141714)

```diff
-             } = DU.h[UU];
+             } = vC.m[CC];
```

#### 11246. `bundles/bloxd.io/main.js` (Changed code · before: `L141723` → after: `L141356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141356) · [Before (L141723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141723)

```diff
-                 className: cU()("PlayerExclusionButton", `PlayerExclusionButton-${UU}`, aU),
+                 className: wC()("PlayerExclusionButton", `PlayerExclusionButton-${CC}`, zC),
```

#### 11247. `bundles/bloxd.io/main.js` (Changed code · before: `L141725` → after: `L141358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141358) · [Before (L141725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141725)

```diff
-                   null === EU || void 0 === EU || EU(), (0, vU.c)(UU, pU, {
+                   null === IC || void 0 === IC || IC(), (0, pC.g)(CC, FC, {
```

#### 11248. `bundles/bloxd.io/main.js` (Changed code · before: `L141737` → after: `L141370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141370) · [Before (L141737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141737)

```diff
-     }, , , , , , , , , (UU, pU, aU) => {
+     }, , , (CC, FC, zC) => {
```

#### 11249. `bundles/bloxd.io/main.js` (Changed code · before: `L141739` → after: `L141372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141372) · [Before (L141739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141739)

```diff
-         d: () => cU
+         e: () => wC
```

#### 11250. `bundles/bloxd.io/main.js` (Changed code · before: `L141741` → after: `L141374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141374) · [Before (L141741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141741)

```diff
-       var EU = aU(5093);
+       var IC = zC(5096);
```

#### 11251. `bundles/bloxd.io/main.js` (Changed code · before: `L141744` → after: `L141377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141377) · [Before (L141744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141744)

```diff
-         return (0, EU.h)("seasonPassLiveXp")
+         return (0, IC.l)("seasonPassLiveXp")
```

#### 11252. `bundles/bloxd.io/main.js` (Changed code · before: `L141746` → after: `L141379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141379) · [Before (L141746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141746)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , (CC, FC, zC) => {
```

#### 11253. `bundles/bloxd.io/main.js` (Changed code · before: `L141748-L141750` → after: `L141381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141381) · [Before (L141748-L141750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141748-L141750)

```diff
-         c: () => VU,
-         f: () => fU,
-         g: () => KU,
+         e: () => tC,
```

#### 11254. `bundles/bloxd.io/main.js` (Changed code · before: `L141752` → after: `L141383-L141385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141383-L141385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141383-L141385) · [Before (L141752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141752)

```diff
-         i: () => lU
+         j: () => iC,
+         m: () => VC,
+         n: () => aC
```

#### 11255. `bundles/bloxd.io/main.js` (Changed code · before: `L141754-L141757` → after: `L141387-L141390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141387-L141390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141387-L141390) · [Before (L141754-L141757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141754-L141757)

```diff
-       var EU = aU(463),
-         cU = aU(1882),
-         XU = aU(43),
-         dU = aU(1572);
+       var IC = zC(474),
+         wC = zC(1858),
+         cC = zC(53),
+         gC = zC(1555);
```

#### 11256. `bundles/bloxd.io/main.js` (Changed code · before: `L141768` → after: `L141401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141401) · [Before (L141768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141768)

```diff
-         return `${EU.b}|${MU.join(",")}`
+         return `${IC.e}|${NC.join(",")}`
```

#### 11257. `bundles/bloxd.io/main.js` (Changed code · before: `L141780` → after: `L141413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141413) · [Before (L141780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141780)

```diff
-         return null !== (pU = null === (aU = /(https?:\/\/[^\s'")]+?\.(?:m?js|css|wasm))(?=$|[?#\s'")])/.exec(cU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+         return null !== (FC = null === (zC = /(https?:\/\/[^\s'")]+?\.(?:m?js|css|wasm))(?=$|[?#\s'")])/.exec(wC)) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : null
```

#### 11258. `bundles/bloxd.io/main.js` (Changed code · before: `L141789` → after: `L141422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141422) · [Before (L141789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141789)

```diff
-         return (0, dU.p)(bU(UU), {
+         return (0, gC.i)(JC(CC), {
```

#### 11259. `bundles/bloxd.io/main.js` (Changed code · before: `L141815` → after: `L141448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141448) · [Before (L141815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141815)

```diff
-         const UU = XU.j.getItem(HU);
+         const CC = cC.m.getItem(yC);
```

#### 11260. `bundles/bloxd.io/main.js` (Changed code · before: `L141823` → after: `L141456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141456) · [Before (L141823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141823)

```diff
-           if (WU().includes(DU)) return console.warn(`A file failed to load at ${UU.site} after this tab reloaded from this build once: not reloading again`), !1;
+           if (WC().includes(vC)) return console.warn(`A file failed to load at ${CC.site} after this tab reloaded from this build once: not reloading again`), !1;
```

#### 11261. `bundles/bloxd.io/main.js` (Changed code · before: `L141825-L141826` → after: `L141458-L141459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141458-L141459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141458-L141459) · [Before (L141825-L141826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141825-L141826)

```diff
-             nU = null !== (aU = UU.urls) && void 0 !== aU ? aU : null === vU ? [] : [vU];
-           if (!UU.outdated && 0 === nU.length && !(0, cU.d)(UU.error)) return !1;
+             MC = null !== (zC = CC.urls) && void 0 !== zC ? zC : null === pC ? [] : [pC];
+           if (!CC.outdated && 0 === MC.length && !(0, wC.f)(CC.error)) return !1;
```

#### 11262. `bundles/bloxd.io/main.js` (Changed code · before: `L141830` → after: `L141463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141463) · [Before (L141830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141830)

```diff
-           if (!XU.j.setItem(HU, [...WU(), DU].slice(-hU))) return !1;
+           if (!cC.m.setItem(yC, [...WC(), vC].slice(-GC))) return !1;
```

#### 11263. `bundles/bloxd.io/main.js` (Changed code · before: `L141834-L141835` → after: `L141467-L141468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141467-L141468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141467-L141468) · [Before (L141834-L141835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141834-L141835)

```diff
-             url: null !== (EU = nU[0]) && void 0 !== EU ? EU : "",
-             error: UU.error instanceof Error ? `${UU.error.name}: ${UU.error.message}` : String(UU.error),
+             url: null !== (IC = MC[0]) && void 0 !== IC ? IC : "",
+             error: CC.error instanceof Error ? `${CC.error.name}: ${CC.error.message}` : String(CC.error),
```

#### 11264. `bundles/bloxd.io/main.js` (Changed code · before: `L141838` → after: `L141471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141471) · [Before (L141838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141838)

```diff
-           return XU.j.setItem(sU, MU), AU = !0, console.warn(`A deploy replaced this page's build (${UU.site} failed to load ${MU.url}): reloading once`), await (null === (dU = pU.beforeReload) || void 0 === dU ? void 0 : dU.call(pU).catch((() => {}))), pU.reload(), !0
+           return cC.m.setItem(kC, NC), nC = !0, console.warn(`A deploy replaced this page's build (${CC.site} failed to load ${NC.url}): reloading once`), await (null === (gC = FC.beforeReload) || void 0 === gC ? void 0 : gC.call(FC).catch((() => {}))), FC.reload(), !0
```

#### 11265. `bundles/bloxd.io/main.js` (Changed code · before: `L141846` → after: `L141479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141479) · [Before (L141846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141846)

```diff
-         const aU = XU.j.getItem(sU);
+         const zC = cC.m.getItem(kC);
```

#### 11266. `bundles/bloxd.io/main.js` (Changed code · before: `L141848` → after: `L141481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141481) · [Before (L141848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141848)

```diff
-         XU.j.removeItem(sU);
+         cC.m.removeItem(kC);
```

#### 11267. `bundles/bloxd.io/main.js` (Changed code · before: `L141853-L141854` → after: `L141486-L141487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141486-L141487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141486-L141487) · [Before (L141853-L141854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141853-L141854)

```diff
-           url: String(null !== (UU = EU.url) && void 0 !== UU ? UU : ""),
-           error: String(null !== (pU = EU.error) && void 0 !== pU ? pU : ""),
+           url: String(null !== (CC = IC.url) && void 0 !== CC ? CC : ""),
+           error: String(null !== (FC = IC.error) && void 0 !== FC ? FC : ""),
```

#### 11268. `bundles/bloxd.io/main.js` (Changed code · before: `L141858` → after: `L141491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141491) · [Before (L141858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141858)

```diff
-     }, , , (UU, pU, aU) => {
+     }, , , , , , (CC, FC, zC) => {
```

#### 11269. `bundles/bloxd.io/main.js` (Changed code · before: `L141860` → after: `L141493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141493) · [Before (L141860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141860)

```diff
-         e: () => Ma
+         b: () => Mz
```

#### 11270. `bundles/bloxd.io/main.js` (Changed code · before: `L141862-L141868` → after: `L141495-L141501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141495-L141501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141495-L141501) · [Before (L141862-L141868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141862-L141868)

```diff
-       var EU = aU(76),
-         cU = aU(2082),
-         XU = aU(1913),
-         dU = aU(1916),
-         HU = aU(7489),
-         sU = aU(4898),
-         hU = aU(4905);
+       var IC = zC(81),
+         wC = zC(2081),
+         cC = zC(1900),
+         gC = zC(1903),
+         yC = zC(7498),
+         kC = zC(4905),
+         GC = zC(4918);
```

#### 11271. `bundles/bloxd.io/main.js` (Changed code · before: `L141940` → after: `L141573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141573) · [Before (L141940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141940)

```diff
-             var EU, cU = (EU = UU.call(this, pU, aU) || this).handleExited.bind((0, HU.c)(EU));
+             var IC, wC = (IC = CC.call(this, FC, zC) || this).handleExited.bind((0, yC.b)(IC));
```

#### 11272. `bundles/bloxd.io/main.js` (Changed code · before: `L141948` → after: `L141581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141581) · [Before (L141948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141948)

```diff
-           }(0, sU.e)(pU, UU);
+           }(0, kC.b)(FC, CC);
```

#### 11273. `bundles/bloxd.io/main.js` (Changed code · before: `L141976` → after: `L141609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141609) · [Before (L141976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L141976)

```diff
-               var aU = (0, dU.e)({}, pU.children);
+               var zC = (0, gC.b)({}, FC.children);
```

#### 11274. `bundles/bloxd.io/main.js` (Changed code · before: `L142002-L142003` → after: `L141635-L141636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141635-L141636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141635-L141636) · [Before (L142002-L142003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142002-L142003)

```diff
-       var bU = aU(89),
-         CU = aU(1423),
+       var JC = zC(98),
+         fC = zC(1420),
```

#### 11275. `bundles/bloxd.io/main.js` (Changed code · before: `L142005-L142011` → after: `L141638-L141644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141638-L141644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141638-L141644) · [Before (L142005-L142011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142005-L142011)

```diff
-         TU = aU(2287),
-         fU = aU(467),
-         WU = aU(1609),
-         qU = aU(3084),
-         lU = aU(5358),
-         RU = aU(2276),
-         FU = aU(2265);
+         SC = zC(2267),
+         PC = zC(481),
+         WC = zC(1598),
+         VC = zC(3091),
+         aC = zC(5346),
+         HC = zC(2256),
+         RC = zC(2251);
```

#### 11276. `bundles/bloxd.io/main.js` (Changed code · before: `L142014-L142016` → after: `L141647-L141649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141647-L141649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141647-L141649) · [Before (L142014-L142016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142014-L142016)

```diff
-         const [UU, pU] = (0, EU.useState)(FU.k.getToasts());
-         return (0, EU.useEffect)((() => (pU(FU.k.getToasts()), FU.k.addListener((() => {
-           pU(FU.k.getToasts())
+         const [CC, FC] = (0, IC.useState)(RC.f.getToasts());
+         return (0, IC.useEffect)((() => (FC(RC.f.getToasts()), RC.f.addListener((() => {
+           FC(RC.f.getToasts())
```

#### 11277. `bundles/bloxd.io/main.js` (Changed code · before: `L142019-L142033` → after: `L141652-L141666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141652-L141666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141652-L141666) · [Before (L142019-L142033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142019-L142033)

```diff
-       var IU = aU(2267),
-         ZU = aU(28),
-         xU = aU(3388),
-         zU = aU(6291),
-         BU = aU(2231),
-         uU = aU(1436),
-         YU = aU(7397),
-         NU = aU(7400),
-         LU = aU(7414),
-         GU = aU(3272),
-         SU = aU(2243),
-         iU = aU(5029),
-         jU = aU(3265),
-         eU = aU(4934),
-         QU = aU(1455);
+       var bC = zC(2253),
+         xC = zC(29),
+         ZC = zC(3396),
+         EC = zC(6279),
+         QC = zC(2229),
+         DC = zC(1435),
+         uC = zC(7404),
+         qC = zC(7406),
+         dC = zC(7423),
+         hC = zC(3266),
+         TC = zC(2239),
+         BC = zC(5033),
+         XC = zC(3256),
+         mC = zC(4942),
+         LC = zC(1449);
```

#### 11278. `bundles/bloxd.io/main.js` (Changed code · before: `L142043` → after: `L141676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141676) · [Before (L142043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142043)

```diff
-         } = (0, WU.J)();
+         } = (0, WC.D)();
```

#### 11279. `bundles/bloxd.io/main.js` (Changed code · before: `L142046` → after: `L141679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141679) · [Before (L142046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142046)

```diff
-             analyticsClick: (0, GU.h)(pU, !0, EU),
+             analyticsClick: (0, hC.g)(FC, !0, IC),
```

#### 11280. `bundles/bloxd.io/main.js` (Changed code · before: `L142048` → after: `L141681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141681) · [Before (L142048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142048)

```diff
-               (0, GU.f)(pU)
+               (0, hC.c)(FC)
```

#### 11281. `bundles/bloxd.io/main.js` (Changed code · before: `L142053` → after: `L141686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141686) · [Before (L142053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142053)

```diff
-             analyticsClick: (0, GU.h)(pU, !1, EU),
+             analyticsClick: (0, hC.g)(FC, !1, IC),
```

#### 11282. `bundles/bloxd.io/main.js` (Changed code · before: `L142055` → after: `L141688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141688) · [Before (L142055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142055)

```diff
-               SU.e.declineInvite(pU.id)
+               TC.b.declineInvite(FC.id)
```

#### 11283. `bundles/bloxd.io/main.js` (Changed code · before: `L142072-L142073` → after: `L141705-L141706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141705-L141706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141705-L141706) · [Before (L142072-L142073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142072-L142073)

```diff
-         } = (0, WU.J)(), XU = "playRequest" === pU.destination.kind;
-         return (0, QU.jsxs)(eU.d, {
+         } = (0, WC.D)(), cC = "playRequest" === FC.destination.kind;
+         return (0, LC.jsxs)(mC.c, {
```

#### 11284. `bundles/bloxd.io/main.js` (Changed code · before: `L142076` → after: `L141709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141709) · [Before (L142076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142076)

```diff
-             children: (0, QU.jsx)(iU.d, {
+             children: (0, LC.jsx)(BC.c, {
```

#### 11285. `bundles/bloxd.io/main.js` (Changed code · before: `L142081` → after: `L141714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141714) · [Before (L142081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142081)

```diff
-             children: (0, QU.jsx)(iU.f, {
+             children: (0, LC.jsx)(BC.g, {
```

#### 11286. `bundles/bloxd.io/main.js` (Changed code · before: `L142096` → after: `L141729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141729) · [Before (L142096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142096)

```diff
-               analyticsClick: (0, GU.h)(pU, !0, "toast"),
+               analyticsClick: (0, hC.g)(FC, !0, "toast"),
```

#### 11287. `bundles/bloxd.io/main.js` (Changed code · before: `L142098` → after: `L141731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141731) · [Before (L142098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142098)

```diff
-                 (0, GU.f)(pU)
+                 (0, hC.c)(FC)
```

#### 11288. `bundles/bloxd.io/main.js` (Changed code · before: `L142106-L142112` → after: `L141739-L141745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141739-L141745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141739-L141745) · [Before (L142106-L142112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142106-L142112)

```diff
-       var yU = aU(3331),
-         kU = aU(3410),
-         oU = aU(3452),
-         gU = aU(3787),
-         mU = aU(1932),
-         wU = aU(3267),
-         OU = aU(2038);
+       var sC = zC(3327),
+         jC = zC(3430),
+         KC = zC(3494),
+         YC = zC(3819),
+         rC = zC(1918),
+         AC = zC(3261),
+         oC = zC(2028);
```

#### 11289. `bundles/bloxd.io/main.js` (Changed code · before: `L142124` → after: `L141757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141757) · [Before (L142124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142124)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11290. `bundles/bloxd.io/main.js` (Changed code · before: `L142126-L142128` → after: `L141759-L141761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141759-L141761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141759-L141761) · [Before (L142126-L142128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142126-L142128)

```diff
-         } = (0, SU.h)();
-         (0, yU.g)(), (0, ZU.o)(["gameState"]);
-         const hU = (0, kU.h)(cU, sU),
+         } = (0, TC.g)();
+         (0, sC.k)(), (0, xC.q)(["gameState"]);
+         const GC = (0, jC.e)(wC, kC),
```

#### 11291. `bundles/bloxd.io/main.js` (Changed code · before: `L142130-L142131` → after: `L141763-L141764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141763-L141764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141763-L141764) · [Before (L142130-L142131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142130-L142131)

```diff
-           vU = (0, kU.e)(cU, sU),
-           AU = null !== (pU = null === vU || void 0 === vU ? void 0 : vU.id) && void 0 !== pU ? pU : null;
+           pC = (0, jC.c)(wC, kC),
+           nC = null !== (FC = null === pC || void 0 === pC ? void 0 : pC.id) && void 0 !== FC ? FC : null;
```

#### 11292. `bundles/bloxd.io/main.js` (Changed code · before: `L142135` → after: `L141768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141768) · [Before (L142135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142135)

```diff
-             null !== AU && FU.k.noteActionShown(aU, AU)
+             null !== nC && RC.f.noteActionShown(zC, nC)
```

#### 11293. `bundles/bloxd.io/main.js` (Changed code · before: `L142137` → after: `L141770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141770) · [Before (L142137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142137)

```diff
-         const [nU, ...MU] = hU, KU = 0 === MU.length ? nU : null;
+         const [MC, ...NC] = GC, iC = 0 === NC.length ? MC : null;
```

#### 11294. `bundles/bloxd.io/main.js` (Changed code · before: `L142145` → after: `L141778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141778) · [Before (L142145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142145)

```diff
-         }), (0, QU.jsxs)(eU.d, {
+         }), (0, LC.jsxs)(mC.c, {
```

#### 11295. `bundles/bloxd.io/main.js` (Changed code · before: `L142149` → after: `L141782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141782) · [Before (L142149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142149)

```diff
-             children: [(null === KU || void 0 === KU ? void 0 : KU.preview) && (0, QU.jsx)(gU.e, {
+             children: [(null === iC || void 0 === iC ? void 0 : iC.preview) && (0, LC.jsx)(YC.c, {
```

#### 11296. `bundles/bloxd.io/main.js` (Changed code · before: `L142167` → after: `L141800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141800) · [Before (L142167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142167)

```diff
-               answersToY: (0, wU.p)(vU),
+               answersToY: (0, AC.u)(pC),
```

#### 11297. `bundles/bloxd.io/main.js` (Changed code · before: `L142169` → after: `L141802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141802) · [Before (L142169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142169)

```diff
-                 const UU = (0, kU.e)(cU, SU.e.getSocialState().friends);
+                 const CC = (0, jC.c)(wC, TC.b.getSocialState().friends);
```

#### 11298. `bundles/bloxd.io/main.js` (Changed code · before: `L142188` → after: `L141821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141821) · [Before (L142188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142188)

```diff
-         } = (0, WU.J)(), EU = (0, oU.d)("inGame" === pU.status ? pU.inGameNameWithVariation : null, "inGame" === pU.status ? pU.inLobbyName : null);
+         } = (0, WC.D)(), IC = (0, KC.c)("inGame" === FC.status ? FC.inGameNameWithVariation : null, "inGame" === FC.status ? FC.inLobbyName : null);
```

#### 11299. `bundles/bloxd.io/main.js` (Changed code · before: `L142197-L142198` → after: `L141830-L141831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141830-L141831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141830-L141831) · [Before (L142197-L142198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142197-L142198)

```diff
-       var ap = aU(1428),
-         Ep = aU(3370);
+       var zF = zC(1426),
+         IF = zC(3382);
```

#### 11300. `bundles/bloxd.io/main.js` (Changed code · before: `L142209` → after: `L141842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141842) · [Before (L142209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142209)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11301. `bundles/bloxd.io/main.js` (Changed code · before: `L142211` → after: `L141844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141844) · [Before (L142211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142211)

```diff
-         } = (0, ZU.o)(["isTouchScreen"]);
+         } = (0, xC.q)(["isTouchScreen"]);
```

#### 11302. `bundles/bloxd.io/main.js` (Changed code · before: `L142213-L142214` → after: `L141846-L141847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141846-L141847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141846-L141847) · [Before (L142213-L142214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142213-L142214)

```diff
-           cU && FU.k.noteActionShown(pU, wU.s)
-         }), [pU, cU]), (0, QU.jsxs)(eU.d, {
+           wC && RC.f.noteActionShown(FC, AC.x)
+         }), [FC, wC]), (0, LC.jsxs)(mC.c, {
```

#### 11303. `bundles/bloxd.io/main.js` (Changed code · before: `L142218` → after: `L141851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141851) · [Before (L142218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142218)

```diff
-             children: (0, QU.jsx)(gU.e, {
+             children: (0, LC.jsx)(YC.c, {
```

#### 11304. `bundles/bloxd.io/main.js` (Changed code · before: `L142257` → after: `L141890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141890) · [Before (L142257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142257)

```diff
-             }), (0, QU.jsx)(jU.i, {
+             }), (0, LC.jsx)(XC.f, {
```

#### 11305. `bundles/bloxd.io/main.js` (Changed code · before: `L142274` → after: `L141907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141907) · [Before (L142274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142274)

```diff
-         } = (0, WU.J)();
+         } = (0, WC.D)();
```

#### 11306. `bundles/bloxd.io/main.js` (Changed code · before: `L142276-L142277` → after: `L141909-L141910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141909-L141910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141909-L141910) · [Before (L142276-L142277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142276-L142277)

```diff
-           cU && FU.k.noteActionShown(pU, wU.K)
-         }), [pU, cU]), (0, QU.jsxs)(eU.d, {
+           wC && RC.f.noteActionShown(FC, AC.R)
+         }), [FC, wC]), (0, LC.jsxs)(mC.c, {
```

#### 11307. `bundles/bloxd.io/main.js` (Changed code · before: `L142298` → after: `L141931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141931) · [Before (L142298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142298)

```diff
-                 ap.d.openPageOver(fU.t.SOCIAL), XU()
+                 zF.f.openPageOver(PC.v.SOCIAL), cC()
```

#### 11308. `bundles/bloxd.io/main.js` (Changed code · before: `L142317` → after: `L141950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141950) · [Before (L142317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142317)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11309. `bundles/bloxd.io/main.js` (Changed code · before: `L142319-L142320` → after: `L141952-L141953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141952-L141953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141952-L141953) · [Before (L142319-L142320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142319-L142320)

```diff
-         } = (0, SU.h)();
-         (0, yU.g)(), (0, ZU.o)(["gameState"]);
+         } = (0, TC.g)();
+         (0, sC.k)(), (0, xC.q)(["gameState"]);
```

#### 11310. `bundles/bloxd.io/main.js` (Changed code · before: `L142322-L142323` → after: `L141955-L141956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141955-L141956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141955-L141956) · [Before (L142322-L142323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142322-L142323)

```diff
-           DU = (0, kU.e)([cU], sU),
-           vU = null !== (pU = null === DU || void 0 === DU ? void 0 : DU.id) && void 0 !== pU ? pU : null;
+           vC = (0, jC.c)([wC], kC),
+           pC = null !== (FC = null === vC || void 0 === vC ? void 0 : vC.id) && void 0 !== FC ? FC : null;
```

#### 11311. `bundles/bloxd.io/main.js` (Changed code · before: `L142325-L142326` → after: `L141958-L141959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141958-L141959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141958-L141959) · [Before (L142325-L142326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142325-L142326)

```diff
-           null !== vU && FU.k.noteActionShown(aU, vU)
-         }), [aU, vU]), (0, QU.jsxs)(eU.d, {
+           null !== pC && RC.f.noteActionShown(zC, pC)
+         }), [zC, pC]), (0, LC.jsxs)(mC.c, {
```

#### 11312. `bundles/bloxd.io/main.js` (Changed code · before: `L142330` → after: `L141963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141963) · [Before (L142330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142330)

```diff
-             children: [hU && (0, QU.jsx)(gU.e, {
+             children: [GC && (0, LC.jsx)(YC.c, {
```

#### 11313. `bundles/bloxd.io/main.js` (Changed code · before: `L142348` → after: `L141981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141981) · [Before (L142348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142348)

```diff
-               answersToY: (0, wU.p)(DU),
+               answersToY: (0, AC.u)(vC),
```

#### 11314. `bundles/bloxd.io/main.js` (Changed code · before: `L142350` → after: `L141983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141983) · [Before (L142350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142350)

```diff
-                 const UU = (0, kU.e)([cU], SU.e.getSocialState().friends);
+                 const CC = (0, jC.c)([wC], TC.b.getSocialState().friends);
```

#### 11315. `bundles/bloxd.io/main.js` (Changed code · before: `L142362-L142364` → after: `L141995-L141997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141995-L141997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141995-L141997) · [Before (L142362-L142364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142362-L142364)

```diff
-       var Hp = aU(3101),
-         sp = aU(4937),
-         hp = aU(5032),
+       var yF = zC(3112),
+         kF = zC(4947),
+         GF = zC(5041),
```

#### 11316. `bundles/bloxd.io/main.js` (Changed code · before: `L142366-L142367` → after: `L141999-L142000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141999-L142000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L141999-L142000) · [Before (L142366-L142367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142366-L142367)

```diff
-         vp = aU(4089),
-         Ap = aU(3417);
+         pF = zC(4087),
+         nF = zC(3438);
```

#### 11317. `bundles/bloxd.io/main.js` (Changed code · before: `L142379` → after: `L142012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142012) · [Before (L142379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142379)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11318. `bundles/bloxd.io/main.js` (Changed code · before: `L142381` → after: `L142014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142014) · [Before (L142381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142381)

```diff
-         } = (0, SU.h)(), hU = (0, vp.e)("friend" === aU.kind ? [] : [aU.sender]), DU = sU.find((UU => "friend" === aU.kind && UU.name === aU.friendName));
+         } = (0, TC.g)(), GC = (0, pF.d)("friend" === zC.kind ? [] : [zC.sender]), vC = kC.find((CC => "friend" === zC.kind && CC.name === zC.friendName));
```

#### 11319. `bundles/bloxd.io/main.js` (Changed code · before: `L142383-L142384` → after: `L142016-L142017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142016-L142017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142016-L142017) · [Before (L142383-L142384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142383-L142384)

```diff
-           XU && FU.k.noteActionShown(pU, wU.H)
-         }), [pU, XU]), (0, QU.jsxs)(eU.d, {
+           cC && RC.f.noteActionShown(FC, AC.O)
+         }), [FC, cC]), (0, LC.jsxs)(mC.c, {
```

#### 11320. `bundles/bloxd.io/main.js` (Changed code · before: `L142388` → after: `L142021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142021) · [Before (L142388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142388)

```diff
-             children: [DU && (0, QU.jsx)(gU.e, {
+             children: [vC && (0, LC.jsx)(YC.c, {
```

#### 11321. `bundles/bloxd.io/main.js` (Changed code · before: `L142397` → after: `L142030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142030) · [Before (L142397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142397)

```diff
-               children: "friend" === aU.kind ? aU.friendName : (0, QU.jsx)(Dp.c, {
+               children: "friend" === zC.kind ? zC.friendName : (0, LC.jsx)(vF.e, {
```

#### 11322. `bundles/bloxd.io/main.js` (Changed code · before: `L142414` → after: `L142047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142047) · [Before (L142414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142414)

```diff
-                 (0, Ap.b)(aU), dU()
+                 (0, nF.c)(zC), gC()
```

#### 11323. `bundles/bloxd.io/main.js` (Changed code · before: `L142422-L142423` → after: `L142055-L142056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142055-L142056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142055-L142056) · [Before (L142422-L142423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142422-L142423)

```diff
-       var Mp = aU(4962),
-         Kp = aU(4101);
+       var NF = zC(4964),
+         iF = zC(4096);
```

#### 11324. `bundles/bloxd.io/main.js` (Changed code · before: `L142434` → after: `L142067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142067) · [Before (L142434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142434)

```diff
-         } = (0, WU.J)();
+         } = (0, WC.D)();
```

#### 11325. `bundles/bloxd.io/main.js` (Changed code · before: `L142436-L142437` → after: `L142069-L142070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142069-L142070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142069-L142070) · [Before (L142436-L142437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142436-L142437)

```diff
-           cU && FU.k.noteActionShown(pU, wU.d)
-         }), [pU, cU]), (0, QU.jsxs)(eU.d, {
+           wC && RC.f.noteActionShown(FC, AC.g)
+         }), [FC, wC]), (0, LC.jsxs)(mC.c, {
```

#### 11326. `bundles/bloxd.io/main.js` (Changed code · before: `L142441` → after: `L142074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142074) · [Before (L142441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142441)

```diff
-             children: (0, QU.jsx)(gU.e, {
+             children: (0, LC.jsx)(YC.c, {
```

#### 11327. `bundles/bloxd.io/main.js` (Changed code · before: `L142461` → after: `L142094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142094) · [Before (L142461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142461)

```diff
-                 }), (0, Kp.c)(aU.name), XU()
+                 }), (0, iF.d)(zC.name), cC()
```

#### 11328. `bundles/bloxd.io/main.js` (Changed code · before: `L142474-L142477` → after: `L142107-L142110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142107-L142110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142107-L142110) · [Before (L142474-L142477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142474-L142477)

```diff
-       var bp = aU(2010),
-         Cp = aU(3142),
-         rp = aU(5516),
-         Tp = aU(4117);
+       var JF = zC(1981),
+         fF = zC(3148),
+         UF = zC(5502),
+         SF = zC(4110);
```

#### 11329. `bundles/bloxd.io/main.js` (Changed code · before: `L142487` → after: `L142120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142120) · [Before (L142487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142487)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11330. `bundles/bloxd.io/main.js` (Changed code · before: `L142490` → after: `L142123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142123) · [Before (L142490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142490)

```diff
-         } = (0, Tp.i)(pU), {
+         } = (0, SF.g)(FC), {
```

#### 11331. `bundles/bloxd.io/main.js` (Changed code · before: `L142493` → after: `L142126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142126) · [Before (L142493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142493)

```diff
-         } = (0, ZU.o)(["isTouchScreen", "menuStack"]), DU = (0, bp.e)("pointerLockUpdate", Boolean(document.pointerLockElement)), vU = (0, EU.useRef)(1 / 0);
+         } = (0, xC.q)(["isTouchScreen", "menuStack"]), vC = (0, JF.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), pC = (0, IC.useRef)(1 / 0);
```

#### 11332. `bundles/bloxd.io/main.js` (Changed code · before: `L142498` → after: `L142131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142131) · [Before (L142498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142498)

```diff
-         return (0, QU.jsxs)(eU.d, {
+         return (0, LC.jsxs)(mC.c, {
```

#### 11333. `bundles/bloxd.io/main.js` (Changed code · before: `L142521` → after: `L142154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142154) · [Before (L142521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142521)

```diff
-                 "signIn" === pU ? (0, Cp.f)(vU, UU) : UU()
+                 "signIn" === FC ? (0, fF.h)(pC, CC) : CC()
```

#### 11334. `bundles/bloxd.io/main.js` (Changed code · before: `L142526` → after: `L142159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142159) · [Before (L142526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142526)

```diff
-               (0, Tp.e)(pU), cU()
+               (0, SF.f)(FC), wC()
```

#### 11335. `bundles/bloxd.io/main.js` (Changed code · before: `L142542` → after: `L142175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142175) · [Before (L142542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142542)

```diff
-             return (0, QU.jsx)(rp.d, {
+             return (0, LC.jsx)(UF.c, {
```

#### 11336. `bundles/bloxd.io/main.js` (Changed code · before: `L142547` → after: `L142180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142180) · [Before (L142547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142547)

```diff
-       var qp = aU(2071);
+       var VF = zC(2068);
```

#### 11337. `bundles/bloxd.io/main.js` (Changed code · before: `L142558-L142559` → after: `L142191-L142192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142191-L142192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142191-L142192) · [Before (L142558-L142559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142558-L142559)

```diff
-         } = (0, WU.J)();
-         return (0, QU.jsxs)(eU.d, {
+         } = (0, WC.D)();
+         return (0, LC.jsxs)(mC.c, {
```

#### 11338. `bundles/bloxd.io/main.js` (Changed code · before: `L142583-L142585` → after: `L142216-L142218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142216-L142218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142216-L142218) · [Before (L142583-L142585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142583-L142585)

```diff
-       var Rp = aU(4987),
-         Fp = aU(5838),
-         Pp = aU(4945);
+       var HF = zC(4990),
+         RF = zC(5814),
+         OF = zC(4954);
```

#### 11339. `bundles/bloxd.io/main.js` (Changed code · before: `L142595` → after: `L142228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142228) · [Before (L142595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142595)

```diff
-         } = (0, WU.J)();
+         } = (0, WC.D)();
```

#### 11340. `bundles/bloxd.io/main.js` (Changed code · before: `L142597` → after: `L142230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142230) · [Before (L142597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142597)

```diff
-         return "rankTime" === pU.kind ? (XU = cU((0, Rp.k)(pU.tierId).nameKey), dU = cU("notifications:rankTimePurchasedStatus", {
+         return "rankTime" === FC.kind ? (cC = wC((0, HF.r)(FC.tierId).nameKey), gC = wC("notifications:rankTimePurchasedStatus", {
```

#### 11341. `bundles/bloxd.io/main.js` (Changed code · before: `L142599` → after: `L142232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142232) · [Before (L142599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142599)

```diff
-         })) : (XU = (0, sp.h)(pU.pack), dU = (0, sp.l)(cU, pU.pack)), (0, QU.jsx)(Pp.c, {
+         })) : (cC = (0, kF.j)(FC.pack), gC = (0, kF.o)(wC, FC.pack)), (0, LC.jsx)(OF.e, {
```

#### 11342. `bundles/bloxd.io/main.js` (Changed code · before: `L142605` → after: `L142238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142238) · [Before (L142605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142605)

```diff
-           art: (0, QU.jsx)(Fp.c, {
+           art: (0, LC.jsx)(RF.b, {
```

#### 11343. `bundles/bloxd.io/main.js` (Changed code · before: `L142621-L142626` → after: `L142254-L142259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142254-L142259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142254-L142259) · [Before (L142621-L142626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142621-L142626)

```diff
-       var Zp = aU(5461),
-         xp = aU(6076),
-         zp = aU(4111),
-         Bp = aU(5414),
-         Yp = aU(1482),
-         Np = aU(6098);
+       var xF = zC(5453),
+         ZF = zC(6063),
+         EF = zC(4107),
+         QF = zC(5406),
+         DF = zC(1473),
+         uF = zC(6091);
```

#### 11344. `bundles/bloxd.io/main.js` (Changed code · before: `L142639` → after: `L142272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142272) · [Before (L142639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142639)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11345. `bundles/bloxd.io/main.js` (Changed code · before: `L142641` → after: `L142274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142274) · [Before (L142641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142641)

```diff
-         } = (0, Yp.d)(), DU = (0, Bp.g)("listen"), vU = ("loaded" === DU.status ? DU.view.state.hasHyperRank : hU.playerHasRank("hyper")) ? "hyper" : "free", AU = (0, Zp.f)(aU, {
+         } = (0, DF.d)(), vC = (0, QF.i)("listen"), pC = ("loaded" === vC.status ? vC.view.state.hasHyperRank : GC.playerHasRank("hyper")) ? "hyper" : "free", nC = (0, xF.h)(zC, {
```

#### 11346. `bundles/bloxd.io/main.js` (Changed code · before: `L142646-L142647` → after: `L142279-L142280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142279-L142280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142279-L142280) · [Before (L142646-L142647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142646-L142647)

```diff
-           XU && FU.k.noteActionShown(pU, wU.B)
-         }), [pU, XU]), (0, QU.jsxs)(eU.d, {
+           cC && RC.f.noteActionShown(FC, AC.I)
+         }), [FC, cC]), (0, LC.jsxs)(mC.c, {
```

#### 11347. `bundles/bloxd.io/main.js` (Changed code · before: `L142651` → after: `L142284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142284) · [Before (L142651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142651)

```diff
-             children: (0, QU.jsx)(Np.g, {
+             children: (0, LC.jsx)(uF.f, {
```

#### 11348. `bundles/bloxd.io/main.js` (Changed code · before: `L142661` → after: `L142294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142294) · [Before (L142661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142661)

```diff
-               children: (0, xp.D)(AU, HU, sU.code)
+               children: (0, ZF.O)(nC, yC, kC.code)
```

#### 11349. `bundles/bloxd.io/main.js` (Changed code · before: `L142677` → after: `L142310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142310) · [Before (L142677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142677)

```diff
-                 (0, zp.c)("tierToast"), dU()
+                 (0, EF.b)("tierToast"), gC()
```

#### 11350. `bundles/bloxd.io/main.js` (Changed code · before: `L142685` → after: `L142318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142318) · [Before (L142685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142685)

```diff
-       var Gp = aU(7421);
+       var dF = zC(7430);
```

#### 11351. `bundles/bloxd.io/main.js` (Changed code · before: `L142695-L142696` → after: `L142328-L142329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142328-L142329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142328-L142329) · [Before (L142695-L142696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142695-L142696)

```diff
-         } = (0, WU.J)();
-         return (0, QU.jsxs)(eU.d, {
+         } = (0, WC.D)();
+         return (0, LC.jsxs)(mC.c, {
```

#### 11352. `bundles/bloxd.io/main.js` (Changed code · before: `L142714` → after: `L142347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142347) · [Before (L142714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142714)

```diff
-                 }), pU.keepPopup((0, Gp.e)(pU)), EU()
+                 }), FC.keepPopup((0, dF.c)(FC)), IC()
```

#### 11353. `bundles/bloxd.io/main.js` (Changed code · before: `L142727-L142730` → after: `L142360-L142363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142360-L142363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142360-L142363) · [Before (L142727-L142730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142727-L142730)

```diff
-       var ip = aU(799),
-         jp = aU(419),
-         ep = aU(4122),
-         Qp = aU(7446);
+       var TF = zC(840),
+         BF = zC(433),
+         XF = zC(4113),
+         mF = zC(7456);
```

#### 11354. `bundles/bloxd.io/main.js` (Changed code · before: `L142741` → after: `L142374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142374) · [Before (L142741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142741)

```diff
-         } = (0, WU.J)(), dU = (0, Qp.c)(pU.until, "superRankEnds:endsIn"), HU = (0, ip.c)([]), sU = "ended" === pU.when, hU = `toast:${pU.when}`;
+         } = (0, WC.D)(), gC = (0, mF.d)(FC.until, "superRankEnds:endsIn"), yC = (0, TF.d)([]), kC = "ended" === FC.when, GC = `toast:${FC.when}`;
```

#### 11355. `bundles/bloxd.io/main.js` (Changed code · before: `L142746-L142747` → after: `L142379-L142380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142379-L142380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142379-L142380) · [Before (L142746-L142747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142746-L142747)

```diff
-             children: (0, QU.jsx)(Rp.d, {
-               tierId: jp.t.id
+             children: (0, LC.jsx)(HF.c, {
+               tierId: BF.q.id
```

#### 11356. `bundles/bloxd.io/main.js` (Changed code · before: `L142784` → after: `L142417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142417) · [Before (L142784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142784)

```diff
-                 (0, ep.v)({
+                 (0, XF.o)({
```

#### 11357. `bundles/bloxd.io/main.js` (Changed code · before: `L142801-L142808` → after: `L142434-L142441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142434-L142441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142434-L142441) · [Before (L142801-L142808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142801-L142808)

```diff
-       var Jp = aU(2279),
-         yp = aU(7449),
-         kp = aU(3065),
-         op = aU(4833),
-         gp = aU(1199),
-         mp = aU(5397),
-         wp = aU(7455),
-         Op = aU(4892);
+       var lF = zC(2263),
+         eF = zC(7462),
+         sF = zC(3064),
+         jF = zC(4848),
+         KF = zC(1245),
+         YF = zC(5387),
+         rF = zC(7469),
+         AF = zC(4897);
```

#### 11358. `bundles/bloxd.io/main.js` (Changed code · before: `L142817` → after: `L142450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142450) · [Before (L142817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142817)

```diff
-         return (0, QU.jsx)(Op.c, {
+         return (0, LC.jsx)(AF.d, {
```

#### 11359. `bundles/bloxd.io/main.js` (Changed code · before: `L142831` → after: `L142464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142464) · [Before (L142831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142831)

```diff
-           classNames: wp.i,
+           classNames: rF.k,
```

#### 11360. `bundles/bloxd.io/main.js` (Changed code · before: `L142834` → after: `L142467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142467) · [Before (L142834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142834)

```diff
-             UU.style.setProperty("--TopRightStackExitHeight", `${UU.getBoundingClientRect().height}px`)
+             CC.style.setProperty("--TopRightStackExitHeight", `${CC.getBoundingClientRect().height}px`)
```

#### 11361. `bundles/bloxd.io/main.js` (Changed code · before: `L142838` → after: `L142471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142471) · [Before (L142838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142838)

```diff
-             className: wp.i,
+             className: rF.k,
```

#### 11362. `bundles/bloxd.io/main.js` (Changed code · before: `L142844-L142847` → after: `L142477-L142480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142477-L142480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142477-L142480) · [Before (L142844-L142847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142844-L142847)

```diff
-       var pa = aU(434),
-         aa = aU(3322),
-         Ea = aU(7462),
-         ca = aU(3338);
+       var Cz = zC(453),
+         Fz = zC(3317),
+         zz = zC(7477),
+         Iz = zC(3340);
```

#### 11363. `bundles/bloxd.io/main.js` (Changed code · before: `L142856` → after: `L142489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142489) · [Before (L142856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142856)

```diff
-         if ("topBar" !== ca.e.inGamePlayRequest) return null;
+         if ("topBar" !== Iz.c.inGamePlayRequest) return null;
```

#### 11364. `bundles/bloxd.io/main.js` (Changed code · before: `L142874` → after: `L142507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142507) · [Before (L142874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142874)

```diff
-         } = (0, WU.J)(), {
+         } = (0, WC.D)(), {
```

#### 11365. `bundles/bloxd.io/main.js` (Changed code · before: `L142877` → after: `L142510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142510) · [Before (L142877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142877)

```diff
-         } = (0, aa.k)(pU.destination.wish), HU = (0, oU.d)(null === dU || void 0 === dU ? void 0 : dU.gameNameWithVariation, null === dU || void 0 === dU ? void 0 : dU.lobbyName), {
+         } = (0, Fz.j)(FC.destination.wish), yC = (0, KC.c)(null === gC || void 0 === gC ? void 0 : gC.gameNameWithVariation, null === gC || void 0 === gC ? void 0 : gC.lobbyName), {
```

#### 11366. `bundles/bloxd.io/main.js` (Changed code · before: `L142879` → after: `L142512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142512) · [Before (L142879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142879)

```diff
-         } = (0, ZU.o)(["isTouchScreen"]), [hU, DU] = (0, EU.useState)(null), {
+         } = (0, xC.q)(["isTouchScreen"]), [GC, vC] = (0, IC.useState)(null), {
```

#### 11367. `bundles/bloxd.io/main.js` (Changed code · before: `L142881-L142883` → after: `L142514-L142516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142514-L142516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142514-L142516) · [Before (L142881-L142883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142881-L142883)

```diff
-         } = (0, Ea.N)(hU), [AU] = (0, EU.useState)((() => ({
-           animationDuration: `${pa.qb}ms`,
-           animationDelay: pU.expiresAt - Date.now() - pa.qb + "ms"
+         } = (0, zz.cb)(GC), [nC] = (0, IC.useState)((() => ({
+           animationDuration: `${Cz.gb}ms`,
+           animationDelay: FC.expiresAt - Date.now() - Cz.gb + "ms"
```

#### 11368. `bundles/bloxd.io/main.js` (Changed code · before: `L142891` → after: `L142524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142524) · [Before (L142891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142891)

```diff
-           children: (0, QU.jsxs)(eU.d, {
+           children: (0, LC.jsxs)(mC.c, {
```

#### 11369. `bundles/bloxd.io/main.js` (Changed code · before: `L142894` → after: `L142527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142527) · [Before (L142894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142894)

```diff
-               children: (0, QU.jsx)(iU.d, {
+               children: (0, LC.jsx)(BC.c, {
```

#### 11370. `bundles/bloxd.io/main.js` (Changed code · before: `L142901` → after: `L142534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142534) · [Before (L142901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142901)

```diff
-                 game: null !== HU && void 0 !== HU ? HU : ""
+                 game: null !== yC && void 0 !== yC ? yC : ""
```

#### 11371. `bundles/bloxd.io/main.js` (Changed code · before: `L142917-L142918` → after: `L142550-L142551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142550-L142551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142550-L142551) · [Before (L142917-L142918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142917-L142918)

```diff
-       var sa = aU(7468),
-         ha = aU(7475);
+       var yz = zC(7479),
+         kz = zC(7487);
```

#### 11372. `bundles/bloxd.io/main.js` (Changed code · before: `L142924` → after: `L142557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142557) · [Before (L142924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142924)

```diff
-         } = (0, ZU.o)(["isAppCovered", "isAppSkipped"]), cU = pU && (!UU || aU);
+         } = (0, xC.q)(["isAppCovered", "isAppSkipped"]), wC = FC && (!CC || zC);
```

#### 11373. `bundles/bloxd.io/main.js` (Changed code · before: `L142927` → after: `L142560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142560) · [Before (L142927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142927)

```diff
-             FU.k.setPageVisible(!document.hidden && !cU)
+             RC.f.setPageVisible(!document.hidden && !wC)
```

#### 11374. `bundles/bloxd.io/main.js` (Changed code · before: `L142934-L142936` → after: `L142567-L142569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142567-L142569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142567-L142569) · [Before (L142934-L142936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142934-L142936)

```diff
-       var va = aU(4846),
-         Aa = aU(7481),
-         na = aU(2016);
+       var vz = zC(4863),
+         pz = zC(7492),
+         nz = zC(1985);
```

#### 11375. `bundles/bloxd.io/main.js` (Changed code · before: `L142943` → after: `L142576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142576) · [Before (L142943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142943)

```diff
-         } = (0, qU.l)(), XU = (0, zU.b)(), {
+         } = (0, VC.k)(), cC = (0, EC.d)(), {
```

#### 11376. `bundles/bloxd.io/main.js` (Changed code · before: `L142951` → after: `L142584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142584) · [Before (L142951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142951)

```diff
-         } = (0, ZU.o)(["gameState", "isTouchScreen", "menuStack", "isKeydownEnabled", "deathScreenShown", "isUiHiddenByPostMatch", "worldPanelHud"]), nU = PU(), MU = (0, xU.b)(dU, (0, cU.u)().pathname), KU = (0, YU.n)(), CU = (0, sa.l)(), WU = (0, kp.k)() && "page" === pU && !(0, … [truncated]
+         } = (0, xC.q)(["gameState", "isTouchScreen", "menuStack", "isKeydownEnabled", "deathScreenShown", "isUiHiddenByPostMatch", "worldPanelHud"]), MC = OC(), NC = (0, ZC.b)(gC, (0, wC.t)().pathname), iC = (0, uC.o)(), fC = (0, yz.j)(), WC = (0, sF.l)() && "page" === FC && !(0, … [truncated]
```

#### 11377. `bundles/bloxd.io/main.js` (Changed code · before: `L142953-L142954` → after: `L142586-L142587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142586-L142587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142586-L142587) · [Before (L142953-L142954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142953-L142954)

```diff
-           if ("page" === pU) return FU.k.setFriendsListInView(WU), () => {
-             FU.k.setFriendsListInView(!1)
+           if ("page" === FC) return RC.f.setFriendsListInView(WC), () => {
+             RC.f.setFriendsListInView(!1)
```

#### 11378. `bundles/bloxd.io/main.js` (Changed code · before: `L142956` → after: `L142589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142589) · [Before (L142956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142956)

```diff
-         }), [pU, WU]), (0, EU.useEffect)((() => FU.k.attachHost()), []);
+         }), [FC, WC]), (0, IC.useEffect)((() => RC.f.attachHost()), []);
```

#### 11379. `bundles/bloxd.io/main.js` (Changed code · before: `L142958-L142959` → after: `L142591-L142592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142591-L142592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142591-L142592) · [Before (L142958-L142959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142958-L142959)

```diff
-           SU = (0, mp.g)(),
-           iU = (0, IU.f)({
+           TC = (0, YF.h)(),
+           BC = (0, bC.h)({
```

#### 11380. `bundles/bloxd.io/main.js` (Changed code · before: `L142965-L142966` → after: `L142598-L142599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142598-L142599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142598-L142599) · [Before (L142965-L142966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142965-L142966)

```diff
-         (0, EU.useEffect)((() => (FU.k.setHeldForMenu(iU), () => {
-           FU.k.setHeldForMenu(!1)
+         (0, IC.useEffect)((() => (RC.f.setHeldForMenu(BC), () => {
+           RC.f.setHeldForMenu(!1)
```

#### 11381. `bundles/bloxd.io/main.js` (Changed code · before: `L142968-L142970` → after: `L142601-L142603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142601-L142603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142601-L142603) · [Before (L142968-L142970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142968-L142970)

```diff
-         const eU = (0, gp.m)(((UU, pU) => pU < 500)),
-           tU = (0, ha.i)(),
-           JU = null !== tU && (0, IU.t)({
+         const mC = (0, KF.q)(((CC, FC) => FC < 500)),
+           lC = (0, kz.f)(),
+           eC = null !== lC && (0, bC.u)({
```

#### 11382. `bundles/bloxd.io/main.js` (Changed code · before: `L142977` → after: `L142610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142610) · [Before (L142977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142977)

```diff
-           kU = (0, IU.n)({
+           jC = (0, bC.o)({
```

#### 11383. `bundles/bloxd.io/main.js` (Changed code · before: `L142984` → after: `L142617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142617) · [Before (L142984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142984)

```diff
-           for (const pU of UU) qU.h.isUnread(pU) && "toast" === (0, lU.c)(pU, {
+           for (const FC of CC) VC.h.isUnread(FC) && "toast" === (0, aC.e)(FC, {
```

#### 11384. `bundles/bloxd.io/main.js` (Changed code · before: `L142986` → after: `L142619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142619) · [Before (L142986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142986)

```diff
-             isMenuOpen: (0, BU.s)(),
+             isMenuOpen: (0, QC.q)(),
```

#### 11385. `bundles/bloxd.io/main.js` (Changed code · before: `L142988` → after: `L142621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142621) · [Before (L142988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142988)

```diff
-           }) && FU.k.announceNotification(pU)
+           }) && RC.f.announceNotification(FC)
```

#### 11386. `bundles/bloxd.io/main.js` (Changed code · before: `L142990` → after: `L142623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142623) · [Before (L142990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142990)

```diff
-           FU.k.setShownLimit(kU)
+           RC.f.setShownLimit(jC)
```

#### 11387. `bundles/bloxd.io/main.js` (Changed code · before: `L142992` → after: `L142625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142625) · [Before (L142992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142992)

```diff
-           FU.k.forgetNotificationsExcept(new Set(aU.map((UU => UU.id)))), oU(aU.filter((UU => hU || !(0, TU.f)(UU.payload))))
+           RC.f.forgetNotificationsExcept(new Set(zC.map((CC => CC.id)))), KC(zC.filter((CC => GC || !(0, SC.e)(CC.payload))))
```

#### 11388. `bundles/bloxd.io/main.js` (Changed code · before: `L142994` → after: `L142627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142627) · [Before (L142994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142994)

```diff
-           hU && MU && oU(aU.filter((UU => (0, TU.f)(UU.payload))))
+           GC && NC && KC(zC.filter((CC => (0, SC.e)(CC.payload))))
```

#### 11389. `bundles/bloxd.io/main.js` (Changed code · before: `L142996` → after: `L142629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142629) · [Before (L142996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142996)

```diff
-           FU.k.startTimers()
+           RC.f.startTimers()
```

#### 11390. `bundles/bloxd.io/main.js` (Changed code · before: `L142998` → after: `L142631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142631) · [Before (L142998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L142998)

```diff
-         const gU = (0, uU.B)(sU) === fU.t.SOCIAL;
+         const YC = (0, DC.x)(kC) === PC.v.SOCIAL;
```

#### 11391. `bundles/bloxd.io/main.js` (Changed code · before: `L143000` → after: `L142633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142633) · [Before (L143000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L143000)

```diff
-           gU && FU.k.hideFriendRequests()
+           YC && RC.f.hideFriendRequests()
```

#### 11392. `bundles/bloxd.io/main.js` (Changed code · before: `L143002` → after: `L142635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142635) · [Before (L143002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L143002)

```diff
-         const mU = (0, IU.c)(nU.filter((UU => "notification" !== UU.kind || Ka(aU, UU.notification.id))), iU, kU);
+         const rC = (0, bC.e)(MC.filter((CC => "notification" !== CC.kind || Nz(zC, CC.notification.id))), BC, jC);
```

#### 11393. `bundles/bloxd.io/main.js` (Changed code · before: `L143004` → after: `L142637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142637) · [Before (L143004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L143004)

```diff
-           for (const UU of nU) "notification" !== UU.kind || Ka(aU, UU.notification.id) || FU.k.hide(UU.key)
+           for (const CC of MC) "notification" !== CC.kind || Nz(zC, CC.notification.id) || RC.f.hide(CC.key)
```

#### 11394. `bundles/bloxd.io/main.js` (Changed code · before: `L143006` → after: `L142639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R142639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L142639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/main.js#L142639) · [Before (L143006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/main.js#L143006)

```diff
-           for (const UU of nU)((0, RU.n)(UU) && "landingPage" !== dU || "inGamePrompt" === UU.kind && "inGame" !== dU) && FU.k.hide(UU.key)
+           for (const CC of MC)((0, HC.p)(CC) && "landingPage" !== gC || "inGamePrompt" === CC.kind && "inGame" !== gC) && RC.f.hide(CC.key)
```
