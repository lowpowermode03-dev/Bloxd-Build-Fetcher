# Changed — Bundle Modifications Report (Part 097 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `97 / 199` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 096](part-096.md) · [Part 098 →](part-098.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/main.js` (2265 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30944-L30947` → after: `L30817-L30826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30817-L30826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L30817-L30826) · [Before (L30944-L30947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30944-L30947)

```diff
-                     II[TI[13]] = TI[2];
-                     const LI = {};
-                     for (let eI of II[TI[1]].replace(/[^w]/g, "").toLowerCase()) LI[eI] = LI[eI] + TI[2] || TI[2];
-                     return LI
+                     for (wV(VV[MV[13]] = MV[2], VV[-MV[34]] = '`#{6eWzX*"/%BAmTGHx,V=i]J!Z(^9rbpUP3f2o?>4<51_ahlQw7+0|&@gSNRk[E:DnFOdMqCIuy~Ktc$L8)vj.}sY;', VV[MV[42]] = "" + (VV[MV[1]] || ""), VV[MV[41]] = VV[MV[42]].length, VV[MV[15]] = [], VV[MV[43]] = MV[1], VV[MV[9]] = MV[1] … [truncated]
+                       if (VV[MV[6]] = VV[-MV[34]].indexOf(VV[MV[42]][VV[MV[11]]]), VV[MV[6]] !== -MV[2])
+                         if (VV[-MV[42]] < MV[1]) VV[-MV[42]] = VV[MV[6]];
+                         else {
+                           wV(VV[-MV[42]] += VV[MV[6]] * MV[28], VV[MV[43]] |= VV[-MV[42]] << VV[MV[9]], VV[MV[9]] += (VV[-MV[42]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
+                           do {
+                             wV(VV[MV[15]].push(VV[MV[43]] & MV[12]), VV[MV[43]] >>= MV[11], VV[MV[9]] -= MV[11])
+                           } while (VV[MV[9]] > MV[20]);
+                           VV[-MV[42]] = -MV[2]
+                         } return VV[-MV[42]] > -MV[2] && VV[MV[15]].push((VV[MV[43]] | VV[-MV[42]] << VV[MV[9]]) & MV[12]), jV(VV[MV[15]])
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30950-L30955` → after: `L30829-L30836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30829-L30836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L30829-L30836) · [Before (L30950-L30955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30950-L30955)

```diff
-                   function aI(II, LI) {
-                     const eI = buildCharMap(II),
-                       AI = buildCharMap(LI);
-                     for (let XI in eI)
-                       if (eI[XI] !== AI[XI]) return TI[72];
-                     return Object.keys(eI).length !== Object.keys(AI).length ? TI[72] : TI[73]
+                   function lV(...FV) {
+                     return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = iV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
+                   }
+                   kV[MV[13]] = MV[2];
+                   try {
+                     FV[MV[24]]
+                   } catch (fV) {
+                     FV[MV[24]] = MV[1]
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30959-L30960` → after: `L30844-L30853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30844-L30853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L30844-L30853) · [Before (L30959-L30960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30959-L30960)

```diff
-                     II[TI[13]] = TI[2];
-                     return SI(II[TI[1]]) !== 1 / 0
+                     for (wV(VV[MV[13]] = MV[2], VV[MV[5]] = 'q~/Zoc=zPDwQ0%W1fnC!RJGHvrk8y3(MBVi_gFSOd:[uXN,<5h&{)pI|4$;LmEbAY2^6a}U`9#]xe7j>@.l"+sTK*t?', VV[MV[0]] = "" + (VV[MV[1]] || ""), VV[MV[47]] = VV[MV[0]].length, VV[MV[10]] = [], VV[MV[49]] = MV[1], VV[MV[50]] = MV[1], V … [truncated]
+                       if (VV[MV[27]] = VV[MV[5]].indexOf(VV[MV[0]][VV[MV[11]]]), VV[MV[27]] !== -MV[2])
+                         if (VV[MV[48]] < MV[1]) VV[MV[48]] = VV[MV[27]];
+                         else {
+                           wV(VV[MV[48]] += VV[MV[27]] * MV[28], VV[MV[49]] |= VV[MV[48]] << VV[MV[50]], VV[MV[50]] += (VV[MV[48]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
+                           do {
+                             wV(VV[MV[10]].push(VV[MV[49]] & MV[12]), VV[MV[49]] >>= MV[11], VV[MV[50]] -= MV[11])
+                           } while (VV[MV[50]] > MV[20]);
+                           VV[MV[48]] = -MV[2]
+                         } return VV[MV[48]] > -MV[2] && VV[MV[10]].push((VV[MV[49]] | VV[MV[48]] << VV[MV[50]]) & MV[12]), jV(VV[MV[10]])
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30964-L30975` → after: `L30857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L30857) · [Before (L30964-L30975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30964-L30975)

```diff
-                     if (II[TI[13]] = TI[2], !II[TI[1]]) return -TI[2];
-                     const LI = SI(II[TI[1]].left),
-                       eI = SI(II[TI[1]].right),
-                       AI = Math.abs(LI - eI);
-                     if (LI === 1 / 0 || eI === 1 / 0 || AI > TI[2]) return 1 / 0;
-                     return Math.max(LI, eI) + TI[2]
-                   }
-                   window[AI(98) + AI(99) + AI(100) + "_"] = {
-                     buildCharacterMap: XI,
-                     isAnagrams: aI,
-                     isBalanced: KI,
-                     getHeightBalanced: SI
+                     return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = iV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30977-L30986` → after: `L30859-L31004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30859-L31004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L30859-L31004) · [Before (L30977-L30986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30977-L30986)

```diff
-                 }(), wI),
-                 [dI(TI[78])]: (...II) => {
-                   II[TI[13]] = TI[2], BI === TI[61] && (BI = "v6"), wI = II[TI[1]]
-                 },
-                 [dI(TI[111]) + dI(TI[53])]: TI[73]
-               });
-               let mI = window[dI(TI[76])];
-               Object[dI(TI[50]) + dI(TI[74]) + TI[75]](window, dI(TI[76]), {
-                 [dI(TI[77])]: () => mI,
-                 [dI(TI[78])]: eI => {
+                   kV[MV[13]] = MV[2];
+                   try {
+                     FV[MV[15]]
+                   } catch (fV) {
+                     FV[MV[15]] = ""
+                   }
+                   for (wV(kV[MV[2]] = lV(92) + lV(93) + lV(MV[107]) + lV(95) + lV(96) + lV(97) + lV(98) + MV[111], kV[MV[46]] = "", kV[MV[25]] = kV[MV[1]].length), kV[MV[51]] = MV[1]; kV[MV[51]] < kV[MV[25]]; kV[MV[51]] += MV[25])
+                     for (kV[MV[8]] = kV[MV[1]].charCodeAt(kV[MV[51]]) << MV[36] | (kV[MV[51]] + MV[2] < kV[MV[25]] ? kV[MV[1]].charCodeAt(kV[MV[51]] + MV[2]) << MV[11] : MV[1]) | (kV[MV[51]] + MV[0] < kV[MV[25]] ? kV[MV[1]].charCodeAt(kV[MV[51]] + MV[0]) : MV[1]), kV[MV[52]] = MV … [truncated]
+                   return kV[MV[46]]
+                 }
+ 
+                 function XV(...VV) {
+                   var GV, FV, kV, iV;
+                   for (wV(VV[MV[13]] = MV[0], VV[MV[5]] = VV[MV[2]].length, VV[MV[25]] = Array()), VV[MV[10]] = Array(Math.ceil(VV[MV[1]].length / MV[0])), GV = MV[1]; GV < VV[MV[10]].length; GV++) VV[MV[10]][GV] = VV[MV[1]].charCodeAt(GV * MV[0]) << MV[11] | VV[MV[1]].charCodeAt … [truncated]
+                   for (; VV[MV[10]].length > MV[1];) {
+                     for (wV(iV = Array(), kV = MV[1]), GV = MV[1]; GV < VV[MV[10]].length; GV++) wV(kV = (kV << MV[36]) + VV[MV[10]][GV], FV = Math.floor(kV / VV[MV[5]]), kV -= FV * VV[MV[5]]), (iV.length > MV[1] || FV > MV[1]) && (iV[iV.length] = FV);
+ ... (130 more added lines; see GitHub link above)
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30988-L30991` → after: `L31006-L31011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31006-L31011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31006-L31011) · [Before (L30988-L30991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30988-L30991)

```diff
-                     return typeof II[eI] === TI[17] ? II[eI] = function(...II) {
-                       for (pI(II[TI[13]] = TI[2], II[TI[59]] = 'mCgfDcqKdWZI0<xy@BES#A[!JXVTs*)71ULeN8hO{?Pj9+tH_aGYM^6l(npb:Friz5`;|=Q&R4o~>w]/.}2v,3u%"$k', II[TI[0]] = "" + (II[TI[1]] || ""), II[TI[15]] = II[TI[0]].length, II[-TI[79]] = [], II[-TI[11]] = TI[1], II[TI[78]] = TI[ … [truncated]
-                         if (II[TI[40]] = II[TI[59]].indexOf(II[TI[0]][II[TI[11]]]), II[TI[40]] !== -TI[2])
-                           if (II[TI[25]] < TI[1]) II[TI[25]] = II[TI[40]];
+                     return typeof VV[kV] === MV[16] ? VV[kV] = FV(GV[kV]) : VV[kV]
+                   }! function(...FV) {
+                     function kV(...VV) {
+                       for (wV(VV[MV[13]] = MV[2], VV[MV[0]] = '@67*)$?+~0w]/[{2FbeTI}agvmyJQo%l&fP:Y.">cLKp|3#!Zr(GA1WH5OMq,D;zkNsiX8j_u^hE4<B=xC`VRS9Udtn', VV[-MV[72]] = "" + (VV[MV[1]] || ""), VV[MV[25]] = VV[-MV[72]].length, VV[MV[10]] = [], VV[MV[8]] = MV[1], VV[MV[18]] = MV[ … [truncated]
+                         if (VV[-MV[57]] = VV[MV[0]].indexOf(VV[-MV[72]][VV[MV[68]]]), VV[-MV[57]] !== -MV[2])
+                           if (VV[-MV[25]] < MV[1]) VV[-MV[25]] = VV[-MV[57]];
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L30993` → after: `L31013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31013) · [Before (L30993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30993)

```diff
-                             pI(II[TI[25]] += II[TI[40]] * TI[34], II[-TI[11]] |= II[TI[25]] << II[TI[78]], II[TI[78]] += (II[TI[25]] & TI[36]) > TI[37] ? TI[38] : TI[39]);
+                             wV(VV[-MV[25]] += VV[-MV[57]] * MV[28], VV[MV[8]] |= VV[-MV[25]] << VV[MV[18]], VV[MV[18]] += (VV[-MV[25]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L30995-L31008` → after: `L31015-L31019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31015-L31019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31015-L31019) · [Before (L30995-L31008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L30995-L31008)

```diff
-                               pI(II[-TI[79]].push(II[-TI[11]] & TI[12]), II[-TI[11]] >>= TI[11], II[TI[78]] -= TI[11])
-                             } while (II[TI[78]] > TI[25]);
-                             II[TI[25]] = -TI[2]
-                           } return II[TI[25]] > -TI[2] && II[-TI[79]].push((II[-TI[11]] | II[TI[25]] << II[TI[78]]) & TI[12]), vI(II[-TI[79]])
-                     }(LI[eI]) : II[eI]
-                   }
-                   if (AI(105) + TI[55] in JI && function(...II) {
-                       II[TI[13]] = TI[1]
-                     }(), BI === TI[61]) {
-                     function XI(...eI) {
-                       pI(eI[TI[13]] = TI[1], eI[TI[115]] = function(...eI) {
-                         function AI(...II) {
-                           return II[TI[13]] = TI[0], SI(aI(fI(II[TI[1]]), fI(II[TI[2]])))
-                         }
+                               wV(VV[MV[10]].push(VV[MV[8]] & MV[12]), VV[MV[8]] >>= MV[11], VV[MV[18]] -= MV[11])
+                             } while (VV[MV[18]] > MV[20]);
+                             VV[-MV[25]] = -MV[2]
+                           } return VV[-MV[25]] > -MV[2] && VV[MV[10]].push((VV[MV[8]] | VV[-MV[25]] << VV[MV[18]]) & MV[12]), jV(VV[MV[10]])
+                     }
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L31010-L31023` → after: `L31021-L31023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31021-L31023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31021-L31023) · [Before (L31010-L31023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31010-L31023)

```diff
-                         function XI(...II) {
-                           return II[TI[13]] = TI[29],
-                             function(...II) {
-                               var LI, eI, AI, XI;
-                               for (pI(II[TI[13]] = TI[0], II[TI[0]] = II[TI[2]].length, II[TI[19]] = Array()), II[TI[100]] = Array(Math.ceil(II[TI[1]].length / TI[0])), LI = TI[1]; LI < II[TI[100]].length; LI++) II[TI[100]][LI] = II[TI[1]].charCodeAt(LI * TI[0]) << TI[11] | II[TI … [truncated]
-                               for (; II[TI[100]].length > TI[1];) {
-                                 for (pI(XI = Array(), AI = TI[1]), LI = TI[1]; LI < II[TI[100]].length; LI++) pI(AI = (AI << TI[5]) + II[TI[100]][LI], eI = Math.floor(AI / II[TI[0]]), AI -= eI * II[TI[0]]), (XI.length > TI[1] || eI > TI[1]) && (XI[XI.length] = eI);
-                                 pI(II[TI[19]][II[TI[19]].length] = AI, II[TI[100]] = XI)
-                               }
-                               for (II[TI[101]] = "", LI = II[TI[19]].length - TI[2]; LI >= TI[1]; LI--) II[TI[101]] += II[TI[2]].charAt(II[TI[19]][LI]);
-                               for (II[TI[23]] = Math.ceil(II[TI[1]].length * TI[11] / (Math.log(II[TI[2]].length) / Math.log(TI[0]))), LI = II[TI[101]].length; LI < II[TI[23]]; LI++) II[TI[101]] = II[TI[2]][TI[1]] + II[TI[101]];
-                               return II[TI[101]]
-                             }(aI(fI(II[TI[1]]), fI(II[TI[2]])), II[TI[0]])
-                         }
+                     function iV(...FV) {
+                       return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = kV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
+                     }
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L31025-L31044` → after: `L31025-L31028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31025-L31028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31025-L31028) · [Before (L31025-L31044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31025-L31044)

```diff
-                         function aI(...eI) {
-                           eI[TI[13]] = TI[0], eI[TI[0]] = GI(eI[TI[1]]), eI[TI[0]].length > TI[5] && (eI[TI[0]] = wI(eI[TI[0]], eI[TI[1]].length * TI[11]));
-                           var AI = Array(TI[5]),
-                             XI = Array(TI[5]);
-                           for (eI[-TI[89]] = TI[1]; eI[-TI[89]] < TI[5]; eI[-TI[89]]++) pI(AI[eI[-TI[89]]] = 909522486 ^ eI[TI[0]][eI[-TI[89]]], XI[eI[-TI[89]]] = 1549556828 ^ eI[TI[0]][eI[-TI[89]]]);
-                           return eI[TI[57]] = wI(AI.concat(GI(eI[TI[2]])), TI[90] + eI[TI[2]].length * TI[11]), uI(wI(XI.concat(eI[TI[57]]), cI(function(...eI) {
-                             return eI[TI[13]] = TI[2], typeof II[eI[TI[1]]] === TI[17] ? II[eI[TI[1]]] = function(...II) {
-                               for (pI(II[TI[13]] = TI[2], II[TI[16]] = 'g&.~u]v_=#[{!|ITw4HSE9eP"j:A/dx6`i1O)0;fsy3BCop(kKRnQ2?X7}zrUhDq,MJLYtWZ8blVmF@aGNc%+5>$^<*', II[TI[0]] = "" + (II[TI[1]] || ""), II[TI[15]] = II[TI[0]].length, II[TI[88]] = [], II[TI[38]] = TI[1], II[TI[9]]  … [truncated]
-                                 if (II[TI[6]] = II[TI[16]].indexOf(II[TI[0]][II[-TI[86]]]), II[TI[6]] !== -TI[2])
-                                   if (II[TI[87]] < TI[1]) II[TI[87]] = II[TI[6]];
-                                   else {
-                                     pI(II[TI[87]] += II[TI[6]] * TI[34], II[TI[38]] |= II[TI[87]] << II[TI[9]], II[TI[9]] += (II[TI[87]] & TI[36]) > TI[37] ? TI[38] : TI[39]);
-                                     do {
-                                       pI(II[TI[88]].push(II[TI[38]] & TI[12]), II[TI[38]] >>= TI[11], II[TI[9]] -= TI[11])
-                                     } while (II[TI[9]] > TI[25]);
-                                     II[TI[87]] = -TI[2]
- ... (4 more removed lines; see GitHub link above)
+                     function lV(...VV) {
+                       for (wV(VV[MV[13]] = MV[2], VV[MV[2]] = [], VV[MV[73]] = MV[1], VV[MV[24]] = VV[MV[1]].length, VV[MV[74]] = MV[45], VV[-MV[38]] = MV[45]); VV[MV[73]] < VV[MV[24]];) wV(VV[MV[74]] = VV[MV[1]].charCodeAt(VV[MV[73]]++), VV[MV[74]] >= MV[75] && VV[MV[74]] <= MV[ … [truncated]
+                       return VV[MV[2]]
+                     }
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L31046-L31069` → after: `L31030-L31034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31030-L31034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31030-L31034) · [Before (L31046-L31069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31046-L31069)

```diff
-                         function KI(...AI) {
-                           function aI(...eI) {
-                             return eI[TI[13]] = TI[2], typeof II[eI[TI[1]]] === TI[17] ? II[eI[TI[1]]] = function(...II) {
-                               for (pI(II[TI[13]] = TI[2], II[TI[92]] = '.`/|]^?~w&6{,9u>hd=!fNq<slQoAr8H3JDG$"B2ag*Uibzv_I5F)%PY7}jnEXMTRKSckVZW[p(@y4CO0mxtL;+1#e:', II[TI[19]] = "" + (II[TI[1]] || ""), II[TI[91]] = II[TI[19]].length, II[TI[57]] = [], II[TI[55]] = TI[1], II[TI[9] … [truncated]
-                                 if (II[TI[40]] = II[TI[92]].indexOf(II[TI[19]][II[TI[49]]]), II[TI[40]] !== -TI[2])
-                                   if (II[TI[25]] < TI[1]) II[TI[25]] = II[TI[40]];
-                                   else {
-                                     pI(II[TI[25]] += II[TI[40]] * TI[34], II[TI[55]] |= II[TI[25]] << II[TI[9]], II[TI[9]] += (II[TI[25]] & TI[36]) > TI[37] ? TI[38] : TI[39]);
-                                     do {
-                                       pI(II[TI[57]].push(II[TI[55]] & TI[12]), II[TI[55]] >>= TI[11], II[TI[9]] -= TI[11])
-                                     } while (II[TI[9]] > TI[25]);
-                                     II[TI[25]] = -TI[2]
-                                   } return II[TI[25]] > -TI[2] && II[TI[57]].push((II[TI[55]] | II[TI[25]] << II[TI[9]]) & TI[12]), vI(II[TI[57]])
-                             }(LI[eI[TI[1]]]) : II[eI[TI[1]]]
-                           }
-                           AI[TI[13]] = TI[2];
- ... (8 more removed lines; see GitHub link above)
+                     function fV(VV) {
+                       var GV, kV, iV, lV = VV.length;
+                       for (wV(GV = -MV[2], kV = void 0, iV = ""); ++GV < lV;)(kV = VV[GV]) > MV[65] && wV(kV -= MV[78], iV += FV[MV[2]](kV >>> MV[62] & MV[55] | MV[75]), kV = MV[77] | kV & MV[55]), iV += FV[MV[2]](kV);
+                       return iV
+                     }
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L31072-L31094` → after: `L31039-L31048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31039-L31048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31039-L31048) · [Before (L31072-L31094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31072-L31094)

```diff
-                           function aI(...eI) {
-                             return eI[TI[13]] = TI[2], typeof II[eI[TI[1]]] === TI[17] ? II[eI[TI[1]]] = function(...II) {
-                               for (pI(II[TI[13]] = TI[2], II[TI[59]] = 'aNsHYbxl|L>!C)&eyS}Bw1ATkcm[Q+Ui2RO#f<?qnMK,It:JPj(h_@7XGdrF{65E^0g]"~DWVvo;p`z83$4.u/*=%Z9', II[TI[19]] = "" + (II[TI[1]] || ""), II[TI[15]] = II[TI[19]].length, II[TI[57]] = [], II[TI[55]] = TI[1], II[TI[9] … [truncated]
-                                 if (II[TI[6]] = II[TI[59]].indexOf(II[TI[19]][II[TI[11]]]), II[TI[6]] !== -TI[2])
-                                   if (II[TI[25]] < TI[1]) II[TI[25]] = II[TI[6]];
-                                   else {
-                                     pI(II[TI[25]] += II[TI[6]] * TI[34], II[TI[55]] |= II[TI[25]] << II[TI[9]], II[TI[9]] += (II[TI[25]] & TI[36]) > TI[37] ? TI[38] : TI[39]);
-                                     do {
-                                       pI(II[TI[57]].push(II[TI[55]] & TI[12]), II[TI[55]] >>= TI[11], II[TI[9]] -= TI[11])
-                                     } while (II[TI[9]] > TI[25]);
-                                     II[TI[25]] = -TI[2]
-                                   } return II[TI[25]] > -TI[2] && II[TI[57]].push((II[TI[55]] | II[TI[25]] << II[TI[9]]) & TI[12]), vI(II[TI[57]])
-                             }(LI[eI[TI[1]]]) : II[eI[TI[1]]]
-                           }
-                           AI[TI[13]] = TI[2];
-                           try {
- ... (7 more removed lines; see GitHub link above)
+                           for (wV(VV[MV[13]] = MV[2], VV[-MV[50]] = '8x{}*(u/$4&aYyo]~N3=+p;GSRUBmMeQXZKVJk^9rs)vt#?6"C@jHb>A!hi|05f7<.Flgc,[dTqE:w%2_PzI`O1LWnD', VV[MV[80]] = "" + (VV[MV[1]] || ""), VV[MV[25]] = VV[MV[80]].length, VV[MV[83]] = [], VV[MV[43]] = MV[1], VV[-MV[82]] … [truncated]
+                             if (VV[MV[6]] = VV[-MV[50]].indexOf(VV[MV[80]][VV[MV[68]]]), VV[MV[6]] !== -MV[2])
+                               if (VV[-MV[81]] < MV[1]) VV[-MV[81]] = VV[MV[6]];
+                               else {
+                                 wV(VV[-MV[81]] += VV[MV[6]] * MV[28], VV[MV[43]] |= VV[-MV[81]] << VV[-MV[82]], VV[-MV[82]] += (VV[-MV[81]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
+                                 do {
+                                   wV(VV[MV[83]].push(VV[MV[43]] & MV[12]), VV[MV[43]] >>= MV[11], VV[-MV[82]] -= MV[11])
+                                 } while (VV[-MV[82]] > MV[20]);
+                                 VV[-MV[81]] = -MV[2]
+                               } return VV[-MV[81]] > -MV[2] && VV[MV[83]].push((VV[MV[43]] | VV[-MV[81]] << VV[-MV[82]]) & MV[12]), jV(VV[MV[83]])
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L31098-L31100` → after: `L31052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31052) · [Before (L31098-L31100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31098-L31100)

```diff
-                           var LI, eI;
-                           for (pI(II[TI[13]] = TI[2], II[-TI[23]] = "", II[TI[0]] = -TI[2]); ++II[TI[0]] < II[TI[1]].length;) pI(LI = II[TI[1]].charCodeAt(II[TI[0]]), eI = II[TI[0]] + TI[2] < II[TI[1]].length ? II[TI[1]].charCodeAt(II[TI[0]] + TI[2]) : TI[1]), 55296 <= LI && LI < … [truncated]
-                           return II[-TI[23]]
+                           return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = kV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L31103-L31107` → after: `L31058-L31060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31058-L31060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31058-L31060) · [Before (L31103-L31107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31103-L31107)

```diff
-                         function GI(...II) {
-                           for (pI(II[TI[13]] = TI[2], II[TI[59]] = Array(II[TI[1]].length >> TI[0])), II[TI[19]] = TI[1]; II[TI[19]] < II[TI[59]].length; II[TI[19]]++) II[TI[59]][II[TI[19]]] = TI[1];
-                           for (II[TI[19]] = TI[1]; II[TI[19]] < II[TI[1]].length * TI[11]; II[TI[19]] += TI[11]) II[TI[59]][II[TI[19]] >> TI[8]] |= (II[TI[1]].charCodeAt(II[TI[19]] / TI[11]) & TI[12]) << TI[106] - II[TI[19]] % TI[108];
-                           return II[TI[59]]
-                         }
+                     function yV(...VV) {
+                       return VV[MV[13]] = MV[0], FV[MV[2]](VV[MV[1]] >> VV[MV[2]] & MV[17] | MV[38])
+                     }
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L31109-L31112` → after: `L31062-L31064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31062-L31064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31062-L31064) · [Before (L31109-L31112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31109-L31112)

```diff
-                         function uI(...II) {
-                           for (pI(II[TI[13]] = TI[2], II[TI[109]] = ""), II[TI[107]] = TI[1]; II[TI[107]] < II[TI[1]].length * TI[108]; II[TI[107]] += TI[11]) II[TI[109]] += String.fromCharCode(II[TI[1]][II[TI[107]] >> TI[8]] >>> TI[106] - II[TI[107]] % TI[108] & TI[12]);
-                           return II[TI[109]]
-                         }
+                     function IV(...VV) {
+                       return VV[MV[13]] = MV[2], (4294967168 & VV[MV[1]]) == MV[1] ? FV[MV[2]](VV[MV[1]]) : (VV[MV[2]] = "", (4294965248 & VV[MV[1]]) == MV[1] ? VV[MV[2]] = FV[MV[2]](VV[MV[1]] >> MV[18] & MV[57] | MV[84]) : (4294901760 & VV[MV[1]]) == MV[1] ? wV(KV(VV[MV[1]]), VV … [truncated]
+                     }
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L31114-L31116` → after: `L31066-L31069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31066-L31069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31066-L31069) · [Before (L31114-L31116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31114-L31116)

```diff
-                         function yI(II, LI) {
-                           return II >>> LI | II << TI[108] - LI
-                         }
+                     function dV(...VV) {
+                       for (wV(VV[MV[13]] = MV[2], VV[MV[86]] = lV(VV[MV[1]]), VV[MV[46]] = VV[MV[86]].length, VV[MV[25]] = -MV[2], VV[MV[10]] = MV[45], VV[MV[31]] = ""); ++VV[MV[25]] < VV[MV[46]];) wV(VV[MV[10]] = VV[MV[86]][VV[MV[25]]], VV[MV[31]] += IV(VV[MV[10]]));
+                       return VV[MV[31]]
+                     }
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L31119` → after: `L31074-L31083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31074-L31083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31074-L31083) · [Before (L31119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31119)

```diff
-                           return II[TI[13]] = TI[0], II[TI[1]] >>> II[TI[2]]
+                           for (wV(VV[MV[13]] = MV[2], VV[MV[5]] = '/1#$.^(,x}|6gDBIRAfVipW+C&MPtN=GKF]hYc`L_bHJmzqk?U;EOn79@ausX!T[jwe84<v"l0~S>Z*5yo3{2)r%:dQ', VV[MV[46]] = "" + (VV[MV[1]] || ""), VV[MV[25]] = VV[MV[46]].length, VV[MV[10]] = [], VV[MV[8]] = MV[1], VV[-MV[43]] =  … [truncated]
+                             if (VV[MV[81]] = VV[MV[5]].indexOf(VV[MV[46]][VV[MV[11]]]), VV[MV[81]] !== -MV[2])
+                               if (VV[MV[20]] < MV[1]) VV[MV[20]] = VV[MV[81]];
+                               else {
+                                 wV(VV[MV[20]] += VV[MV[81]] * MV[28], VV[MV[8]] |= VV[MV[20]] << VV[-MV[43]], VV[-MV[43]] += (VV[MV[20]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
+                                 do {
+                                   wV(VV[MV[10]].push(VV[MV[8]] & MV[12]), VV[MV[8]] >>= MV[11], VV[-MV[43]] -= MV[11])
+                                 } while (VV[-MV[43]] > MV[20]);
+                                 VV[MV[20]] = -MV[2]
+                               } return VV[MV[20]] > -MV[2] && VV[MV[10]].push((VV[MV[8]] | VV[MV[20]] << VV[-MV[43]]) & MV[12]), jV(VV[MV[10]])
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L31122-L31123` → after: `L31086-L31087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31086-L31087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31086-L31087) · [Before (L31122-L31123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31122-L31123)

```diff
-                         function JI(...II) {
-                           return II[TI[13]] = TI[29], II[TI[1]] & II[TI[2]] ^ ~II[TI[1]] & II[TI[0]]
+                         function lV(FV) {
+                           return typeof VV[FV] === MV[16] ? VV[FV] = iV(GV[FV]) : VV[FV]
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L31127` → after: `L31099-L31108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31099-L31108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31099-L31108) · [Before (L31127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31127)

```diff
-                           return II[TI[13]] = TI[29], II[TI[1]] & II[TI[2]] ^ II[TI[1]] & II[TI[0]] ^ II[TI[2]] & II[TI[0]]
+                           for (wV(VV[MV[13]] = MV[2], VV[MV[88]] = 'e7dHLiPOoKDJMSCqYfVEBjGtXFgQkn1U>(u/}23#{*0?|x@y)=5`c";<!,v8Rl6%~]shwI.r[z9a_ANT+Wm$b:p^Z&4', VV[MV[0]] = "" + (VV[MV[1]] || ""), VV[MV[24]] = VV[MV[0]].length, VV[MV[10]] = [], VV[MV[8]] = MV[1], VV[-MV[60]] = M … [truncated]
+                             if (VV[MV[89]] = VV[MV[88]].indexOf(VV[MV[0]][VV[MV[68]]]), VV[MV[89]] !== -MV[2])
+                               if (VV[MV[20]] < MV[1]) VV[MV[20]] = VV[MV[89]];
+                               else {
+                                 wV(VV[MV[20]] += VV[MV[89]] * MV[28], VV[MV[8]] |= VV[MV[20]] << VV[-MV[60]], VV[-MV[60]] += (VV[MV[20]] & MV[29]) > MV[30] ? MV[31] : MV[32]);
+                                 do {
+                                   wV(VV[MV[10]].push(VV[MV[8]] & MV[12]), VV[MV[8]] >>= MV[11], VV[-MV[60]] -= MV[11])
+                                 } while (VV[-MV[60]] > MV[20]);
+                                 VV[MV[20]] = -MV[2]
+                               } return VV[MV[20]] > -MV[2] && VV[MV[10]].push((VV[MV[8]] | VV[MV[20]] << VV[-MV[60]]) & MV[12]), jV(VV[MV[10]])
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L31131` → after: `L31112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31112) · [Before (L31131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31131)

```diff
-                           return yI(II, TI[0]) ^ yI(II, TI[38]) ^ yI(II, 22)
+                           return typeof VV[FV] === MV[16] ? VV[FV] = IV(GV[FV]) : VV[FV]
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L31134-L31135` → after: `L31134-L31137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31134-L31137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31134-L31137) · [Before (L31134-L31135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31134-L31135)

```diff
-                         function zI(...II) {
-                           return II[TI[13]] = TI[2], yI(II[TI[1]], TI[23]) ^ yI(II[TI[1]], TI[47]) ^ yI(II[TI[1]], 25)
+                           function RV(...FV) {
+                             return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = LV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
+                           }
+                           throw Error(RV(MV[48]))
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L31138-L31140` → after: `L31148-L31184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31148-L31184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31148-L31184) · [Before (L31138-L31140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31138-L31140)

```diff
-                         function dI(...II) {
-                           return II[TI[13]] = TI[2], yI(II[TI[1]], TI[25]) ^ yI(II[TI[1]], TI[105]) ^ HI(II[TI[1]], TI[29])
-                         }
+                     function RV(VV) {
+                       var GV, kV;
+                       for (wV(FV[MV[15]] = lV(VV), FV[MV[24]] = FV[MV[15]].length, FV[MV[46]] = MV[1], GV = [], kV = void 0);
+                         (kV = LV()) !== MV[93];) GV.push(kV);
+                       return fV(GV)
+                     }
+                     FV[MV[13]] = MV[2], FV[MV[2]] = String.fromCharCode, wV(FV[MV[15]] = MV[45], FV[MV[24]] = MV[45], FV[MV[46]] = MV[45]), wV(FV[MV[1]].version = iV(MV[66]), FV[MV[1]].encode = dV, FV[MV[1]].decode = RV)
+                   }(typeof exports === kV(119) + kV(120) ? this.utf8 = {} : exports)
+                 }(), qV),
+                 [OV(MV[86])]: FV => {
+                   if (OV(MV[50]) in eV && function(...VV) {
+                       wV(VV[MV[13]] = MV[1], VV[MV[94]] = function(...GV) {
+                         return GV[MV[13]] = MV[0], VV[MV[46]]({}, GV[MV[1]], GV[MV[2]])
+                       }, VV[MV[46]] = function(GV, FV, kV) {
+                         var iV, lV, fV, KV = {};
+                         if (GV[FV + kV] !== MV[45]) return GV[FV + kV];
+ ... (21 more added lines; see GitHub link above)
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L31142-L31144` → after: `L31186-L31188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31186-L31188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31186-L31188) · [Before (L31142-L31144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31142-L31144)

```diff
-                         function CI(...II) {
-                           return II[TI[13]] = TI[2], yI(II[TI[1]], 17) ^ yI(II[TI[1]], TI[110]) ^ HI(II[TI[1]], TI[48])
-                         }
+                     function iV(...FV) {
+                       return FV[MV[13]] = MV[2], typeof VV[FV[MV[1]]] === MV[16] ? VV[FV[MV[1]]] = kV(GV[FV[MV[1]]]) : VV[FV[MV[1]]]
+                     }
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L31146-L31152` → after: `L31190-L31196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31190-L31196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31190-L31196) · [Before (L31146-L31152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31146-L31152)

```diff
-                         function wI(...II) {
-                           var LI, AI, XI, aI, KI, SI, fI, GI, uI, yI, HI, vI;
-                           for (pI(II[TI[13]] = TI[0], II[TI[67]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), II[TI[19]] = new Array(TI[112])), pI(II[TI[1]][II[TI[2]] >> TI[8]] |= TI[104] << TI[106] - II[TI[2]] % T … [truncated]
-                             for (pI(LI = II[TI[67]][TI[1]], AI = II[TI[67]][TI[2]], XI = II[TI[67]][TI[0]], aI = II[TI[67]][TI[29]], KI = II[TI[67]][TI[57]], SI = II[TI[67]][TI[8]], fI = II[TI[67]][TI[23]], GI = II[TI[67]][TI[25]]), yI = TI[1]; yI < TI[112]; yI++) pI(II[TI[19]][y … [truncated]
-                             pI(II[TI[67]][TI[1]] = mI(LI, II[TI[67]][TI[1]]), II[TI[67]][TI[2]] = mI(AI, II[TI[67]][TI[2]]), II[TI[67]][TI[0]] = mI(XI, II[TI[67]][TI[0]]), II[TI[67]][TI[29]] = mI(aI, II[TI[67]][TI[29]]), II[TI[67]][TI[57]] = mI(KI, II[TI[67]][TI[57]]), II[TI[67]] … [truncated]
-                           }
-                           return II[TI[67]]
+                     function lV(...VV) {
+                       wV(VV[MV[13]] = MV[1], VV[-MV[100]] = function(...GV) {
+                         return wV(GV[MV[13]] = MV[2], GV[MV[5]] = []), (GV[MV[1]] === MV[2] || GV[MV[1]] >= MV[10]) && VV[MV[2]](GV[MV[5]], [], GV[MV[1]], MV[1]), GV[MV[5]]
+                       }, VV[MV[2]] = function(...GV) {
+                         for (GV[MV[13]] = MV[10], GV[MV[98]] = GV[MV[25]]; GV[MV[98]] < GV[MV[0]]; GV[MV[98]]++) {
+                           if (GV[MV[2]].length !== GV[MV[98]]) return;
+                           for (GV[MV[46]] = MV[1]; GV[MV[46]] < GV[MV[0]]; GV[MV[46]]++) VV[MV[99]](GV[MV[2]], [GV[MV[98]], GV[MV[46]]]) && (wV(GV[MV[2]].push([GV[MV[98]], GV[MV[46]]]), VV[MV[2]](GV[MV[1]], GV[MV[2]], GV[MV[0]], GV[MV[98]] + MV[2])), GV[MV[2]].length === GV[MV[0] … [truncated]
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L31154-L31156` → after: `L31198-L31202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31198-L31202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31198-L31202) · [Before (L31154-L31156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31154-L31156)

```diff
- 
-                         function mI(...II) {
-                           return pI(II[TI[13]] = TI[0], II[TI[59]] = (II[TI[1]] & TI[113]) + (II[TI[2]] & TI[113]), II[TI[114]] = (II[TI[1]] >> TI[5]) + (II[TI[2]] >> TI[5]) + (II[TI[59]] >> TI[5])), II[TI[114]] << TI[5] | II[TI[59]] & TI[113]
+                       }, VV[-MV[49]] = function(VV) {
+                         var GV, FV, kV = [];
+                         for (GV = VV.length, FV = MV[1]; FV < GV; FV++) {
+                           var iV;
+                           for (kV[FV] = "", iV = MV[1]; iV < GV; iV++) kV[FV] += VV[FV][MV[2]] === iV ? "Q" : "."
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L31158-L31170` → after: `L31204-L31208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31204-L31208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31204-L31208) · [Before (L31158-L31170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31158-L31170)

```diff
-                         return pI(eI[TI[13]] = TI[1], eI[-TI[93]] = TI[1], eI[TI[2]] = ""), eI[TI[111]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889 … [truncated]
-                           hex: function(...II) {
-                             return II[TI[13]] = TI[2], KI(function(II) {
-                               return uI(wI(GI(II), II.length * TI[11]))
-                             }(fI(II[TI[1]])))
-                           },
-                           b64: AI,
-                           any: XI,
-                           hex_hmac: function(II, LI) {
-                             return KI(aI(fI(II), fI(LI)))
-                           },
-                           b64_hmac: AI,
-                           any_hmac: XI
+                         return kV
+                       }, VV[MV[99]] = function(...VV) {
+                         for (wV(VV[MV[13]] = MV[0], VV[MV[5]] = VV[MV[1]].length), VV[MV[46]] = MV[1]; VV[MV[46]] < VV[MV[5]]; VV[MV[46]]++) {
+                           if (VV[MV[1]][VV[MV[46]]][MV[1]] === VV[MV[2]][MV[1]] || VV[MV[1]][VV[MV[46]]][MV[2]] === VV[MV[2]][MV[2]]) return MV[93];
+                           if (Math.abs((VV[MV[1]][VV[MV[46]]][MV[1]] - VV[MV[2]][MV[1]]) / (VV[MV[1]][VV[MV[46]]][MV[2]] - VV[MV[2]][MV[2]])) === MV[2]) return MV[93]
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L31172` → after: `L31210-L31211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31210-L31211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31210-L31211) · [Before (L31172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31172)

```diff
-                       }(), console.log(eI[TI[115]]))
+                         return MV[95]
+                       }, console.log(VV[-MV[100]]))
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L31174` → after: `L31213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31213) · [Before (L31174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31174)

```diff
-                     AI(108) in JI && XI(), BI = "v5"
+                     iV(123) + "_" in eV && lV(), gV = "v6"
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L31178` → after: `L31217-L31247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31217-L31247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31217-L31247) · [Before (L31178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31178)

```diff
-                 [dI(TI[111]) + dI(TI[53])]: TI[73]
+                 [OV(MV[112]) + OV(MV[113])]: MV[95]
+               });
+               let AV = window[OV(MV[104])];
+               Object[OV(MV[101]) + OV(MV[102]) + MV[103]](window, OV(MV[104]), {
+                 [OV(MV[105])]: (...VV) => (VV[MV[13]] = MV[1], OV(MV[56]) + "2" in eV && function(...VV) {
+                   VV[MV[13]] = MV[1]
+                 }(), AV),
+                 [OV(MV[86])]: (...VV) => {
+                   if (VV[MV[13]] = MV[2], gV === MV[67]) {
+                     function GV(...VV) {
+                       VV[MV[13]] = MV[1];
+                       const GV = require("path"),
+                         {
+                           version: FV
+                         } = require("../../package"),
+                         {
+ ... (15 more added lines; see GitHub link above)
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L31186` → after: `L31255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31255) · [Before (L31186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31186)

```diff
-         }, , , , , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L31190` → after: `L31258-L31259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31258-L31259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31258-L31259) · [Before (L31190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31190)

```diff
-             f: () => SI
+             g: () => fV,
+             h: () => KV
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L31192-L31193` → after: `L31261-L31262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31261-L31262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31261-L31262) · [Before (L31192-L31193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31192-L31193)

```diff
-           var AI = eI(1518),
-             XI = eI(121);
+           var kV = FV(1634),
+             iV = FV(116);
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L31201` → after: `L31270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31270) · [Before (L31201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31201)

```diff
-             return null !== eI ? eI : Object.values(LI).includes(II) ? II : (0, AI.d)(II, !XI.featureFlags.canSeeRealPlayerNames)
+             return null !== FV ? FV : Object.values(GV).includes(VV) ? VV : (0, kV.d)(VV, !iV.featureFlags.canSeeRealPlayerNames)
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L31209` → after: `L31278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31278) · [Before (L31209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31209)

```diff
-                 eI[AI] = "object" === typeof XI && null !== XI && "entityName" in XI ? KI(XI.entityName, LI) : String(null !== XI && void 0 !== XI ? XI : "")
+                 FV[kV] = "object" === typeof iV && null !== iV && "entityName" in iV ? fV(iV.entityName, GV) : String(null !== iV && void 0 !== iV ? iV : "")
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L31213` → after: `L31282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31282) · [Before (L31213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31213)

```diff
-         }, , , , , , , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L31218-L31220` → after: `L31286-L31289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31286-L31289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31286-L31289) · [Before (L31218-L31220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31218-L31220)

```diff
-             j: () => aI,
-             n: () => uI,
-             r: () => yI
+             k: () => fV,
+             o: () => lV,
+             s: () => dV,
+             u: () => XV
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L31222-L31223` → after: `L31291-L31292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31291-L31292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31291-L31292) · [Before (L31222-L31223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31222-L31223)

```diff
-           var AI = eI(441),
-             XI = eI(1481);
+           var kV = FV(169),
+             iV = FV(1605);
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L31230` → after: `L31299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31299) · [Before (L31230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31230)

```diff
-             return `${(0,AI.$b)(AI.Yc)}${(0,AI.$b)(AI.$c)}${II}`
+             return `${(0,kV.Rb)(kV.Lc)}${(0,kV.Rb)(kV.Oc)}${VV}`
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L31239-L31243` → after: `L31308-L31312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31308-L31312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31308-L31312) · [Before (L31239-L31243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31239-L31243)

```diff
-               fI = null === LI ? aI : `${aI}:${LI}`,
-               GI = null === LI ? KI : `${KI}:${LI}`,
-               uI = (0, XI.e)(fI, 0, AI.Yc.length),
-               yI = (0, XI.e)(GI, 0, AI.$c.length),
-               TI = `${AI.Yc[uI]}${AI.$c[yI]}`;
+               yV = null === GV ? lV : `${lV}:${GV}`,
+               IV = null === GV ? fV : `${fV}:${GV}`,
+               dV = (0, iV.e)(yV, 0, kV.Lc.length),
+               XV = (0, iV.e)(IV, 0, kV.Oc.length),
+               MV = `${kV.Lc[dV]}${kV.Oc[XV]}`;
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L31245` → after: `L31314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31314) · [Before (L31245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31245)

```diff
-             return `${TI}${(0,XI.e)(`${II}:${LI}`,0,Math.pow(10,SI))}`
+             return `${MV}${(0,iV.e)(`${VV}:${GV}`,0,Math.pow(10,KV))}`
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L31261-L31264` → after: `L31330-L31333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31330-L31333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31330-L31333) · [Before (L31261-L31264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31261-L31264)

```diff
-           AI.Yc.forEach((II => {
-             if (II.length > 7) throw new Error(`random name adjective ${II} is too long`)
-           })), AI.$c.forEach((II => {
-             if (II.length > 7) throw new Error(`random name noun ${II} is too long`)
+           kV.Lc.forEach((VV => {
+             if (VV.length > 7) throw new Error(`random name adjective ${VV} is too long`)
+           })), kV.Oc.forEach((VV => {
+             if (VV.length > 7) throw new Error(`random name noun ${VV} is too long`)
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L31266` → after: `L31335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31335) · [Before (L31266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31266)

```diff
-         }, , , , , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L31268` → after: `L31337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31337) · [Before (L31268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31268)

```diff
-             c: () => JI
+             e: () => eV
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L31270-L31272` → after: `L31339-L31341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31339-L31341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31339-L31341) · [Before (L31270-L31272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31270-L31272)

```diff
-           var AI = eI(1533),
-             XI = eI(73),
-             aI = eI(1309),
+           var kV = FV(1649),
+             iV = FV(76),
+             lV = FV(1414),
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L31274-L31277` → after: `L31343-L31346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31343-L31346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31343-L31346) · [Before (L31274-L31277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31274-L31277)

```diff
-             SI = eI(1543),
-             fI = eI(26),
-             GI = eI(1547),
-             uI = eI(1549);
+             KV = FV(1664),
+             yV = FV(21),
+             IV = FV(1669),
+             dV = FV(1672);
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L31294-L31295` → after: `L31363-L31364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31363-L31364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31363-L31364) · [Before (L31294-L31295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31294-L31295)

```diff
-           var vI = eI(1554),
-             cI = eI(1336);
+           var jV = FV(1674),
+             RV = FV(1444);
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L31315-L31316` → after: `L31384-L31385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31384-L31385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31384-L31385) · [Before (L31315-L31316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31315-L31316)

```diff
-               } = (0, vI.c)();
-             (0, SI.p)("popup", CI, pI ? null : eI),
+               } = (0, jV.e)();
+             (0, KV.v)("popup", tV, wV ? null : FV),
```

#### 2077. `bundles/bloxd.io/main.js` (Changed code · before: `L31351` → after: `L31420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31420) · [Before (L31351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31351)

```diff
-             } = (0, fI.n)(["isTouchScreen"]), WI = zI && sI;
+             } = (0, yV.l)(["isTouchScreen"]), pV = oV && cV;
```

#### 2078. `bundles/bloxd.io/main.js` (Changed code · before: `L31356` → after: `L31425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31425) · [Before (L31356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31356)

```diff
-               const eI = (0, GI.b)((eI => {
+               const FV = (0, IV.c)((FV => {
```

#### 2079. `bundles/bloxd.io/main.js` (Changed code · before: `L31361` → after: `L31430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31430) · [Before (L31361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31361)

```diff
-                 if (II.style.top = `${AI}px`, II.style.height = `${XI}px`, II.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${AI}px - ${XI}px)))`, XI !== LI) {
+                 if (VV.style.top = `${kV}px`, VV.style.height = `${iV}px`, VV.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${kV}px - ${iV}px)))`, iV !== GV) {
```

#### 2080. `bundles/bloxd.io/main.js` (Changed code · before: `L31386` → after: `L31455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31455) · [Before (L31386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31386)

```diff
-                 children: (0, cI.jsx)(AI.b, {
+                 children: (0, RV.jsx)(kV.e, {
```

#### 2081. `bundles/bloxd.io/main.js` (Changed code · before: `L31393` → after: `L31462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31462) · [Before (L31393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31393)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${JI}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${eV}`,
```

#### 2082. `bundles/bloxd.io/main.js` (Changed code · before: `L31399` → after: `L31468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31468) · [Before (L31399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31399)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 2083. `bundles/bloxd.io/main.js` (Changed code · before: `L31401` → after: `L31470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31470) · [Before (L31401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31401)

```diff
-             b: () => TI
+             e: () => MV
```

#### 2084. `bundles/bloxd.io/main.js` (Changed code · before: `L31403` → after: `L31472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31472) · [Before (L31403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31403)

```diff
-           var AI = eI(1309),
+           var kV = FV(1414),
```

#### 2085. `bundles/bloxd.io/main.js` (Changed code · before: `L31405-L31408` → after: `L31474-L31477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31474-L31477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31474-L31477) · [Before (L31405-L31408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31405-L31408)

```diff
-             aI = eI(73),
-             KI = eI(1535),
-             SI = eI(1541),
-             fI = eI(1336);
+             lV = FV(76),
+             fV = FV(1657),
+             KV = FV(1661),
+             yV = FV(1444);
```

#### 2086. `bundles/bloxd.io/main.js` (Changed code · before: `L31413` → after: `L31482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31482) · [Before (L31413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31413)

```diff
-             eI || null !== II.currentTarget.querySelector("[data-pressing]") || SI.f.onPointerDown(II), eI || 0 !== II.button || "touch" === II.pointerType || (0, KI.c)(II.currentTarget)
+             FV || null !== VV.currentTarget.querySelector("[data-pressing]") || KV.h.onPointerDown(VV), FV || 0 !== VV.button || "touch" === VV.pointerType || (0, fV.c)(VV.currentTarget)
```

#### 2087. `bundles/bloxd.io/main.js` (Changed code · before: `L31439-L31440` → after: `L31508-L31509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31508-L31509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31508-L31509) · [Before (L31439-L31440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31439-L31440)

```diff
-                 onPointerUp: yI(SI.f.onPointerUp, cI.onPointerUp),
-                 onPointerCancel: yI(SI.f.onPointerCancel, cI.onPointerCancel),
+                 onPointerUp: XV(KV.h.onPointerUp, RV.onPointerUp),
+                 onPointerCancel: XV(KV.h.onPointerCancel, RV.onPointerCancel),
```

#### 2088. `bundles/bloxd.io/main.js` (Changed code · before: `L31442` → after: `L31511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31511) · [Before (L31442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31442)

```diff
-                   SI.f.onPointerLeave(II), (0, KI.d)(II.currentTarget)
+                   KV.h.onPointerLeave(VV), (0, fV.e)(VV.currentTarget)
```

#### 2089. `bundles/bloxd.io/main.js` (Changed code · before: `L31444-L31445` → after: `L31513-L31514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31513-L31514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31513-L31514) · [Before (L31444-L31445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31444-L31445)

```diff
-                 onClickCapture: yI(SI.f.onClickCapture, cI.onClickCapture),
-                 onContextMenu: yI(SI.f.onContextMenu, cI.onContextMenu),
+                 onClickCapture: XV(KV.h.onClickCapture, RV.onClickCapture),
+                 onContextMenu: XV(KV.h.onContextMenu, RV.onContextMenu),
```

#### 2090. `bundles/bloxd.io/main.js` (Changed code · before: `L31449-L31451` → after: `L31518-L31520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31518-L31520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31518-L31520) · [Before (L31449-L31451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31449-L31451)

```diff
-               className: XI()("Box", `BoxLevel${AI}`, vI, {
-                 [`Box-${aI}`]: 3 === AI,
-                 [`BoxSurface-${TI}`]: TI,
+               className: iV()("Box", `BoxLevel${kV}`, jV, {
+                 [`Box-${lV}`]: 3 === kV,
+                 [`BoxSurface-${MV}`]: MV,
```

#### 2091. `bundles/bloxd.io/main.js` (Changed code · before: `L31456` → after: `L31525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31525) · [Before (L31456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31456)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 2092. `bundles/bloxd.io/main.js` (Changed code · before: `L31459` → after: `L31528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31528) · [Before (L31459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31459)

```diff
-             d: () => SI
+             e: () => KV
```

#### 2093. `bundles/bloxd.io/main.js` (Changed code · before: `L31478` → after: `L31547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31547) · [Before (L31478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31478)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 2094. `bundles/bloxd.io/main.js` (Changed code · before: `L31480-L31482` → after: `L31549-L31551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31549-L31551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31549-L31551) · [Before (L31480-L31482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31480-L31482)

```diff
-             d: () => yI,
-             f: () => uI,
-             j: () => TI
+             e: () => XV,
+             h: () => dV,
+             i: () => MV
```

#### 2095. `bundles/bloxd.io/main.js` (Changed code · before: `L31484` → after: `L31553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31553) · [Before (L31484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31484)

```diff
-           var AI = eI(1535);
+           var kV = FV(1657);
```

#### 2096. `bundles/bloxd.io/main.js` (Changed code · before: `L31533` → after: `L31602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31602) · [Before (L31533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31533)

```diff
-         }, , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 2097. `bundles/bloxd.io/main.js` (Changed code · before: `L31535-L31538` → after: `L31604-L31606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31604-L31606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31604-L31606) · [Before (L31535-L31538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31535-L31538)

```diff
-             b: () => fI,
-             e: () => SI,
-             g: () => TI,
-             k: () => yI,
+             d: () => yV,
+             h: () => KV,
+             j: () => MV,
```

#### 2098. `bundles/bloxd.io/main.js` (Changed code · before: `L31541` → after: `L31609-L31610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31609-L31610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31609-L31610) · [Before (L31541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31541)

```diff
-             p: () => cI
+             r: () => iV,
+             v: () => RV
```

#### 2099. `bundles/bloxd.io/main.js` (Changed code · before: `L31543` → after: `L31612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31612) · [Before (L31543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31543)

```diff
-           var AI = eI(73);
+           var kV = FV(76);
```

#### 2100. `bundles/bloxd.io/main.js` (Changed code · before: `L31548` → after: `L31617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31617) · [Before (L31548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31548)

```diff
-               return null === LI ? II.id : "string" === typeof LI ? LI : LI()
+               return null === GV ? VV.id : "string" === typeof GV ? GV : GV()
```

#### 2101. `bundles/bloxd.io/main.js` (Changed code · before: `L31579` → after: `L31648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31648) · [Before (L31579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31579)

```diff
-             SI.current || (vI++, SI.current = `${II}-${vI}`);
+             KV.current || (jV++, KV.current = `${VV}-${jV}`);
```

#### 2102. `bundles/bloxd.io/main.js` (Changed code · before: `L31600` → after: `L31669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31669) · [Before (L31600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31600)

```diff
-                   return "function" === typeof II ? II() : null !== II && void 0 !== II ? II : eI
+                   return "function" === typeof VV ? VV() : null !== VV && void 0 !== VV ? VV : FV
```

#### 2103. `bundles/bloxd.io/main.js` (Changed code · before: `L31606` → after: `L31675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31675) · [Before (L31606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31606)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 2104. `bundles/bloxd.io/main.js` (Changed code · before: `L31622` → after: `L31691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31691) · [Before (L31622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31622)

```diff
-             b: () => AI
+             c: () => kV
```

#### 2105. `bundles/bloxd.io/main.js` (Changed code · before: `L31624` → after: `L31693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31693) · [Before (L31624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31624)

```diff
-         }, , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 2106. `bundles/bloxd.io/main.js` (Changed code · before: `L31629` → after: `L31698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31698) · [Before (L31629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31629)

```diff
-         }, , , , , (II, LI, eI) => {
+         }, , (VV, GV, FV) => {
```

#### 2107. `bundles/bloxd.io/main.js` (Changed code · before: `L31631` → after: `L31700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31700) · [Before (L31631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31631)

```diff
-             c: () => XI
+             e: () => iV
```

#### 2108. `bundles/bloxd.io/main.js` (Changed code · before: `L31633` → after: `L31702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31702) · [Before (L31633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31633)

```diff
-           var AI = eI(73);
+           var kV = FV(76);
```

#### 2109. `bundles/bloxd.io/main.js` (Changed code · before: `L31650` → after: `L31719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31719) · [Before (L31650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31650)

```diff
-         }, , , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 2110. `bundles/bloxd.io/main.js` (Changed code · before: `L31652` → after: `L31721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31721) · [Before (L31652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31652)

```diff
-             c: () => KI
+             d: () => fV
```

#### 2111. `bundles/bloxd.io/main.js` (Changed code · before: `L31654` → after: `L31723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31723) · [Before (L31654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31654)

```diff
-           var AI = eI(1309),
+           var kV = FV(1414),
```

#### 2112. `bundles/bloxd.io/main.js` (Changed code · before: `L31656` → after: `L31725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31725) · [Before (L31656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31656)

```diff
-             aI = eI(1336);
+             lV = FV(1444);
```

#### 2113. `bundles/bloxd.io/main.js` (Changed code · before: `L31668` → after: `L31737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31737) · [Before (L31668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31668)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 2114. `bundles/bloxd.io/main.js` (Changed code · before: `L31670-L31671` → after: `L31739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31739) · [Before (L31670-L31671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31670-L31671)

```diff
-             A: () => vI,
-             b: () => KI,
+             c: () => fV,
```

#### 2115. `bundles/bloxd.io/main.js` (Changed code · before: `L31674-L31675` → after: `L31742-L31743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31742-L31743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31742-L31743) · [Before (L31674-L31675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31674-L31675)

```diff
-             j: () => cI,
-             m: () => HI,
+             h: () => RV,
+             k: () => LV,
```

#### 2116. `bundles/bloxd.io/main.js` (Changed code · before: `L31677-L31679` → after: `L31745-L31748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31745-L31748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31745-L31748) · [Before (L31677-L31679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31677-L31679)

```diff
-             s: () => BI,
-             v: () => TI,
-             x: () => uI
+             q: () => gV,
+             u: () => MV,
+             w: () => dV,
+             z: () => jV
```

#### 2117. `bundles/bloxd.io/main.js` (Changed code · before: `L31681-L31682` → after: `L31750-L31751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31750-L31751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31750-L31751) · [Before (L31681-L31682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31681-L31682)

```diff
-           var AI = eI(1570),
-             XI = eI(1576);
+           var kV = FV(1692),
+             iV = FV(1695);
```

#### 2118. `bundles/bloxd.io/main.js` (Changed code · before: `L31686-L31687` → after: `L31755-L31756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31755-L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31755-L31756) · [Before (L31686-L31687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31686-L31687)

```diff
-             fI = new AI.d,
-             GI = new AI.d;
+             yV = new kV.b,
+             IV = new kV.b;
```

#### 2119. `bundles/bloxd.io/main.js` (Changed code · before: `L31691` → after: `L31760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31760) · [Before (L31691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31691)

```diff
-             SI.set(II, LI), (0, XI.lb)().pointerUnlockRequestsChanged(), fI.callEach(LI, "a pointer unlock request listener")
+             KV.set(VV, GV), (0, iV.jb)().pointerUnlockRequestsChanged(), yV.callEach(GV, "a pointer unlock request listener")
```

#### 2120. `bundles/bloxd.io/main.js` (Changed code · before: `L31699` → after: `L31768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31768) · [Before (L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31699)

```diff
-             SI.delete(II), (0, XI.lb)().pointerUnlockRequestsChanged(), GI.callEach(void 0, "a pointer unlock removal listener")
+             KV.delete(VV), (0, iV.jb)().pointerUnlockRequestsChanged(), IV.callEach(void 0, "a pointer unlock removal listener")
```

#### 2121. `bundles/bloxd.io/main.js` (Changed code · before: `L31728` → after: `L31797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31797) · [Before (L31728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31728)

```diff
-         }, , , , , (II, LI, eI) => {
+         }, , (VV, GV, FV) => {
```

#### 2122. `bundles/bloxd.io/main.js` (Changed code · before: `L31730` → after: `L31799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31799) · [Before (L31730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31730)

```diff
-             d: () => AI
+             b: () => kV
```

#### 2123. `bundles/bloxd.io/main.js` (Changed code · before: `L31751` → after: `L31820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31820) · [Before (L31751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31751)

```diff
-                   console.error(`Error in ${LI}:`, XI)
+                   console.error(`Error in ${GV}:`, iV)
```

#### 2124. `bundles/bloxd.io/main.js` (Changed code · before: `L31765` → after: `L31834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31834) · [Before (L31765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31765)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 2125. `bundles/bloxd.io/main.js` (Changed code · before: `L31767-L31769` → after: `L31836-L31839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31836-L31839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31836-L31839) · [Before (L31767-L31769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31767-L31769)

```diff
-             A: () => dI,
-             D: () => DI,
-             G: () => mI,
+             $: () => wV,
+             B: () => YV,
+             E: () => OV,
+             F: () => UV,
```

#### 2126. `bundles/bloxd.io/main.js` (Changed code · before: `L31771-L31772` → after: `L31841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31841) · [Before (L31771-L31772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31771-L31772)

```diff
-             J: () => sI,
-             K: () => WI,
+             L: () => aV,
```

#### 2127. `bundles/bloxd.io/main.js` (Changed code · before: `L31775-L31777` → after: `L31844-L31847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31844-L31847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31844-L31847) · [Before (L31775-L31777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31775-L31777)

```diff
-             S: () => wI,
-             U: () => pI,
-             Y: () => VI,
+             T: () => mV,
+             V: () => CV,
+             W: () => DV,
+             X: () => qV,
```

#### 2128. `bundles/bloxd.io/main.js` (Changed code · before: `L31779` → after: `L31849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31849) · [Before (L31779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31779)

```diff
-             c: () => BI,
+             d: () => gV,
```

#### 2129. `bundles/bloxd.io/main.js` (Changed code · before: `L31781-L31783` → after: `L31851-L31855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31851-L31855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31851-L31855) · [Before (L31781-L31783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31781-L31783)

```diff
-             fb: () => xI,
-             g: () => JI,
-             h: () => YI,
+             f: () => eV,
+             gb: () => LV,
+             hb: () => HV,
+             i: () => nV,
+             ib: () => jV,
```

#### 2130. `bundles/bloxd.io/main.js` (Changed code · before: `L31785-L31786` → after: `L31857-L31858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31857-L31858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31857-L31858) · [Before (L31785-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31785-L31786)

```diff
-             l: () => zI,
-             lb: () => uI,
+             k: () => oV,
+             nb: () => lV,
```

#### 2131. `bundles/bloxd.io/main.js` (Changed code · before: `L31790-L31792` → after: `L31863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31863) · [Before (L31790-L31792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31790-L31792)

```diff
-             sb: () => iI,
-             u: () => CI,
-             ub: () => GI,
+             tb: () => fV,
```

#### 2132. `bundles/bloxd.io/main.js` (Changed code · before: `L31794` → after: `L31865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31865) · [Before (L31794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31794)

```diff
-             wb: () => KI
+             x: () => tV
```

#### 2133. `bundles/bloxd.io/main.js` (Changed code · before: `L31796-L31797` → after: `L31867-L31868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31867-L31868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31867-L31868) · [Before (L31796-L31797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31796-L31797)

```diff
-           var AI = eI(29),
-             XI = eI(1570);
+           var kV = FV(27),
+             iV = FV(1692);
```

#### 2134. `bundles/bloxd.io/main.js` (Changed code · before: `L31800` → after: `L31871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31871) · [Before (L31800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31800)

```diff
-             II.left = LI ? `${LI.rect.left}px` : "0px", II.top = LI ? `${LI.rect.top}px` : "0px", II.right = LI ? "auto" : "0px", II.bottom = LI ? "auto" : "0px", II.width = LI ? `${LI.bufferSize.width}px` : "", II.height = LI ? `${LI.bufferSize.height}px` : eI
+             VV.left = GV ? `${GV.rect.left}px` : "0px", VV.top = GV ? `${GV.rect.top}px` : "0px", VV.right = GV ? "auto" : "0px", VV.bottom = GV ? "auto" : "0px", VV.width = GV ? `${GV.bufferSize.width}px` : "", VV.height = GV ? `${GV.bufferSize.height}px` : FV
```

#### 2135. `bundles/bloxd.io/main.js` (Changed code · before: `L31806` → after: `L31877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31877) · [Before (L31806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31806)

```diff
-             II.transformOrigin = "0 0", II.transform = 1 !== eI || 1 !== AI ? `scale(${eI}, ${AI})` : ""
+             VV.transformOrigin = "0 0", VV.transform = 1 !== FV || 1 !== kV ? `scale(${FV}, ${kV})` : ""
```

#### 2136. `bundles/bloxd.io/main.js` (Changed code · before: `L31815` → after: `L31887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31887) · [Before (L31815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31815)

```diff
-               SI = II ? LI : null
+               KV = VV ? GV : null
```

#### 2137. `bundles/bloxd.io/main.js` (Changed code · before: `L31827` → after: `L31899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31899) · [Before (L31827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31827)

```diff
-           const yI = new XI.d;
+           const XV = new iV.b;
```

#### 2138. `bundles/bloxd.io/main.js` (Changed code · before: `L31844` → after: `L31916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31916) · [Before (L31844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31844)

```diff
-             AI.i.zy("gamePlayable", II)
+             kV.i.wX("gamePlayable", VV)
```

#### 2139. `bundles/bloxd.io/main.js` (Changed code · before: `L31850` → after: `L31922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31922) · [Before (L31850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31850)

```diff
-             AI.i.zy(zI)
+             kV.i.wX(oV)
```

#### 2140. `bundles/bloxd.io/main.js` (Changed code · before: `L31854` → after: `L31926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31926) · [Before (L31854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31854)

```diff
-             AI.i.zy("gameJoined")
+             kV.i.wX("gameJoined")
```

#### 2141. `bundles/bloxd.io/main.js` (Changed code · before: `L31858` → after: `L31930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31930) · [Before (L31858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31858)

```diff
-             AI.i.zy("wasmLoadStep", {
+             kV.i.wX("wasmLoadStep", {
```

#### 2142. `bundles/bloxd.io/main.js` (Changed code · before: `L31866` → after: `L31938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31938) · [Before (L31866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31866)

```diff
-             AI.i.zy("wasmLoadStep", {
+             kV.i.wX("wasmLoadStep", {
```

#### 2143. `bundles/bloxd.io/main.js` (Changed code · before: `L31874` → after: `L31946-L31950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31946-L31950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31946-L31950) · [Before (L31874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31874)

```diff
-             AI.i.zy("gameCodeLoaded", II)
+             kV.i.wX("gameCodeLoaded", VV)
+           }
+ 
+           function cV(VV) {
+             kV.i.wX("recorderLoad", VV)
```

#### 2144. `bundles/bloxd.io/main.js` (Changed code · before: `L31878` → after: `L31954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31954) · [Before (L31878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31878)

```diff
-             AI.i.zy("recorderLoad", II)
+             kV.i.wX("replayOpen", VV)
```

#### 2145. `bundles/bloxd.io/main.js` (Changed code · before: `L31882` → after: `L31958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31958) · [Before (L31882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31882)

```diff
-             AI.i.zy("replayOpen", II)
+             kV.i.wX("midFramesFallBack", VV)
```

#### 2146. `bundles/bloxd.io/main.js` (Changed code · before: `L31886` → after: `L31962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31962) · [Before (L31886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31886)

```diff
-             AI.i.zy("midFramesFallBack", II)
+             kV.i.wX("desktopFloor", VV)
```

#### 2147. `bundles/bloxd.io/main.js` (Changed code · before: `L31890` → after: `L31966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31966) · [Before (L31890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31890)

```diff
-             AI.i.zy("underwaterTwinsPath", II)
+             kV.i.wX("underwaterTwinsPath", VV)
```

#### 2148. `bundles/bloxd.io/main.js` (Changed code · before: `L31894` → after: `L31970-L31974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31970-L31974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31970-L31974) · [Before (L31894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31894)

```diff
-             AI.i.zy("viewWait", II)
+             kV.i.wX("viewWait", VV)
+           }
+ 
+           function CV(VV) {
+             kV.i.wX("viewHeld", VV)
```

#### 2149. `bundles/bloxd.io/main.js` (Changed code · before: `L31898` → after: `L31978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31978) · [Before (L31898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31898)

```diff
-             AI.i.zy("joinAdHoldEnded")
+             kV.i.wX("joinAdHoldEnded")
```

#### 2150. `bundles/bloxd.io/main.js` (Changed code · before: `L31908` → after: `L31988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31988) · [Before (L31908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31908)

```diff
-               this.watch = LI, this.listeners = new XI.d, this.stop = null, this.label = void 0, this.fire = II => {
+               this.watch = GV, this.listeners = new iV.b, this.stop = null, this.label = void 0, this.fire = VV => {
```

#### 2151. `bundles/bloxd.io/main.js` (Changed code · before: `L31910` → after: `L31990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L31990) · [Before (L31910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31910)

```diff
-               }, this.label = `a shell ${II} listener`
+               }, this.label = `a shell ${VV} listener`
```

#### 2152. `bundles/bloxd.io/main.js` (Changed code · before: `L31954` → after: `L32034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32034) · [Before (L31954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31954)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 2153. `bundles/bloxd.io/main.js` (Changed code · before: `L31960` → after: `L32040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32040) · [Before (L31960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31960)

```diff
-             Qp: () => lL,
+             Mw: () => BG,
```

#### 2154. `bundles/bloxd.io/main.js` (Changed code · before: `L31971-L31979` → after: `L32051-L32059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32051-L32059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32051-L32059) · [Before (L31971-L31979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31971-L31979)

```diff
-           var AI = eI(151),
-             XI = eI(728),
-             aI = eI(1454),
-             KI = eI(1592),
-             SI = eI(1204),
-             fI = eI(813),
-             GI = eI(1609),
-             uI = eI(1187),
-             yI = eI(1611);
+           var kV = FV(153),
+             iV = FV(479),
+             lV = FV(1578),
+             fV = FV(1708),
+             KV = FV(1274),
+             yV = FV(862),
+             IV = FV(1742),
+             dV = FV(1257),
+             XV = FV(1744);
```

#### 2155. `bundles/bloxd.io/main.js` (Changed code · before: `L31989` → after: `L32069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32069) · [Before (L31989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31989)

```diff
-             return eI ? `[${LI}=${eI}]` : ""
+             return FV ? `[${GV}=${FV}]` : ""
```

#### 2156. `bundles/bloxd.io/main.js` (Changed code · before: `L31996` → after: `L32076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32076) · [Before (L31996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31996)

```diff
-               const II = hI(eI, "data-testid") + hI(eI, yI.c),
+               const VV = YV(FV, "data-testid") + YV(FV, XV.d),
```

#### 2157. `bundles/bloxd.io/main.js` (Changed code · before: `L31998` → after: `L32078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32078) · [Before (L31998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L31998)

```diff
-                 XI = eI.id ? `#${eI.id}${II}${AI}` : `${[eI.localName,...Array.from(eI.classList).sort()].join(".")}${II}${AI}`;
+                 iV = FV.id ? `#${FV.id}${VV}${kV}` : `${[FV.localName,...Array.from(FV.classList).sort()].join(".")}${VV}${kV}`;
```

#### 2158. `bundles/bloxd.io/main.js` (Changed code · before: `L32000` → after: `L32080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32080) · [Before (L32000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32000)

```diff
-               if (LI = LI ? `${XI}>${LI}` : XI, eI.id || II) break;
+               if (GV = GV ? `${iV}>${GV}` : iV, FV.id || VV) break;
```

#### 2159. `bundles/bloxd.io/main.js` (Changed code · before: `L32026` → after: `L32106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32106) · [Before (L32026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32026)

```diff
-               return void 0 !== eI || "pointerup" === LI ? eI : zI((II => void 0 !== II.atMs.pointerup && void 0 === II.atMs.click))
+               return void 0 !== FV || "pointerup" === GV ? FV : oV((VV => void 0 !== VV.atMs.pointerup && void 0 === VV.atMs.click))
```

#### 2160. `bundles/bloxd.io/main.js` (Changed code · before: `L32047` → after: `L32127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32127) · [Before (L32047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32047)

```diff
-               const eI = LI.reduce(((II, LI) => void 0 === II || LI.offMs <= II.offMs ? LI : II), void 0);
+               const FV = GV.reduce(((VV, GV) => void 0 === VV || GV.offMs <= VV.offMs ? GV : VV), void 0);
```

#### 2161. `bundles/bloxd.io/main.js` (Changed code · before: `L32063-L32067` → after: `L32143-L32147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32143-L32147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32143-L32147) · [Before (L32063-L32067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32063-L32067)

```diff
-           var mI = eI(1613),
-             UI = eI(1624),
-             sI = eI(1626),
-             WI = eI(1628),
-             FI = eI(1636);
+           var AV = FV(1750),
+             TV = FV(1761),
+             cV = FV(1763),
+             pV = FV(1766),
+             aV = FV(1771);
```

#### 2162. `bundles/bloxd.io/main.js` (Changed code · before: `L32090-L32091` → after: `L32170-L32171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32170-L32171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32170-L32171) · [Before (L32090-L32091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32090-L32091)

```diff
-             const XI = null !== (eI = AI.pathname.split("/").pop()) && void 0 !== eI ? eI : "";
-             return (AI.host === LI || sI.d.test(AI.hostname) ? XI : `${AI.host}/${XI}`).slice(0, DI)
+             const iV = null !== (FV = kV.pathname.split("/").pop()) && void 0 !== FV ? FV : "";
+             return (kV.host === GV || cV.d.test(kV.hostname) ? iV : `${kV.host}/${iV}`).slice(0, DV)
```

#### 2163. `bundles/bloxd.io/main.js` (Changed code · before: `L32105` → after: `L32185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32185) · [Before (L32105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32105)

```diff
-                 LI = (0, FI.b)("long-animation-frame", (eI => {
+                 GV = (0, aV.d)("long-animation-frame", (FV => {
```

#### 2164. `bundles/bloxd.io/main.js` (Changed code · before: `L32116-L32117` → after: `L32196-L32197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32196-L32197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32196-L32197) · [Before (L32116-L32117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32116-L32117)

```diff
-                     ly: (0, WI.g)(LI.sourceFunctionName).slice(0, DI),
-                     invoker: (0, WI.j)(LI.invoker, LI.invokerType, DI)
+                     cX: (0, pV.j)(GV.sourceFunctionName).slice(0, DV),
+                     invoker: (0, pV.n)(GV.invoker, GV.invokerType, DV)
```

#### 2165. `bundles/bloxd.io/main.js` (Changed code · before: `L32123` → after: `L32203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32203) · [Before (L32123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32123)

```diff
-               const II = (0, FI.b)("element", (II => {
+               const VV = (0, aV.d)("element", (VV => {
```

#### 2166. `bundles/bloxd.io/main.js` (Changed code · before: `L32125` → after: `L32205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32205) · [Before (L32125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32125)

```diff
-                 LI.identifier === mI.c && null === jI && (jI = Math.round(LI.renderTime || LI.loadTime))
+                 GV.identifier === AV.b && null === uV && (uV = Math.round(GV.renderTime || GV.loadTime))
```

#### 2167. `bundles/bloxd.io/main.js` (Changed code · before: `L32143` → after: `L32223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32223) · [Before (L32143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32143)

```diff
-                   lcp_strip_defer: mI.w,
+                   lcp_strip_defer: AV.t,
```

#### 2168. `bundles/bloxd.io/main.js` (Changed code · before: `L32145` → after: `L32225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32225) · [Before (L32145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32145)

```diff
-                   lcp_home_release: null !== (eI = AI.release) && void 0 !== eI ? eI : "pending",
+                   lcp_home_release: null !== (FV = kV.release) && void 0 !== FV ? FV : "pending",
```

#### 2169. `bundles/bloxd.io/main.js` (Changed code · before: `L32150` → after: `L32230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32230) · [Before (L32150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32150)

```diff
-               for (const II of rI) XI[`lcp_${II}_ms`] = YI(AI.workStartedAtMs[II]);
+               for (const VV of HV) iV[`lcp_${VV}_ms`] = PV(kV.workStartedAtMs[VV]);
```

#### 2170. `bundles/bloxd.io/main.js` (Changed code · before: `L32164` → after: `L32244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32244) · [Before (L32164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32164)

```diff
-                     AI.set(SI.source, (null !== (XI = AI.get(SI.source)) && void 0 !== XI ? XI : 0) + SI.duration)
+                     kV.set(KV.source, (null !== (iV = kV.get(KV.source)) && void 0 !== iV ? iV : 0) + KV.duration)
```

#### 2171. `bundles/bloxd.io/main.js` (Changed code · before: `L32168` → after: `L32248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32248) · [Before (L32168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32168)

```diff
-                       return `${LI}=${Math.round(eI)}`
+                       return `${GV}=${Math.round(FV)}`
```

#### 2172. `bundles/bloxd.io/main.js` (Changed code · before: `L32170` → after: `L32250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32250) · [Before (L32170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32170)

```diff
-                     KI = [...eI].sort(((II, LI) => LI.duration - II.duration)).slice(0, nI).map((II => `${II.source}:${II.ly}@${II.invoker}=${Math.round(II.duration)}`));
+                     fV = [...FV].sort(((VV, GV) => GV.duration - VV.duration)).slice(0, mV).map((VV => `${VV.source}:${VV.cX}@${VV.invoker}=${Math.round(VV.duration)}`));
```

#### 2173. `bundles/bloxd.io/main.js` (Changed code · before: `L32191` → after: `L32271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32271) · [Before (L32191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32191)

```diff
-             return !(0, AI.h)()
+             return !(0, kV.n)()
```

#### 2174. `bundles/bloxd.io/main.js` (Changed code · before: `L32196` → after: `L32276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32276) · [Before (L32196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32196)

```diff
-             return oI() && ((0, AI.c)() || II() < tI)
+             return QV() && ((0, kV.i)() || VV() < sV)
```

#### 2175. `bundles/bloxd.io/main.js` (Changed code · before: `L32198-L32199` → after: `L32278-L32279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32278-L32279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32278-L32279) · [Before (L32198-L32199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32198-L32199)

```diff
-           const LL = IL() || oI() && (0, KI.m)(),
-             eL = null === KI.q ? 10 : 50,
+           const GG = VG() || QV() && (0, fV.p)(),
+             FG = null === fV.r ? 10 : 50,
```

#### 2176. `bundles/bloxd.io/main.js` (Changed code · before: `L32214` → after: `L32294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32294) · [Before (L32214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32214)

```diff
-             const eI = null !== (LI = II.toLowerCase().split("/")[1]) && void 0 !== LI ? LI : "";
+             const FV = null !== (GV = VV.toLowerCase().split("/")[1]) && void 0 !== GV ? GV : "";
```

#### 2177. `bundles/bloxd.io/main.js` (Changed code · before: `L32232` → after: `L32312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32312) · [Before (L32232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32232)

```diff
-                   filename: `app:///wasm/${AI[1]}`,
+                   filename: `app:///wasm/${kV[1]}`,
```

#### 2178. `bundles/bloxd.io/main.js` (Changed code · before: `L32238` → after: `L32318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32318) · [Before (L32238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32238)

```diff
-                   filename: `app:///${II.filename.slice(LI.length).split(/[?#]/)[0]}`
+                   filename: `app:///${VV.filename.slice(GV.length).split(/[?#]/)[0]}`
```

#### 2179. `bundles/bloxd.io/main.js` (Changed code · before: `L32263-L32264` → after: `L32343-L32344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32343-L32344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32343-L32344) · [Before (L32263-L32264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32263-L32264)

```diff
-                 const II = (null !== (LI = null === AI || void 0 === AI ? void 0 : AI.frames) && void 0 !== LI ? LI : []).find((II => PI.test(II.filename)));
-                 if (II && (0, GI.o)(II.filename)) return null
+                 const VV = (null !== (GV = null === kV || void 0 === kV ? void 0 : kV.frames) && void 0 !== GV ? GV : []).find((VV => zV.test(VV.filename)));
+                 if (VV && (0, IV.k)(VV.filename)) return null
```

#### 2180. `bundles/bloxd.io/main.js` (Changed code · before: `L32286-L32288` → after: `L32366-L32368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32366-L32368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32366-L32368) · [Before (L32286-L32288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32286-L32288)

```diff
-               AI && (eI.longest_script_source_url = (0, WI.p)(AI));
-               XI && (eI.longest_script_invoker = (0, WI.j)(XI, aI));
-               KI && (eI.longest_script_source_function_name = (0, WI.g)(KI));
+               kV && (FV.longest_script_source_url = (0, pV.t)(kV));
+               iV && (FV.longest_script_invoker = (0, pV.n)(iV, lV));
+               fV && (FV.longest_script_source_function_name = (0, pV.j)(fV));
```

#### 2181. `bundles/bloxd.io/main.js` (Changed code · before: `L32290` → after: `L32370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32370) · [Before (L32290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32290)

```diff
-               "number" === typeof SI && Object.assign(eI, (0, sI.f)(SI, eI), RI(SI, eI));
+               "number" === typeof KV && Object.assign(FV, (0, cV.h)(KV, FV), nV(KV, FV));
```

#### 2182. `bundles/bloxd.io/main.js` (Changed code · before: `L32328-L32329` → after: `L32408-L32409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32408-L32409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32408-L32409) · [Before (L32328-L32329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32328-L32329)

```diff
-             return fL ??= eI.e(41).then((() => eI(10213))).then((II => II.initializeFaro({
-               url: (0, fI.isThroughDiscordProxy)() ? `https://${aI.b.discordDomain}/jotunn/r` : qI,
+             return yG ??= FV.e(41).then((() => FV(10472))).then((VV => VV.initializeFaro({
+               url: (0, yV.isThroughDiscordProxy)() ? `https://${lV.d.discordDomain}/jotunn/r` : xV,
```

#### 2183. `bundles/bloxd.io/main.js` (Changed code · before: `L32332-L32334` → after: `L32412-L32414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32412-L32414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32412-L32414) · [Before (L32332-L32334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32332-L32334)

```diff
-                 version: String(XI.b),
-                 release: String(XI.b),
-                 environment: (0, AI.c)() ? "preprod" : "prod"
+                 version: String(iV.e),
+                 release: String(iV.e),
+                 environment: (0, kV.i)() ? "preprod" : "prod"
```

#### 2184. `bundles/bloxd.io/main.js` (Changed code · before: `L32378` → after: `L32458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32458) · [Before (L32378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32378)

```diff
-                   aI = null !== (LI = (0, uI.peekVisitSessionId)()) && void 0 !== LI ? LI : null === XI || void 0 === XI ? void 0 : XI.id;
+                   lV = null !== (GV = (0, dV.peekVisitSessionId)()) && void 0 !== GV ? GV : null === iV || void 0 === iV ? void 0 : iV.id;
```

#### 2185. `bundles/bloxd.io/main.js` (Changed code · before: `L32403` → after: `L32483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32483) · [Before (L32403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32403)

```diff
-             LL && ((0, sI.j)(), xI(), function() {
+             GG && ((0, cV.k)(), SV(), function() {
```

#### 2186. `bundles/bloxd.io/main.js` (Changed code · before: `L32452` → after: `L32532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32532) · [Before (L32452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32452)

```diff
-                   ...(0, SI.e)(),
+                   ...(0, KV.c)(),
```

#### 2187. `bundles/bloxd.io/main.js` (Changed code · before: `L32456` → after: `L32536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32536) · [Before (L32456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32456)

```diff
-                   return II instanceof Error ? II : new Error("string" === typeof II ? II : String(II))
+                   return VV instanceof Error ? VV : new Error("string" === typeof VV ? VV : String(VV))
```

#### 2188. `bundles/bloxd.io/main.js` (Changed code · before: `L32458-L32460` → after: `L32538-L32540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32538-L32540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32538-L32540) · [Before (L32458-L32460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32458-L32460)

```diff
-                 XI = `${AI.name}: ${AI.message}`;
-               if ((0, GI.k)(XI)) return;
-               const aI = `${XI}|${JSON.stringify(eI)}`,
+                 iV = `${kV.name}: ${kV.message}`;
+               if ((0, IV.e)(iV)) return;
+               const lV = `${iV}|${JSON.stringify(FV)}`,
```

#### 2189. `bundles/bloxd.io/main.js` (Changed code · before: `L32477` → after: `L32557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32557) · [Before (L32477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32477)

```diff
-         }, , , , , , , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 2190. `bundles/bloxd.io/main.js` (Changed code · before: `L32479-L32485` → after: `L32559-L32565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32559-L32565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32559-L32565) · [Before (L32479-L32485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32479-L32485)

```diff
-             c: () => pI,
-             g: () => BI,
-             k: () => JI,
-             m: () => hI,
-             q: () => yI,
-             t: () => uI,
-             u: () => cI,
+             B: () => jV,
+             F: () => LV,
+             e: () => wV,
+             h: () => gV,
+             l: () => eV,
+             p: () => YV,
+             r: () => XV,
```

#### 2191. `bundles/bloxd.io/main.js` (Changed code · before: `L32489-L32492` → after: `L32569-L32572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32569-L32572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32569-L32572) · [Before (L32489-L32492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32489-L32492)

```diff
-           var AI, XI = eI(1597),
-             aI = eI(1603),
-             KI = eI(894),
-             SI = eI(1595);
+           var kV, iV = FV(1723),
+             lV = FV(1734),
+             fV = FV(940),
+             KV = FV(1717);
```

#### 2192. `bundles/bloxd.io/main.js` (Changed code · before: `L32508-L32509` → after: `L32588-L32589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32588-L32589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32588-L32589) · [Before (L32508-L32509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32508-L32509)

```diff
-             } = eI, fI = (0, XI.d)(AI);
-             return null === fI || LI >= fI.expMs || null !== KI && "string" !== typeof KI || null !== SI && !aI.d.includes(SI) ? null : {
+             } = FV, yV = (0, iV.c)(kV);
+             return null === yV || GV >= yV.expMs || null !== fV && "string" !== typeof fV || null !== KV && !lV.e.includes(KV) ? null : {
```

#### 2193. `bundles/bloxd.io/main.js` (Changed code · before: `L32515-L32516` → after: `L32595-L32596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32595-L32596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32595-L32596) · [Before (L32515-L32516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32515-L32516)

```diff
-           const uI = GI((0, SI.q)((0, SI.m)(), fI), Date.now()),
-             yI = null !== (AI = null === uI || void 0 === uI ? void 0 : uI.claim) && void 0 !== AI ? AI : null,
+           const dV = IV((0, KV.n)((0, KV.h)(), yV), Date.now()),
+             XV = null !== (kV = null === dV || void 0 === dV ? void 0 : dV.claim) && void 0 !== kV ? kV : null,
```

#### 2194. `bundles/bloxd.io/main.js` (Changed code · before: `L32520` → after: `L32600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32600) · [Before (L32520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32520)

```diff
-             const LI = (0, SI.m)();
+             const GV = (0, KV.h)();
```

#### 2195. `bundles/bloxd.io/main.js` (Changed code · before: `L32529` → after: `L32609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32609) · [Before (L32529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32529)

```diff
-             return GI((0, SI.q)((0, SI.m)(), fI), Date.now())
+             return IV((0, KV.n)((0, KV.h)(), yV), Date.now())
```

#### 2196. `bundles/bloxd.io/main.js` (Changed code · before: `L32543` → after: `L32623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32623) · [Before (L32543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32543)

```diff
-             return null !== (II = null === LI || void 0 === LI ? void 0 : LI.arm.renderer) && void 0 !== II ? II : null
+             return null !== (VV = null === GV || void 0 === GV ? void 0 : GV.arm.renderer) && void 0 !== VV ? VV : null
```

#### 2197. `bundles/bloxd.io/main.js` (Changed code · before: `L32549` → after: `L32629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32629) · [Before (L32549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32549)

```diff
-             return null !== (LI = null === eI || void 0 === eI ? void 0 : eI.arm.clientOptions[II]) && void 0 !== LI ? LI : null
+             return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.arm.clientOptions[VV]) && void 0 !== GV ? GV : null
```

#### 2198. `bundles/bloxd.io/main.js` (Changed code · before: `L32559` → after: `L32639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32639) · [Before (L32559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32559)

```diff
-               abTestName: KI.ec.diagRule,
+               abTestName: fV.ac.diagRule,
```

#### 2199. `bundles/bloxd.io/main.js` (Changed code · before: `L32562` → after: `L32642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32642) · [Before (L32562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32562)

```diff
-               abTestName: KI.ec.diagArm,
+               abTestName: fV.ac.diagArm,
```

#### 2200. `bundles/bloxd.io/main.js` (Changed code · before: `L32565` → after: `L32645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32645) · [Before (L32565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32565)

```diff
-               abTestName: KI.ec.diagClaim,
+               abTestName: fV.ac.diagClaim,
```

#### 2201. `bundles/bloxd.io/main.js` (Changed code · before: `L32569` → after: `L32649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32649) · [Before (L32569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32569)

```diff
-         }, , , (II, LI, eI) => {
+         }, , , , , , , , , (VV, GV, FV) => {
```

#### 2202. `bundles/bloxd.io/main.js` (Changed code · before: `L32572-L32576` → after: `L32653-L32657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32653-L32657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32653-L32657) · [Before (L32572-L32576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32572-L32576)

```diff
-             e: () => TI,
-             i: () => aI,
-             m: () => SI,
-             p: () => XI,
-             q: () => KI,
+             d: () => lV,
+             h: () => KV,
+             k: () => iV,
+             n: () => fV,
+             r: () => XV,
```

#### 2203. `bundles/bloxd.io/main.js` (Changed code · before: `L32578-L32579` → after: `L32659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32659) · [Before (L32578-L32579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32578-L32579)

```diff
-             v: () => uI,
-             y: () => GI
+             v: () => IV
```

#### 2204. `bundles/bloxd.io/main.js` (Changed code · before: `L32581` → after: `L32661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32661) · [Before (L32581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32581)

```diff
-           var AI = eI(728);
+           var kV = FV(479);
```

#### 2205. `bundles/bloxd.io/main.js` (Changed code · before: `L32586-L32587` → after: `L32666-L32667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32666-L32667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32666-L32667) · [Before (L32586-L32587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32586-L32587)

```diff
-             const [aI, fI] = null !== (LI = null === (eI = KI(XI, II)) || void 0 === eI ? void 0 : eI.split(":")) && void 0 !== LI ? LI : [];
-             return aI === String(AI.b) && void 0 !== fI ? fI : null
+             const [lV, yV] = null !== (GV = null === (FV = fV(iV, VV)) || void 0 === FV ? void 0 : FV.split(":")) && void 0 !== GV ? GV : [];
+             return lV === String(kV.e) && void 0 !== yV ? yV : null
```

#### 2206. `bundles/bloxd.io/main.js` (Changed code · before: `L32593` → after: `L32673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32673) · [Before (L32593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32593)

```diff
-               null === eI || void 0 === eI || eI.setItem(II, `${String(AI.b)}:${LI}`)
+               null === FV || void 0 === FV || FV.setItem(VV, `${String(kV.e)}:${GV}`)
```

#### 2207. `bundles/bloxd.io/main.js` (Changed code · before: `L32600` → after: `L32680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32680) · [Before (L32600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32600)

```diff
-               return null !== (eI = null === II || void 0 === II ? void 0 : II.getItem(LI)) && void 0 !== eI ? eI : null
+               return null !== (FV = null === VV || void 0 === VV ? void 0 : VV.getItem(GV)) && void 0 !== FV ? FV : null
```

#### 2208. `bundles/bloxd.io/main.js` (Changed code · before: `L32625` → after: `L32705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32705) · [Before (L32625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32625)

```diff
-             const aI = Number(null !== (XI = KI(II, LI)) && void 0 !== XI ? XI : NaN);
+             const lV = Number(null !== (iV = fV(VV, GV)) && void 0 !== iV ? iV : NaN);
```

#### 2209. `bundles/bloxd.io/main.js` (Changed code · before: `L32642` → after: `L32722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32722) · [Before (L32642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32642)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 2210. `bundles/bloxd.io/main.js` (Changed code · before: `L32644` → after: `L32724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32724) · [Before (L32644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32644)

```diff
-             d: () => yI
+             c: () => XV
```

#### 2211. `bundles/bloxd.io/main.js` (Changed code · before: `L32646-L32647` → after: `L32726-L32727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32726-L32727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32726-L32727) · [Before (L32646-L32647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32646-L32647)

```diff
-           var AI = eI(876),
-             XI = eI(1049);
+           var kV = FV(922),
+             iV = FV(1103);
```

#### 2212. `bundles/bloxd.io/main.js` (Changed code · before: `L32649-L32650` → after: `L32729-L32730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32729-L32730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32729-L32730) · [Before (L32649-L32650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32649-L32650)

```diff
-           (0, XI.g)(AI.n);
-           var KI = eI(1599);
+           (0, iV.i)(kV.n);
+           var fV = FV(1728);
```

#### 2213. `bundles/bloxd.io/main.js` (Changed code · before: `L32655` → after: `L32735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32735) · [Before (L32655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32655)

```diff
-             const LI = Object.keys(KI.g);
+             const GV = Object.keys(fV.f);
```

#### 2214. `bundles/bloxd.io/main.js` (Changed code · before: `L32659` → after: `L32739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32739) · [Before (L32659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32659)

```diff
-               const LI = II.oneOf(AI, KI.g[AI].values);
+               const GV = VV.oneOf(kV, fV.f[kV].values);
```

#### 2215. `bundles/bloxd.io/main.js` (Changed code · before: `L32668` → after: `L32748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32748) · [Before (L32668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32668)

```diff
-               armId: null !== LI && void 0 !== LI ? LI : II.string("armId", fI),
+               armId: null !== GV && void 0 !== GV ? GV : VV.string("armId", yV),
```

#### 2216. `bundles/bloxd.io/main.js` (Changed code · before: `L32670` → after: `L32750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32750) · [Before (L32670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32670)

```diff
-               topics: null !== (AI = II.list("topics", KI.n, KI.n.length, 0)) && void 0 !== AI ? AI : [],
+               topics: null !== (kV = VV.list("topics", fV.j, fV.j.length, 0)) && void 0 !== kV ? kV : [],
```

#### 2217. `bundles/bloxd.io/main.js` (Changed code · before: `L32672` → after: `L32752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32752) · [Before (L32672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32672)

```diff
-               renderer: II.oneOf("renderer", KI.p),
+               renderer: VV.oneOf("renderer", fV.m),
```

#### 2218. `bundles/bloxd.io/main.js` (Changed code · before: `L32679` → after: `L32759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32759) · [Before (L32679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32679)

```diff
-             if (!(0, XI.e)(II)) return null;
+             if (!(0, iV.g)(VV)) return null;
```

#### 2219. `bundles/bloxd.io/main.js` (Changed code · before: `L32684` → after: `L32764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32764) · [Before (L32684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32684)

```diff
-               claimId: AI.string("claimId", KI.c),
+               claimId: kV.string("claimId", fV.b),
```

#### 2220. `bundles/bloxd.io/main.js` (Changed code · before: `L32687` → after: `L32767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32767) · [Before (L32687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32687)

```diff
-               perClientLines: AI.whole("perClientLines", 1, KI.k),
+               perClientLines: kV.whole("perClientLines", 1, fV.g),
```

#### 2221. `bundles/bloxd.io/main.js` (Changed code · before: `L32693` → after: `L32773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32773) · [Before (L32693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32693)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , (VV, GV, FV) => {
```

#### 2222. `bundles/bloxd.io/main.js` (Changed code · before: `L32695` → after: `L32775-L32776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32775-L32776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32775-L32776) · [Before (L32695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32695)

```diff
-             c: () => SI,
+             b: () => KV,
+             f: () => lV,
```

#### 2223. `bundles/bloxd.io/main.js` (Changed code · before: `L32697-L32699` → after: `L32778-L32779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32778-L32779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32778-L32779) · [Before (L32697-L32699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32697-L32699)

```diff
-             k: () => KI,
-             n: () => AI,
-             p: () => XI
+             j: () => kV,
+             m: () => iV
```

#### 2224. `bundles/bloxd.io/main.js` (Changed code · before: `L32772` → after: `L32852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32852) · [Before (L32772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32772)

```diff
-         }, , , , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 2225. `bundles/bloxd.io/main.js` (Changed code · before: `L32774-L32775` → after: `L32854-L32855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32854-L32855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32854-L32855) · [Before (L32774-L32775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32774-L32775)

```diff
-             d: () => XI,
-             g: () => AI
+             e: () => iV,
+             f: () => kV
```

#### 2226. `bundles/bloxd.io/main.js` (Changed code · before: `L32779` → after: `L32859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32859) · [Before (L32779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32779)

```diff
-         }, , , , , , (II, LI, eI) => {
+         }, , , , , , , , (VV, GV, FV) => {
```

#### 2227. `bundles/bloxd.io/main.js` (Changed code · before: `L32782-L32786` → after: `L32864-L32866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32864-L32866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32864-L32866) · [Before (L32782-L32786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32782-L32786)

```diff
-             f: () => XI,
-             i: () => GI,
-             k: () => uI,
-             l: () => fI,
-             o: () => KI
+             e: () => dV,
+             g: () => yV,
+             k: () => fV
```

#### 2228. `bundles/bloxd.io/main.js` (Changed code · before: `L32810` → after: `L32890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32890) · [Before (L32810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32810)

```diff
-             c: () => AI
+             d: () => kV
```

#### 2229. `bundles/bloxd.io/main.js` (Changed code · before: `L32813` → after: `L32893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32893) · [Before (L32813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32813)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , , , (VV, GV, FV) => {
```

#### 2230. `bundles/bloxd.io/main.js` (Changed code · before: `L32815-L32816` → after: `L32895-L32896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32895-L32896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32895-L32896) · [Before (L32815-L32816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32815-L32816)

```diff
-             c: () => SI,
-             f: () => CI,
+             b: () => KV,
+             d: () => tV,
```

#### 2231. `bundles/bloxd.io/main.js` (Changed code · before: `L32819-L32820` → after: `L32899-L32901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32899-L32901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32899-L32901) · [Before (L32819-L32820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32819-L32820)

```diff
-             j: () => wI,
-             m: () => mI,
+             k: () => qV,
+             n: () => AV,
+             o: () => OV,
```

#### 2232. `bundles/bloxd.io/main.js` (Changed code · before: `L32822-L32823` → after: `L32903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32903) · [Before (L32822-L32823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32822-L32823)

```diff
-             u: () => zI,
-             w: () => fI
+             t: () => yV
```

#### 2233. `bundles/bloxd.io/main.js` (Changed code · before: `L32825-L32828` → after: `L32905-L32908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32905-L32908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32905-L32908) · [Before (L32825-L32828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32825-L32828)

```diff
-           var AI = eI(887),
-             XI = eI(1615),
-             aI = eI(791),
-             KI = eI(813);
+           var kV = FV(931),
+             iV = FV(1754),
+             lV = FV(838),
+             fV = FV(862);
```

#### 2234. `bundles/bloxd.io/main.js` (Changed code · before: `L32830-L32831` → after: `L32910-L32911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32910-L32911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32910-L32911) · [Before (L32830-L32831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32830-L32831)

```diff
-           const fI = aI.b.strip_defer_app_v1,
-             GI = (uI = (0, XI.o)("stripDefer"), yI = fI, TI = null !== KI.siteUsed && (0, AI.v)(KI.siteUsed), "on" === uI || "off" !== uI && TI && "after_strip" === yI);
+           const yV = lV.e.strip_defer_app_v1,
+             IV = (dV = (0, iV.n)("stripDefer"), XV = yV, MV = null !== fV.siteUsed && (0, kV.x)(fV.siteUsed), "on" === dV || "off" !== dV && MV && "after_strip" === XV);
```

#### 2235. `bundles/bloxd.io/main.js` (Changed code · before: `L32889` → after: `L32969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32969) · [Before (L32889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32889)

```diff
-         }, , (II, LI, eI) => {
+         }, , , , (VV, GV, FV) => {
```

#### 2236. `bundles/bloxd.io/main.js` (Changed code · before: `L32893-L32894` → after: `L32972-L32974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32972-L32974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32972-L32974) · [Before (L32893-L32894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32893-L32894)

```diff
-             D: () => NI,
-             F: () => dI,
+             C: () => JV,
+             G: () => OV,
+             b: () => EV,
```

#### 2237. `bundles/bloxd.io/main.js` (Changed code · before: `L32896-L32897` → after: `L32976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32976) · [Before (L32896-L32897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32896-L32897)

```diff
-             f: () => DI,
-             j: () => OI,
+             h: () => CV,
```

#### 2238. `bundles/bloxd.io/main.js` (Changed code · before: `L32900` → after: `L32980-L32981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32980-L32981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32980-L32981) · [Before (L32900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32900)

```diff
-             q: () => mI,
+             s: () => tV,
+             t: () => mV,
```

#### 2239. `bundles/bloxd.io/main.js` (Changed code · before: `L32905` → after: `L32985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L32985) · [Before (L32905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32905)

```diff
-           var AI = eI(728);
+           var kV = FV(479);
```

#### 2240. `bundles/bloxd.io/main.js` (Changed code · before: `L32935` → after: `L33015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33015) · [Before (L32935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32935)

```diff
-               return new URLSearchParams(null !== (II = window.sessionStorage.getItem(aI)) && void 0 !== II ? II : "")
+               return new URLSearchParams(null !== (VV = window.sessionStorage.getItem(lV)) && void 0 !== VV ? VV : "")
```

#### 2241. `bundles/bloxd.io/main.js` (Changed code · before: `L32951` → after: `L33031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33031) · [Before (L32951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32951)

```diff
-               my: BI(window.location.search)
+               tX: gV(window.location.search)
```

#### 2242. `bundles/bloxd.io/main.js` (Changed code · before: `L32964` → after: `L33044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33044) · [Before (L32964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32964)

```diff
-               my: LI.size > 0 ? hI() : new URLSearchParams
+               tX: GV.size > 0 ? YV() : new URLSearchParams
```

#### 2243. `bundles/bloxd.io/main.js` (Changed code · before: `L32977` → after: `L33057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33057) · [Before (L32977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32977)

```diff
-             }(II.on, II.my), GI = II.on, uI = II.my, GI.size > 0 ? (LI = GI, window.bloxdDebug = {
+             }(VV.on, VV.tX), IV = VV.on, dV = VV.tX, IV.size > 0 ? (GV = IV, window.bloxdDebug = {
```

#### 2244. `bundles/bloxd.io/main.js` (Changed code · before: `L32980` → after: `L33060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33060) · [Before (L32980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32980)

```diff
-             }, eI.e(38).then((() => eI(10224))).then((II => {
+             }, FV.e(38).then((() => FV(10476))).then((VV => {
```

#### 2245. `bundles/bloxd.io/main.js` (Changed code · before: `L32987` → after: `L33067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33067) · [Before (L32987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32987)

```diff
-             })), console.log(`[debug] topics on: ${[...LI].join(", ")} (version ${AI.b}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== yI && (GI = yI), GI
+             })), console.log(`[debug] topics on: ${[...GV].join(", ")} (version ${kV.e}). Run bloxdDebug.save() to download the log; open the page with ?debug=off to stop.`)) : null !== XV && (IV = XV), IV
```

#### 2246. `bundles/bloxd.io/main.js` (Changed code · before: `L32991` → after: `L33071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33071) · [Before (L32991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L32991)

```diff
-             null === GI ? yI = II : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
+             null === IV ? XV = VV : console.warn("A diag claim's debug topics came after the page read its topics, so they stay off")
```

#### 2247. `bundles/bloxd.io/main.js` (Changed code · before: `L33008` → after: `L33088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33088) · [Before (L33008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33008)

```diff
-             return null === GI ? "undefined" === typeof window ? null : pI().my.get(II) : null !== (LI = null === (eI = uI) || void 0 === eI ? void 0 : eI.get(II)) && void 0 !== LI ? LI : null
+             return null === IV ? "undefined" === typeof window ? null : wV().tX.get(VV) : null !== (GV = null === (FV = dV) || void 0 === FV ? void 0 : FV.get(VV)) && void 0 !== GV ? GV : null
```

#### 2248. `bundles/bloxd.io/main.js` (Changed code · before: `L33013` → after: `L33093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33093) · [Before (L33013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33013)

```diff
-             const AI = `[debug:${II}] ${LI}`;
+             const kV = `[debug:${VV}] ${GV}`;
```

#### 2249. `bundles/bloxd.io/main.js` (Changed code · before: `L33015` → after: `L33095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33095) · [Before (L33015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33015)

```diff
-             const XI = `${(new Date).toISOString()} ${AI}`;
+             const iV = `${(new Date).toISOString()} ${kV}`;
```

#### 2250. `bundles/bloxd.io/main.js` (Changed code · before: `L33044` → after: `L33124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33124) · [Before (L33044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33044)

```diff
-             return HI.length < SI ? HI : [...HI.slice(vI), ...HI.slice(0, vI)]
+             return LV.length < KV ? LV : [...LV.slice(jV), ...LV.slice(0, jV)]
```

#### 2251. `bundles/bloxd.io/main.js` (Changed code · before: `L33049` → after: `L33129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33129) · [Before (L33049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33049)

```diff
-             const eI = [`Bloxd debug log: ${[...zI()].join(",")}`, `version ${AI.b}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (II = null === (LI = JI) || void 0 === LI ? void 0 : LI()) && void 0 !== II ? II : ["device lines not loaded"]],
+             const FV = [`Bloxd debug log: ${[...oV()].join(",")}`, `version ${kV.e}`, `page ${window.location.href}`, `ua ${navigator.userAgent}`, ...null !== (VV = null === (GV = eV) || void 0 === GV ? void 0 : GV()) && void 0 !== VV ? VV : ["device lines not loaded"]],
```

#### 2252. `bundles/bloxd.io/main.js` (Changed code · before: `L33052` → after: `L33132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33132) · [Before (L33052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33052)

```diff
-                 return `\n== ${LI} ==\n${eI}`
+                 return `\n== ${GV} ==\n${FV}`
```

#### 2253. `bundles/bloxd.io/main.js` (Changed code · before: `L33069` → after: `L33149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33149) · [Before (L33069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33069)

```diff
-         }, , , , , , , , , (II, LI, eI) => {
+         }, , , , , , , (VV, GV, FV) => {
```

#### 2254. `bundles/bloxd.io/main.js` (Changed code · before: `L33072` → after: `L33152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33152) · [Before (L33072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33072)

```diff
-             return null !== (II = null === (LI = performance.getEntriesByType("navigation")[0]) || void 0 === LI ? void 0 : LI.activationStart) && void 0 !== II ? II : 0
+             return null !== (VV = null === (GV = performance.getEntriesByType("navigation")[0]) || void 0 === GV ? void 0 : GV.activationStart) && void 0 !== VV ? VV : 0
```

#### 2255. `bundles/bloxd.io/main.js` (Changed code · before: `L33080-L33082` → after: `L33160-L33162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33160-L33162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33160-L33162) · [Before (L33080-L33082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33080-L33082)

```diff
-             f: () => BI,
-             g: () => pI,
-             j: () => JI
+             h: () => gV,
+             j: () => wV,
+             k: () => eV
```

#### 2256. `bundles/bloxd.io/main.js` (Changed code · before: `L33084-L33086` → after: `L33164-L33166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33164-L33166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33164-L33166) · [Before (L33084-L33086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33084-L33086)

```diff
-           var AI = eI(1609),
-             XI = eI(1624);
-           const aI = [...AI.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
+           var kV = FV(1742),
+             iV = FV(1761);
+           const lV = [...kV.b, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "assets.bloxd.io", "3l … [truncated]
```

#### 2257. `bundles/bloxd.io/main.js` (Changed code · before: `L33101-L33103` → after: `L33181-L33183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33181-L33183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33181-L33183) · [Before (L33101-L33103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33101-L33103)

```diff
-             const GI = `.${XI}`,
-               uI = II => GI.includes(`.${II}`);
-             return aI.some(uI) || AI.f.some((II => eI.pathname.includes(II))) ? "ad" : KI.some(uI) ? "portal" : SI.some(uI) ? "analytics" : "other"
+             const IV = `.${iV}`,
+               dV = VV => IV.includes(`.${VV}`);
+             return lV.some(dV) || kV.c.some((VV => FV.pathname.includes(VV))) ? "ad" : fV.some(dV) ? "portal" : KV.some(dV) ? "analytics" : "other"
```

#### 2258. `bundles/bloxd.io/main.js` (Changed code · before: `L33107` → after: `L33187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33187) · [Before (L33107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33107)

```diff
-             return "finished" === II ? II : LI.responseEnd <= eI ? "finished" : "started"
+             return "finished" === VV ? VV : GV.responseEnd <= FV ? "finished" : "started"
```

#### 2259. `bundles/bloxd.io/main.js` (Changed code · before: `L33114-L33115` → after: `L33194-L33195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33194-L33195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33194-L33195) · [Before (L33114-L33115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33114-L33115)

```diff
-             const XI = null !== (eI = II.split(">").pop()) && void 0 !== eI ? eI : "",
-               aI = XI.startsWith("#") ? "" : null !== (AI = XI.split(".")[0]) && void 0 !== AI ? AI : "";
+             const iV = null !== (FV = VV.split(">").pop()) && void 0 !== FV ? FV : "",
+               lV = iV.startsWith("#") ? "" : null !== (kV = iV.split(".")[0]) && void 0 !== kV ? kV : "";
```

#### 2260. `bundles/bloxd.io/main.js` (Changed code · before: `L33180` → after: `L33260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33260) · [Before (L33180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33180)

```diff
-         }, , (II, LI, eI) => {
+         }, , , (VV, GV, FV) => {
```

#### 2261. `bundles/bloxd.io/main.js` (Changed code · before: `L33184` → after: `L33263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33263) · [Before (L33184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33184)

```diff
-             g: () => GI,
+             i: () => dV,
```

#### 2262. `bundles/bloxd.io/main.js` (Changed code · before: `L33187-L33188` → after: `L33266-L33268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33266-L33268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33266-L33268) · [Before (L33187-L33188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33187-L33188)

```diff
-             o: () => aI,
-             p: () => SI
+             p: () => fV,
+             r: () => lV,
+             t: () => KV
```

#### 2263. `bundles/bloxd.io/main.js` (Changed code · before: `L33215` → after: `L33295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33295) · [Before (L33215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33215)

```diff
-             return "data:" === LI.protocol ? "data:" : "blob:" === LI.protocol ? `blob:${LI.origin}` : `${LI.protocol}//${LI.host}${LI.pathname}`.slice(0, eI)
+             return "data:" === GV.protocol ? "data:" : "blob:" === GV.protocol ? `blob:${GV.origin}` : `${GV.protocol}//${GV.host}${GV.pathname}`.slice(0, FV)
```

#### 2264. `bundles/bloxd.io/main.js` (Changed code · before: `L33220` → after: `L33300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33300) · [Before (L33220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33220)

```diff
-             return "classic-script" === LI || "module-script" === LI ? SI(II, eI) : II.replace(/(\[src=)(.*)(\][^\]]*)$/, ((II, LI, eI, AI) => `${LI}${function(II){let LI;try{LI=new URL(II)}catch{return""}return""===LI.host?"":`
+             return "classic-script" === GV || "module-script" === GV ? KV(VV, FV) : VV.replace(/(\[src=)(.*)(\][^\]]*)$/, ((VV, GV, FV, kV) => `${GV}${function(VV){let GV;try{GV=new URL(VV)}catch{return""}return""===GV.host?"":`
```

#### 2265. `bundles/bloxd.io/main.js` (Changed code · before: `L33223` → after: `L33303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/main.js#L33303) · [Before (L33223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/main.js#L33223)

```diff
-                   } //${LI.host}`}(eI)}${AI}`)).slice(0,eI)}function GI(II){return II.slice(0,XI)}class uI{constructor(II,LI){this.client=II,this.send=LI,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(II){this.windowLo … [truncated]
+                   } //${GV.host}`}(FV)}${kV}`)).slice(0,FV)}function IV(VV){return VV.slice(0,iV)}class dV{constructor(VV,GV){this.client=VV,this.send=GV,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(VV){this.windowLo … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/141.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/141.css` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6)

#### 1. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L1-L123` → after: `L1-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L1-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L1-L101) · [Before (L1-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L1-L123)

```diff
- .StudioPage {
-   display: flex;
-   flex-direction: column;
-   gap: 1.5rem;
-   margin: 0 auto;
-   max-width: 100rem;
-   padding-bottom: 4rem
- }
- 
- .StudioPage .StudioPageHeader {
-   align-items: center;
-   display: flex;
-   flex-wrap: wrap;
-   gap: 1rem;
-   justify-content: space-between
- }
- ... (107 more removed lines; see GitHub link above)
+ @keyframes rainbowShimmer {
+   0% {
+     transform: translateX(0)
+   }
+ 
+   to {
+     transform: translateX(88.88889%)
+   }
+ }
+ 
+ @keyframes rainbowShimmerPosition {
+   to {
+     background-position: -200% 0
+   }
+ }
+ 
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L128-L137` → after: `L106-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L106-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L106-L133) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L128-L137)

```diff
-   isolation: isolate
- }
- 
- .SchematicImageContainer .SchematicImageError {
-   color: #d2d2d2;
-   opacity: .4
- }
- 
- .Table {
-   border-collapse: collapse;
+   background: #1d2540;
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: row;
+   height: 100vh;
+   height: 100dvh;
+   isolation: isolate;
+   position: relative;
+   width: 100vw;
+   width: 100dvw;
+   z-index: 1
+ }
+ 
+ .StudioLayout .StudioLayoutRight {
+   background: #222c4d;
+   display: flex;
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L141-L284` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L137) · [Before (L141-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L141-L284)

```diff
- @keyframes rainbowShimmer {
-   0% {
-     transform: translateX(0)
-   }
- 
-   to {
-     transform: translateX(88.88889%)
-   }
- }
- 
- @keyframes rainbowShimmerPosition {
-   to {
-     background-position: -200% 0
-   }
- }
- 
- ... (128 more removed lines; see GitHub link above)
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L287-L300` → after: `L140-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L140-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L140-L238) · [Before (L287-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L287-L300)

```diff
-   gap: .75rem
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail {
-   aspect-ratio: 3/2;
-   flex-shrink: 0;
-   height: 3rem;
-   overflow: hidden;
-   position: relative
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailImage {
-   height: 100%;
-   object-fit: cover;
+   flex-wrap: wrap;
+   font-size: 1.6rem;
+   gap: 1rem 2rem
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+   white-space: nowrap
+ }
+ 
+ @media(pointer:coarse) {
+   .StudioLayout .StudioLayoutRight .StudioTop .StudioNav .BackButton {
+     box-sizing: border-box;
+     min-height: 44px;
+     min-width: 44px
+   }
+ }
+ ... (83 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L304` → after: `L242-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L242-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L242-L249) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L304)

```diff
- .StudioTable .StudioTableGameCell .StudioTableThumbnail .StudioTableThumbnailCcu {
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioContent {
+   flex: 1 0;
+   overflow: auto;
+   padding: 2rem 2rem 0;
+   scrollbar-gutter: stable
+ }
+ 
+ .StudioLayout .StudioLayoutRight .StudioBottom .StudioCentredMessage {
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L306-L313` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L251-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L251-L254) · [Before (L306-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L306-L313)

```diff
-   background-color: rgba(29, 37, 64, .4);
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1rem;
-   font-size: max(.7rem, 9px);
-   gap: .3rem;
-   height: 1.7rem;
-   height: auto;
+   display: flex;
+   flex-direction: column;
+   font-size: 1.5rem;
+   gap: 1rem;
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/141.css` (Changed code · before: `L315-L325` → after: `L256-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-fae68a483cb91c8407c74c82d46f07f39ece56899ffdddc64a767c9fd71ee0a6) · [After (L256-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/141.css#L256-L262) · [Before (L315-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/141.css#L315-L325)

```diff
-   min-width: 2rem;
-   min-width: 0;
-   padding: .05rem .25rem;
-   position: absolute;
-   right: 0;
-   top: 0
- }
- 
- .StudioTable .StudioTableGameCell .StudioTableGameName {
-   font-weight: 800
- }
+   text-align: center;
+   width: 100%
+ }
+ 
+ .StudioLayout:has(.StudioLayoutLeft) .StudioLayoutRight {
+   padding-left: 0
+ }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/142.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/142.css` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c)

#### 1. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L36-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/142.css#L36-L44) · [Before (L36-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/142.css#L36-L92)

```diff
- .StudioLeaderboard .StudioLeaderboardBanner {
-   background-color: rgba(255, 185, 20, .12);
-   border-left: .2rem solid #ffb914;
-   display: flex;
-   flex-direction: column;
-   font-size: .9rem;
-   gap: .35rem;
-   padding: .75rem 1rem
- }
- 
- .StudioLeaderboard .StudioLeaderboardCategories,
- .StudioLeaderboard .StudioLeaderboardScopes {
-   display: flex;
-   flex-wrap: wrap;
-   gap: .5rem
- }
- ... (41 more removed lines; see GitHub link above)
+ .StudioGameList .StudioPageHeader .GoldButton .ButtonBody {
+   font-size: 1rem
+ }
+ 
+ .StudioGameList .StudioGameListStatusChip {
+   background-color: #394980;
+   color: #d2d2d2;
+   display: inline-block;
+   font-size: .85em;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/142.css` (Changed code · before: `L97-L122` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e629f8b3e5d3b922b53bf16688ce38202f586e46d8bdd47eb048832db9e619c) · [After (L50-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/142.css#L50-L57) · [Before (L97-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/142.css#L97-L122)

```diff
- .StudioLeaderboard .StudioLeaderboardPosition .StudioLeaderboardPositionItem {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 1.5rem;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   margin-right: .4rem;
-   vertical-align: -.35rem;
-   width: 1.5rem
- }
- 
- .StudioLeaderboard .StudioLeaderboardPosition.StudioLeaderboardTopPosition {
-   color: var(--studioTopRankColour)
- }
- 
- ... (10 more removed lines; see GitHub link above)
+ .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipPublished {
+   background-color: rgba(29, 208, 109, .15);
+   color: #1dd06d
+ }
+ 
+ .StudioGameList .StudioGameListStatusChip.StudioGameListStatusChipTakenDown {
+   background-color: hsla(0, 79%, 68%, .15);
+   color: #f39898
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/144.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/144.css` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005)

#### 1. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L1-L2` → after: `L1-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1-L6) · [Before (L1-L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L1-L2)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-   display: flex;
+ .Table {
+   border-collapse: collapse;
+   width: 100%
+ }
+ 
+ .MatchStat {
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L4-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L8-L64) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L4-L18)

```diff
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+   padding: .35rem .5rem
+ }
+ 
+ .MatchStat,
+ .MatchStat b {
+   align-items: center;
+   display: flex
+ }
+ 
+ .MatchStat b {
+   gap: .3rem
+ }
+ 
+ .MatchStat b.Gold {
+   color: #ffb914
+ }
+ ... (41 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L21` → after: `L67-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L67-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L67-L105) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L21)

```diff
-   max-width: 75vw;
+   font-size: 1.1rem;
+   max-height: 100%;
+   text-align: left;
+   width: min(58rem, 100%)
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader {
+   align-items: center;
+   background: #2e3a66;
+   display: flex;
+   gap: 1rem;
+   padding: .4rem .4rem .4rem .9rem
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardHeader h2 {
+   align-items: center;
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L23-L44` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L107-L249) · [Before (L23-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L23-L44)

```diff
-   width: 80rem
- }
- 
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
-     max-width: none;
-     width: 100%
-   }
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.CreateCustomLobbySuccess .CreateCustomLobbyBody {
-   overflow: hidden
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay {
-   align-items: center;
- ... (6 more removed lines; see GitHub link above)
+   overflow-y: auto;
+   scrollbar-color: #3c4b68 #1d2540;
+   scrollbar-width: thin
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar {
+   height: 6px;
+   width: 6px
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-track {
+   background-color: #1d2540
+ }
+ 
+ .MatchBoardOverlay .MatchBoard .MatchBoardColumns::-webkit-scrollbar-thumb {
+   background-color: #3c4b68;
+ ... (127 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L47` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L252) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L47)

```diff
-   padding: 2rem 0;
+   pointer-events: none;
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L49-L93` → after: `L254-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L254-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L254-L458) · [Before (L49-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L49-L93)

```diff
-   top: 0;
-   width: 100%;
-   z-index: 10
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
-   align-items: center;
-   animation-delay: .2s;
-   background-color: rgba(179, 130, 14, .2);
-   color: #ffb914;
-   display: flex;
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
- ... (29 more removed lines; see GitHub link above)
+   right: 0;
+   top: .6rem;
+   z-index: 6
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus {
+   align-items: center;
+   color: #fff;
+   display: flex;
+   flex-direction: column;
+   font-weight: 800;
+   gap: .35rem;
+   max-width: 60vw
+ }
+ 
+ .LobbyStatusContainer .LobbyStatus .LobbyCountdown,
+ ... (189 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L95-L223` → after: `L460-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L460-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L460-L469) · [Before (L95-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L95-L223)

```diff
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
-   background-color: #1d2540
- }
- 
- ... (113 more removed lines; see GitHub link above)
+   padding: .2em .6em .2em .4em
+ }
+ 
+ .ShopHyperOffer.Compact .ShopHyperOfferLogo {
+   height: 1.3em;
+   width: 1.3em
+ }
+ 
+ .ShopHyperOffer.Compact .ShopHyperOfferTitle {
+   font-size: 1em;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L225-L278` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L471-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L471-L472) · [Before (L225-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L225-L278)

```diff
-   padding: 0 1rem
- }
- 
- .CustomLobbyDescription {
-   width: 100%
- }
- 
- .CustomLobbyDescription .TextInput {
-   flex-grow: 1
- }
- 
- .WorldGamemode .Dropdown-placeholder {
-   width: 12rem
- }
- 
- .SchematicListTitle {
- ... (38 more removed lines; see GitHub link above)
+   text-overflow: ellipsis;
+   white-space: nowrap
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L357-L358` → after: `L551-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L551-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L551-L674) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L357-L358)

```diff
- .TexturePackList {
-   grid-gap: 10px;
+ .MapVoteStrip .MapVoteCards[hidden] {
+   display: none
+ }
+ 
+ .MapVoteStrip .MapAddPrice {
+   font-feature-settings: "tnum";
+   align-items: center;
+   display: inline-flex;
+   flex-shrink: 0;
+   font-variant-numeric: tabular-nums;
+   font-weight: 800;
+   gap: .25em
+ }
+ 
+ .MapVoteStrip .MapAddPrice .PremiumCurrencyIcon {
+   height: 1.1em;
+ ... (108 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L360-L366` → after: `L676-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L676-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L676-L829) · [Before (L360-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L360-L366)

```diff
-   gap: 10px;
-   grid-template-columns: repeat(3, 1fr)
- }
- 
- .TexturePackList .TexturePack {
-   --boxEdgeWidth: 2px;
-   aspect-ratio: 3/2;
+   gap: .4em;
+   grid-template-columns: repeat(auto-fill, minmax(8.5em, 1fr));
+   max-height: min(18em, 60cqh);
+   overflow-y: auto;
+   overscroll-behavior: contain;
+   padding: 0 .5em .5em
+ }
+ 
+ .MapVoteStrip .MapAddPicker .MapAddPickerMap {
+   box-sizing: content-box;
+   cursor: pointer;
+   display: flex;
+   flex-direction: column;
+   min-width: 0;
+   overflow: hidden;
+   text-align: left
+ ... (138 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L373-L399` → after: `L1205-L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1205-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1205-L1212) · [Before (L373-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L373-L399)

```diff
- @media(hover:hover) {
-   .TexturePackList .TexturePack:hover {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
-   }
- }
- 
- .TexturePackList .TexturePack.pad-focused {
-   --boxEdgeColour: rgba(255, 185, 20, .5)
- }
- 
- @media(hover:none) {
-   .TexturePackList .TexturePack:active {
-     --boxEdgeColour: rgba(255, 185, 20, .5)
-   }
- }
- 
- ... (11 more removed lines; see GitHub link above)
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage .SchematicImageContainer {
+   inset: 0;
+   position: absolute;
+   z-index: auto
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardImage img {
+   display: block;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L404-L414` → after: `L1316-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1316-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1316-L1420) · [Before (L404-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L404-L414)

```diff
-   width: 100%
- }
- 
- .TexturePackList .TexturePack .TexturePackName {
-   align-items: center;
-   background-color: rgba(0, 0, 0, .4);
-   display: flex;
-   font-size: 1.4rem;
-   font-weight: 700;
-   height: 100%;
-   justify-content: center;
+   transition: width .3s
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter {
+   align-items: center;
+   display: flex;
+   gap: .4em;
+   min-height: 1.6em;
+   padding: .25em .5em .35em
+ }
+ 
+ .MapVoteStrip .MapVoteCard .MapVoteCardFooter .MapVoteCardHeads {
+   display: flex;
+   font-size: .9em;
+   gap: .15em;
+   min-width: 0
+ ... (89 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L417-L505` → after: `L1455-L1475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1455-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1455-L1475) · [Before (L417-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L417-L505)

```diff
-   text-align: center;
-   top: 0;
-   white-space: pre-line;
-   width: 100%
- }
- 
- .TexturePackList .TexturePack .TexturePackAuthor {
-   bottom: .2rem;
-   font-size: 1rem;
-   opacity: .6;
-   position: absolute;
-   right: .5rem
- }
- 
- .CustomTexturePackContainer {
-   border: 1px solid #ffb914;
- ... (73 more removed lines; see GitHub link above)
+   transform: rotate(-90deg)
+ }
+ 
+ .MatchCountdownRing circle {
+   fill: none;
+   stroke-width: 4
+ }
+ 
+ .MatchCountdownRing .MatchCountdownRingTrack {
+   fill: #171d33;
+   stroke: hsla(0, 0%, 96%, .1)
+ }
+ 
+ .MatchCountdownRing .MatchCountdownRingFill {
+   stroke: #fff;
+   transition: stroke-dashoffset 1s linear
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L607-L610` → after: `L1577-L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1577-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1577-L1596) · [Before (L607-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L607-L610)

```diff
- .BloxdForm.GamemodeForm .SectionBody,
- .BloxdForm.MapTypeForm .SectionBody {
-   grid-gap: .5rem;
-   align-items: stretch;
+ .MatchDeathCard {
+   --team: #f39898;
+   --cardWidth: 36rem;
+   display: flex;
+   flex-direction: column;
+   font-size: 1rem;
+   gap: .6rem;
+   text-align: left;
+   width: min(var(--cardWidth), 90vw)
+ }
+ 
+ @media(min-width:926px) {
+   .MatchDeathCard {
+     width: clamp(22rem, 100vw - 2*(300px + 2rem) - 2rem - 8px, var(--cardWidth))
+   }
+ }
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/144.css` (Changed code · before: `L612-L724` → after: `L1598-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005R1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cb4bfa605293ce707addf8cf6e24783345910dc43e77629f0acd5b3401653005) · [After (L1598-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/144.css#L1598-L1656) · [Before (L612-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/144.css#L612-L724)

```diff
-   gap: .5rem;
-   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
- }
- 
- .BloxdForm.GamemodeForm .SectionBody .MapType,
- .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
- .BloxdForm.MapTypeForm .SectionBody .MapType,
- .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
-   background: none;
-   border: 3px solid transparent;
-   box-sizing: content-box;
-   color: inherit;
-   cursor: pointer;
-   font: inherit;
-   letter-spacing: inherit;
-   line-height: inherit;
- ... (97 more removed lines; see GitHub link above)
+   gap: .9em;
+   grid-template-columns: auto minmax(0, 1fr) auto;
+   padding: .7em .9em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing {
+   height: 4.4em;
+   width: 4.4em
+ }
+ 
+ .MatchDeathCard .MatchDeathKiller .MatchCountdownRing b {
+   font-size: 1.8em
+ }
+ 
+ .MatchDeathCard .MatchDeathHead {
+   display: grid;
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/145.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/145.css` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e)

#### 1. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L349` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/145.css#L621-L623) · [Before (L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/145.css#L349)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer {
+ .BloxdForm.GamemodeForm .SectionBody,
+ .BloxdForm.MapTypeForm .SectionBody {
+   grid-gap: .5rem;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L351-L364` → after: `L625-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L625-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/145.css#L625-L693) · [Before (L351-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/145.css#L351-L364)

```diff
-   display: flex;
-   flex-direction: column
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload {
-   align-items: center;
-   border: 3px solid #2e3a66;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   gap: 1rem;
-   height: 10rem;
+   display: grid;
+   gap: .5rem;
+   grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr))
+ }
+ 
+ .BloxdForm.GamemodeForm .SectionBody .MapType,
+ .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+ .BloxdForm.MapTypeForm .SectionBody .MapType,
+ .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+   background: none;
+   border: 3px solid transparent;
+   box-sizing: content-box;
+   color: inherit;
+   cursor: pointer;
+   font: inherit;
+   letter-spacing: inherit;
+ ... (53 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/145.css` (Changed code · before: `L366-L544` → after: `L695-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608eR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-2d8eda9266c1b266e24175d4cda2db3cec419519e4659e09948fa0f27e63608e) · [After (L695-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/145.css#L695-L738) · [Before (L366-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/145.css#L366-L544)

```diff
-   padding: 2rem 1rem
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon {
-   font-size: 3rem;
-   opacity: .4;
-   text-shadow: 0 0 0 #000;
-   transition: color .2s, opacity .3s
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active {
-   color: #5899f1;
-   opacity: 1
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicUploadContainer .SchematicUpload .SchematicUploadIcon.Active.TooBig {
- ... (163 more removed lines; see GitHub link above)
+   padding: 1rem;
+   position: relative;
+   transition: border-color .2s
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ 
+   .BloxdForm.GamemodeForm .SectionBody .MapType,
+   .BloxdForm.GamemodeForm .SectionBody .WorldGamemode,
+   .BloxdForm.MapTypeForm .SectionBody .MapType,
+   .BloxdForm.MapTypeForm .SectionBody .WorldGamemode {
+     font-size: 1.25rem;
+     padding: .5rem
+   }
+ }
+ 
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/147.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/147.css` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a)

#### 1. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1-L150` → after: `L1-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L1-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L1-L8) · [Before (L1-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L1-L150)

```diff
- .SchematicPage {
-   box-sizing: border-box;
-   display: flex;
-   flex-direction: column;
-   position: relative;
-   width: 100%
- }
- 
- .SchematicPage>* {
-   flex-shrink: 0
- }
- 
- .SchematicPage.SchematicPagePopupVariant {
-   height: 70rem;
-   overflow-x: hidden;
-   overflow-y: auto
- ... (134 more removed lines; see GitHub link above)
+ .MemberCoresPage {
+   animation-duration: .3s;
+   animation-duration: .2s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   display: flex;
+   flex-direction: column;
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L152-L170` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L10-L17) · [Before (L152-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L152-L170)

```diff
-   padding: .5rem;
-   position: relative
- }
- 
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay {
-   align-items: center;
-   background-color: transparent;
-   bottom: 0;
-   display: flex;
-   flex-direction: column;
- ... (3 more removed lines; see GitHub link above)
+   isolation: isolate;
+   min-height: 100%
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBackground {
+   background-color: #1d2540;
+   inset: 0;
+   overflow: hidden;
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L173-L217` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L20-L26) · [Before (L173-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L173-L217)

```diff
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
- }
- 
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
- }
- ... (29 more removed lines; see GitHub link above)
+   z-index: -1
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBackground .MemberCoresPageBackgroundTexture {
+   -ms-interpolation-mode: nearest-neighbor;
+   background-position: 50%;
+   background-size: 8rem;
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L367` → after: `L32-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L32-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L32-L75) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L367)

```diff
-   object-fit: contain;
+   inset: 0;
+   position: absolute
+ }
+ 
+ .MemberCoresPage .MemberCoresPageHeader {
+   align-items: center;
+   display: flex;
+   padding: .6rem .75rem
+ }
+ 
+ .MemberCoresPage .MemberCoresPageHeader .BackButton {
+   font-size: 1.5rem;
+   padding-left: .3rem;
+   position: relative
+ }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L371-L375` → after: `L79-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L79-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L79-L301) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L371-L375)

```diff
- .PluginCard .PluginCardBody {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .15rem;
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoresPage .MemberCoresButton.MemberCoresReturnToJoin {
+     max-width: none
+   }
+ }
+ 
+ .MemberCoresPage .MemberCoresButton.MemberCoresReturnToJoin .ButtonBody {
+   white-space: normal
+ }
+ 
+ .MemberCoresPage .MemberCoresPageBody {
+   box-sizing: border-box;
+   display: flex;
+   flex-direction: column;
+   gap: 1.5rem;
+   padding: 0 1.5rem 2rem;
+ ... (207 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L377-L389` → after: `L303-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L303-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L303-L432) · [Before (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L377-L389)

```diff
-   text-align: left
- }
- 
- .PluginCard .PluginCardTitle {
-   color: #f6f6f6;
-   font-size: 1.2rem;
-   font-weight: 700;
-   overflow-x: hidden;
-   text-overflow: ellipsis;
-   white-space: nowrap
- }
- 
- .PluginCard .PluginCardDescription {
+   overflow-wrap: anywhere;
+   padding: .6rem .2rem;
+   text-align: center
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanCount {
+   color: #ffb914;
+   font-size: max(2.2rem, 20px)
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanPrice {
+   color: #d2d2d2;
+   font-size: max(1rem, 11px)
+ }
+ 
+ .MemberCoresPage .MemberCoresSection .MemberCorePlans .MemberCorePlan .MemberCorePlanPrice .LabelKeepingPriceWholePrice {
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L392` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L435) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L392)

```diff
-   color: #d2d2d2;
+   color: #f6f6f6;
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L394` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L437-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L437-L439) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L394)

```diff
-   font-size: .75rem;
+   font-size: 1.4rem;
+   font-weight: 800;
+   overflow-wrap: anywhere;
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L402` → after: `L447-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L447-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L447-L489) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L402)

```diff
- .PluginCard .PluginCardToggleLabel {
+ @keyframes memberCoresGameTileLit {
+   0% {
+     opacity: .55
+   }
+ }
+ 
+ .StorePortrait .MemberCoresGameTiles {
+   gap: .8rem;
+   grid-template-columns: repeat(2, minmax(0, 1fr))
+ }
+ 
+ .StorePortrait .MemberCoresGameTiles .MemberCoresGameTileName {
+   font-size: 1.2rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L406-L420` → after: `L492-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L492-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L492-L502) · [Before (L406-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L406-L420)

```diff
-   font-weight: 700
- }
- 
- .PluginCard.PluginCardEnabled {
-   --boxBackground: rgba(255, 185, 20, .2);
-   --boxEdgeColour: #ffb914
- }
- 
- .PluginCard.PluginCardEnabled .PluginCardToggleLabel {
-   color: #ffb914
- }
- 
- .SchematicPage .ManageWarningBanner {
-   background-color: rgba(255, 185, 20, .15);
-   border: 1px solid #ffb914;
+   font-weight: 700;
+   margin: 1rem 0 0
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSubtitle.Hidden {
+   display: none
+ }
+ 
+ .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicPopup .SchematicPopupSchematicListContainer {
+   --boxEdgeColour: #2e3a66;
+   border-width: 2px;
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L422-L425` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L504-L505) · [Before (L422-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L422-L425)

```diff
-   color: #ffce5b;
-   font-size: .95rem;
-   font-weight: 600;
-   padding: .6rem .9rem;
+   overflow-y: auto;
+   padding: .5rem;
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L429-L754` → after: `L509-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L509-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L509-L512) · [Before (L429-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L429-L754)

```diff
- .SchematicPage .ManageSettingsGrid {
-   grid-gap: 1rem;
-   align-items: start;
-   box-sizing: border-box;
-   display: grid;
-   gap: 1rem;
-   grid-template-columns: repeat(2, 1fr);
-   width: 100%
- }
- 
- @media(max-width:60rem) {
-   .SchematicPage .ManageSettingsGrid {
-     grid-template-columns: 1fr
-   }
- }
- 
- ... (310 more removed lines; see GitHub link above)
+ .SchematicImageContainer {
+   align-items: center;
+   display: flex;
+   font-size: 2rem;
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L969-L1295` → after: `L536-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L536-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L536-L544) · [Before (L969-L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L969-L1295)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput {
-   border: 2px solid transparent;
-   box-sizing: border-box;
-   font-size: 1.5rem;
-   font-weight: 700;
-   margin-top: 1rem;
-   padding: .25rem .75rem;
-   text-align: center;
-   width: 100%
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.SchematicThumbnailPopup .ThumbnailUploadContainer .ThumbnailUploadNameInput.ValidationError {
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   border-color: #e94646
- }
- ... (311 more removed lines; see GitHub link above)
+ .SchematicImageContainer .SchematicImage.SchematicImageFadeIn {
+   animation-duration: .3s;
+   animation-fill-mode: backwards;
+   animation-iteration-count: 1;
+   animation-name: fadeIn;
+   isolation: isolate
+ }
+ 
+ .SchematicImageContainer .SchematicImageError {
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1297-L1303` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L546) · [Before (L1297-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L1297-L1303)

```diff
-   font-size: 1rem;
-   text-align: center
- }
- 
- .MiddleScreenPopupBackground .MiddleScreenPopup.ThumbnailDeleteConfirmPopup .ThumbnailDeleteConfirm .ThumbnailDeleteConfirmButtons {
-   display: flex;
-   gap: .75rem
+   opacity: .4
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1405-L1413` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L648-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L648-L667) · [Before (L1405-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L1405-L1413)

```diff
- .SchematicPage .TexturePackSection .TexturePackList {
-   grid-gap: .6rem;
-   display: grid;
-   gap: .6rem;
-   grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr))
- }
- 
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack {
-   height: auto;
+ .MemberCoreDelegation {
+   align-items: center;
+   background-color: #394980;
+   border: 2px solid #101010;
+   display: flex;
+   gap: 1.2rem;
+   padding: 1rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation {
+     flex-wrap: wrap
+   }
+ }
+ 
+ .MemberCoreDelegation.MemberCoreDelegationCompact {
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1417-L1428` → after: `L671-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L671-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L671-L716) · [Before (L1417-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L1417-L1428)

```diff
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackName {
-   font-size: .95rem
- }
- 
- .SchematicPage .TexturePackSection .TexturePackList .TexturePack .TexturePackAuthor {
-   display: none
- }
- 
- .LabeledInput.GameCategory .GameCategoryOptions {
-   align-items: center;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
+ .MemberCoreDelegation .MemberCoreDelegationImage {
+   aspect-ratio: 16/9;
+   background-color: #2e3a66;
+   flex-shrink: 0;
+   overflow: hidden;
+   position: relative;
+   width: 8rem
+ }
+ 
+ @media(pointer:coarse)and (orientation:landscape)and (max-height:500px) {
+   .MemberCoreDelegation .MemberCoreDelegationImage {
+     width: max(8rem, 78.2222222222px)
+   }
+ }
+ 
+ @media(pointer:coarse)and (orientation:portrait)and (max-width:600px) {
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/147.css` (Changed code · before: `L1431-L1438` → after: `L719-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012aR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ec836dc5fcae92ca5c9e42b3e62596577875dc2c45d623de954f29d3ca17012a) · [After (L719-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/147.css#L719-L752) · [Before (L1431-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/147.css#L1431-L1438)

```diff
-   gap: .4rem;
-   max-width: 32rem;
-   padding: .4rem
- }
- 
- .LabeledInput.GameCategory .GameCategoryOptions .SecondaryButton {
-   font-size: 1.1rem
- }
+   gap: .6rem
+ }
+ 
+ @media(orientation:portrait)and (max-width:600px) {
+   .MemberCoreDelegation .MemberCoreDelegationActions {
+     width: 100%
+   }
+ }
+ 
+ .MemberCoreDelegation .MemberCoreDelegationActions .MemberCoreDelegationButton {
+   align-items: center;
+   display: flex;
+   font-size: max(1rem, 12px);
+   justify-content: center
+ }
+ 
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/css/148.css` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/css/148.css` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717)

#### 1. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L1` → after: `L1-L11233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L1-L11233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L1-L11233) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L1)

```diff
- .BloxdForm .SectionTitle {
+ .BottomScreenMessage {
+   font-size: 2rem;
+   font-weight: 600;
+   position: relative
+ }
+ 
+ .BottomScreenMessage.Error {
+   color: #ff9d87
+ }
+ 
+ .BottomScreenMessage.Success {
+   color: #87ff9d
+ }
+ 
+ .BottomScreenMessage.Warning {
+   color: #ffff87
+ ... (11217 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L4-L5` → after: `L11236-L11725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11236-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11236-L11725) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L4-L5)

```diff
-   padding-bottom: .5rem;
-   text-align: left
+   font-variant-numeric: tabular-nums;
+   font-weight: 700;
+   min-width: 2.5rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerControls .ReplayViewerTickLabel {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-size: .75rem;
+   font-variant-numeric: tabular-nums;
+   font-weight: 700
+ }
+ 
+ .ReplayViewerOverlay .ReplayViewerBar .ReplayViewerEmptyState {
+   color: #adadad;
+ ... (474 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L8-L9` → after: `L11728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11728) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L8-L9)

```diff
- .BloxdForm .SectionBody {
-   --boxEdgeColour: #2e3a66;
+ .ReplayViewerActionButton .ButtonBody {
```

#### 4. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L13` → after: `L11731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11731) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L13)

```diff
-   flex-wrap: wrap;
+   flex-direction: row;
```

#### 5. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L15-L16` → after: `L11733-L11737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11733-L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11733-L11737) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L15-L16)

```diff
-   padding: .5rem;
-   position: relative
+   justify-content: space-between;
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal;
+   width: 100%
```

#### 6. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L19-L22` → after: `L11740-L11751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11740-L11751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11740-L11751) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L19-L22)

```diff
- .BloxdForm .SectionBody.SectionBodyHasWarning {
-   --boxEdgeColour: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0
+ .ReplayViewerActionButton .KeyboardButtonRepresentation {
+   font-size: .65rem
+ }
+ 
+ .ReplayViewerActionButton span {
+   flex-grow: 1;
+   font-size: .85rem;
+   text-align: center
+ }
+ 
+ .ReplayViewerMediaButton {
+   padding: .5rem
```

#### 7. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L25` → after: `L11754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11754) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L25)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay {
+ .ReplayViewerMediaButton .ButtonBody {
```

#### 8. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L33-L39` → after: `L11760-L11762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11760-L11762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11760-L11762) · [Before (L33-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L33-L39)

```diff
-   left: 0;
-   pointer-events: none;
-   position: absolute;
-   right: 0;
-   top: 0;
-   transition: background-color .2s;
-   z-index: 2
+   overflow: visible;
+   text-overflow: unset;
+   white-space: normal
```

#### 9. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L42-L45` → after: `L11765-L11766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11765-L11766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11765-L11766) · [Before (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L42-L45)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayLoading,
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton .KeyboardButtonRepresentation {
+   font-size: .5rem
```

#### 10. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L48-L50` → after: `L11769-L11770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11769-L11770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11769-L11770) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L48-L50)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlaySuccess .svg-inline--fa {
-   color: #ffb914;
-   font-size: 3rem
+ .ReplayViewerMediaButton svg {
+   font-size: 1.75rem
```

#### 11. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L53-L55` → after: `L11773-L11776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11773-L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11773-L11776) · [Before (L53-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L53-L55)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError {
-   background-color: rgba(0, 0, 0, .75);
-   pointer-events: all
+ .ReplayViewerMediaButton.Compact {
+   font-size: 1.5rem;
+   line-height: .75;
+   padding: .5rem .5rem .75rem
```

#### 12. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L58-L60` → after: `L11779-L11781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11779-L11781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11779-L11781) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L58-L60)

```diff
- .BloxdForm .SectionBody .SectionBodyOverlay.SectionBodyOverlayError .svg-inline--fa {
-   color: #f39898;
-   font-size: 3rem
+ .ReplayViewerMediaButton.Compact .ButtonBody {
+   gap: .75rem;
+   overflow-y: hidden
```

#### 13. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L63-L70` → after: `L11784-L11786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11784-L11786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11784-L11786) · [Before (L63-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L63-L70)

```diff
- .BloxdForm .SectionBodyWarning {
-   background-color: #ffb914;
-   border-bottom-left-radius: 0;
-   border-bottom-right-radius: 0;
-   color: #000;
-   font-size: 1rem;
-   padding: .5rem 0 .5rem .5rem;
-   text-shadow: none
+ .ReplayViewerMediaButton.Compact .KeyboardButtonRepresentation {
+   font-size: .75rem;
+   line-height: 1.2
```

#### 14. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L73-L77` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11789-L11790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11789-L11790) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L73-L77)

```diff
- .LabeledInput {
-   align-items: stretch;
-   display: flex;
-   min-height: 3rem;
-   transition: filter .2s
+ .ReplayViewerCompactButton {
+   font-size: .8rem
```

#### 15. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L80-L82` → after: `L11793-L11801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11793-L11801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11793-L11801) · [Before (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L80-L82)

```diff
- .LabeledInput.DisabledLabelInput {
-   filter: brightness(.6);
-   pointer-events: none
+ .ReplayViewerPopover {
+   --boxBackground: rgba(23, 29, 51, .97);
+   color: #f6f6f6;
+   padding: 12px;
+   pointer-events: auto;
+   position: fixed;
+   transform: translate(-50%, -100%);
+   visibility: hidden;
+   z-index: 15
```

#### 16. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L85-L86` → after: `L11804-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11804-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11804-L11805) · [Before (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L85-L86)

```diff
- .LabeledInput.DisabledLabelInput .rc-checkbox-disabled {
-   filter: none
+ .ReplayViewerPopover.Positioned {
+   visibility: visible
```

#### 17. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L89-L91` → after: `L11808-L11809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11808-L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11808-L11809) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L89-L91)

```diff
- .LabeledInput .LabeledInputTooltip {
-   font-size: 1.2rem;
-   max-width: 25rem
+ .ReplayViewerPopover.Below {
+   transform: translate(-50%)
```

#### 18. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L94-L104` → after: `L11812-L11813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11812-L11813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11812-L11813) · [Before (L94-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L94-L104)

```diff
- .LabeledInput .Label {
-   align-items: center;
-   border-bottom-right-radius: 0;
-   border-right: none;
-   border-top-right-radius: 0;
-   color: #d2d2d2;
-   display: flex;
-   font-size: 1.2rem;
-   gap: .4rem;
-   justify-content: center;
-   padding: .2rem .5rem
+ .ReplayViewerPopover.ReplayKeyframePopover {
+   width: min(360px, 100vw - 24px)
```

#### 19. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L107-L109` → after: `L11816-L11821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11816-L11821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11816-L11821) · [Before (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L107-L109)

```diff
- .LabeledInput .Label.ClickableLabel {
-   cursor: pointer;
-   position: relative
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverHeader {
+   align-items: baseline;
+   display: flex;
+   gap: 12px;
+   justify-content: space-between;
+   margin-bottom: 10px
```

#### 20. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L112-L117` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11824-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11824-L11827) · [Before (L112-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L112-L117)

```diff
- @media(pointer:coarse) {
-   .LabeledInput .Label.ClickableLabel:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
```

#### 21. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L120-L128` → after: `L11830-L11832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11830-L11832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11830-L11832) · [Before (L120-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L120-L128)

```diff
- .LabeledInput .TextInput,
- .LabeledInput input[type=number] {
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   font-size: 1.2rem;
-   padding: .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverTick {
+   color: #adadad;
+   font-size: 12px
```

#### 22. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L131-L132` → after: `L11835-L11839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11835-L11839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11835-L11839) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L131-L132)

```diff
- .LabeledInput input[type=number] {
-   width: 7rem
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 {
+   display: flex;
+   flex-direction: column;
+   gap: 6px;
+   margin-bottom: 10px
```

#### 23. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L135-L145` → after: `L11842-L11847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11842-L11847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11842-L11847) · [Before (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L135-L145)

```diff
- .LabeledInput .BloxdDropdownControl {
-   align-items: center;
-   background-color: #2e3a66;
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   box-shadow: none;
-   display: flex;
-   font-size: 1.2rem;
-   height: 100%;
-   padding: 0 2rem 0 .5rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Label {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 24. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L148-L150` → after: `L11850-L11853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11850-L11853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11850-L11853) · [Before (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L148-L150)

```diff
- .LabeledInput .Dropdown-option {
-   font-size: 1.2rem;
-   text-align: left
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs {
+   display: flex;
+   flex-direction: column;
+   gap: 6px
```

#### 25. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L153` → after: `L11856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11856) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L153)

```diff
- .LabeledInput .OtherInput {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis {
```

#### 26. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L155-L157` → after: `L11858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11858) · [Before (L155-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L155-L157)

```diff
-   border-bottom-left-radius: 0;
-   border-top-left-radius: 0;
-   cursor: pointer;
+   color: #949494;
```

#### 27. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L159-L160` → after: `L11860-L11862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11860-L11862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11860-L11862) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L159-L160)

```diff
-   justify-content: center;
-   padding: 0 1rem
+   flex-direction: row;
+   font-size: 11px;
+   gap: 8px
```

#### 28. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L163-L166` → after: `L11865-L11868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11865-L11868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11865-L11868) · [Before (L163-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L163-L166)

```diff
- .SwitchContainer {
-   align-items: center;
-   cursor: pointer;
-   display: inline-flex
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis>span {
+   color: #adadad;
+   flex: 0 0 14px;
+   font-weight: 700
```

#### 29. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L169-L171` → after: `L11871-L11884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11871-L11884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11871-L11884) · [Before (L169-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L169-L171)

```diff
- .SwitchContainer.SwitchContainerDisabled {
-   cursor: default;
-   pointer-events: none
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #f6f6f6;
+   flex: 1 1;
+   font-size: 13px;
+   height: 30px;
+   min-width: 0;
+   padding: 0 8px
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverVec3 .ReplayKeyframePopoverVec3Inputs .ReplayKeyframePopoverAxis input:focus {
+   border-color: #ffce5b;
+   outline: none
```

#### 30. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L174` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11887) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L174)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing {
```

#### 31. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L177-L180` → after: `L11890-L11891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11890-L11891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11890-L11891) · [Before (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L177-L180)

```diff
-   max-height: 90vh;
-   max-height: 90dvh;
-   overflow: hidden;
-   position: relative
+   gap: 8px;
+   margin-bottom: 10px
```

#### 32. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L183-L188` → after: `L11894-L11899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11894-L11899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11894-L11899) · [Before (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L183-L188)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup {
-     box-sizing: border-box;
-     max-width: none;
-     width: calc(100vw - 2rem)
-   }
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingLabel {
+   color: #adadad;
+   font-size: 11px;
+   font-weight: 700;
+   letter-spacing: .05em;
+   text-transform: uppercase
```

#### 33. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L191` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11902) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L191)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets {
```

#### 34. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L193-L196` → after: `L11904-L11905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11904-L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11904-L11905) · [Before (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L193-L196)

```diff
-   flex-direction: column;
-   max-width: 75vw;
-   min-height: 0;
-   width: 80rem
+   flex-wrap: wrap;
+   gap: 4px
```

#### 35. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L199-L202` → after: `L11908-L11921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11908-L11921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11908-L11921) · [Before (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L199-L202)

```diff
- @media(orientation:portrait)and (max-width:600px) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby {
-     max-width: none;
-     width: 100%
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset {
+   background: rgba(40, 51, 90, .85);
+   border: 1px solid #3c4b68;
+   color: #d2d2d2;
+   cursor: pointer;
+   font-size: 11px;
+   height: 26px;
+   padding: 0 8px
+ }
+ 
+ @media(hover:hover) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:hover {
+     border-color: #ffce5b;
+     color: #f6f6f6
```

#### 36. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L206-L207` → after: `L11925-L11927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11925-L11927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11925-L11927) · [Before (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L206-L207)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby.CreateCustomLobbySuccess .CreateCustomLobbyBody {
-   overflow: hidden
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.pad-focused {
+   border-color: #ffce5b;
+   color: #f6f6f6
```

#### 37. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L210-L213` → after: `L11930-L11943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11930-L11943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11930-L11943) · [Before (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L210-L213)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay {
-   align-items: center;
-   background-color: #1d2540;
-   box-sizing: border-box;
+ @media(hover:none) {
+   .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset:active {
+     border-color: #ffce5b;
+     color: #f6f6f6
+   }
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverEasing .ReplayKeyframePopoverEasingPresets .ReplayKeyframePopoverPreset.Active {
+   background: rgba(255, 185, 20, .15);
+   border-color: #ffb914;
+   color: #ffce5b
+ }
+ 
+ .ReplayViewerPopover.ReplayKeyframePopover .ReplayKeyframePopoverActions {
```

#### 38. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L215-L224` → after: `L11945-L11951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11945-L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11945-L11951) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L215-L224)

```diff
-   flex-direction: column;
-   gap: 4rem;
-   height: 100%;
-   justify-content: center;
-   left: 0;
-   padding: 2rem 0;
-   position: absolute;
-   top: 0;
-   width: 100%;
-   z-index: 10
+   flex-wrap: wrap;
+   gap: 6px;
+   justify-content: flex-end
+ }
+ 
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover {
+   padding: 8px
```

#### 39. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L227` → after: `L11954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11954) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L227)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle {
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions {
```

#### 40. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L233-L238` → after: `L11957-L11962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11957-L11962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11957-L11962) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L233-L238)

```diff
-   font-size: 12rem;
-   height: 14rem;
-   justify-content: center;
-   position: relative;
-   text-align: left;
-   width: 14rem
+   flex-wrap: wrap;
+   gap: 6px
+ }
+ 
+ .ReplayViewerPopover.ReplayTimelineSelectionPopover .ReplayTimelineSelectionPopoverActions .ReplayViewerActionButton.Quiet {
+   opacity: .75
```

#### 41. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L241-L242` → after: `L11965-L11966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11965-L11966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11965-L11966) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L241-L242)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti {
-   font-size: 6rem
+ .ReplayViewerPopover.ReplayUiVisibilityPopover {
+   width: min(360px, 100vw - 24px)
```

#### 42. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L245-L246` → after: `L11969-L11970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11969-L11970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11969-L11970) · [Before (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L245-L246)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessTitle .Confetti .ConfettiParticle {
-   animation-delay: .2s
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverHeader {
+   margin-bottom: 10px
```

#### 43. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L249` → after: `L11973-L11985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11973-L11985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11973-L11985) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L249)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons {
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverTitle {
+   color: #ffce5b;
+   font-size: 14px;
+   font-weight: 700
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverChecks {
+   display: flex;
+   flex-direction: column;
+   gap: 8px
+ }
+ 
+ .ReplayViewerPopover.ReplayUiVisibilityPopover .ReplayUiVisibilityPopoverCheck {
```

#### 44. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L251` → after: `L11987-L11988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11987-L11988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11987-L11988) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L251)

```diff
-   animation-delay: .5s;
+   color: #f6f6f6;
+   cursor: pointer;
```

#### 45. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L253-L254` → after: `L11990-L11991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11990-L11991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11990-L11991) · [Before (L253-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L253-L254)

```diff
-   gap: 1rem;
-   justify-content: center
+   font-size: 13px;
+   gap: 8px
```

#### 46. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L257-L258` → after: `L11994-L11998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R11994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L11994-L11998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L11994-L11998) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L257-L258)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbySuccessOverlay .CreateCustomLobbySuccessButtons .NewButton {
-   font-size: 3rem
+ .CubicBezierEasingEditor {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   gap: 8px
```

#### 47. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L261-L262` → after: `L12001-L12007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12001-L12007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12001-L12007) · [Before (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L261-L262)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .PopupHeader {
-   margin-bottom: 1.5rem
+ .CubicBezierEasingEditor .CubicBezierEasingEditorCanvas {
+   border: 1px solid #3c4b68;
+   cursor: crosshair;
+   display: block;
+   touch-action: none;
+   -webkit-user-select: none;
+   user-select: none
```

#### 48. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L265-L272` → after: `L12010-L12015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12010-L12015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12010-L12015) · [Before (L265-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L265-L272)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody {
-   flex: 0 1 auto;
-   min-height: 0;
-   overflow-x: hidden;
-   overflow-y: auto;
-   scroll-padding-block: 1.5rem 2rem;
-   scrollbar-color: #3c4b68 #1d2540;
-   scrollbar-width: thin
+ .CubicBezierEasingEditor .CubicBezierEasingEditorReadout {
+   color: #adadad;
+   font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
+   font-size: 11px;
+   text-align: center;
+   word-break: break-all
```

#### 49. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L275-L277` → after: `L12018-L12024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12018-L12024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12018-L12024) · [Before (L275-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L275-L277)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar {
-   height: 6px;
-   width: 6px
+ .ReplayTimelineMoments {
+   --replay-moment-size: 14px;
+   --replay-moment-spacing: var(--replay-moment-size);
+   --replay-moment-bottom: 1px;
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 50. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L280-L281` → after: `L12027-L12044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12027-L12044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12027-L12044) · [Before (L280-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L280-L281)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-track {
-   background-color: #1d2540
+ .ReplayTimelineMoment {
+   align-items: center;
+   border: 1px solid #1d2540;
+   bottom: var(--replay-moment-bottom);
+   cursor: pointer;
+   display: flex;
+   font-size: 8px;
+   font-weight: 700;
+   height: var(--replay-moment-size);
+   justify-content: center;
+   line-height: 1;
+   padding: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   transform: translateX(-50%);
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L284-L286` → after: `L12047-L12056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12047-L12056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12047-L12056) · [Before (L284-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L284-L286)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody::-webkit-scrollbar-thumb {
-   background-color: #3c4b68;
-   border-radius: 0
+ @media(pointer:coarse) {
+   .ReplayTimelineMoment:before {
+     bottom: calc(-1px - var(--replay-moment-bottom));
+     content: "";
+     height: var(--replay-detail-track-height);
+     left: 50%;
+     position: absolute;
+     transform: translateX(-50%);
+     width: 44px
+   }
```

#### 52. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L289-L291` → after: `L12059-L12061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12059-L12061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12059-L12061) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L289-L291)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 100%, transparent)
+ .ReplayTimelineMoment[data-tone=good] {
+   background: #1dd06d;
+   color: #1d2540
```

#### 53. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L294-L296` → after: `L12064-L12066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12064-L12066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12064-L12066) · [Before (L294-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L294-L296)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 0, #000 calc(100% - 2rem), transparent)
+ .ReplayTimelineMoment[data-tone=bad] {
+   background: #e94646;
+   color: #fff
```

#### 54. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L299-L301` → after: `L12069-L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12069-L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12069-L12071) · [Before (L299-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L299-L301)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody.CreateCustomLobbyBodyMoreAbove.CreateCustomLobbyBodyMoreBelow {
-   mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent);
-   -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 1.5rem, #000 calc(100% - 2rem), transparent)
+ .ReplayTimelineMoment[data-tone=neutral] {
+   background: #d2d2d2;
+   color: #1d2540
```

#### 55. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L304-L308` → after: `L12074-L12078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12074-L12078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12074-L12078) · [Before (L304-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L304-L308)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyBody .CreateCustomLobbyFields {
-   align-items: stretch;
-   display: flex;
-   flex-direction: column;
-   gap: 2rem
+ @media(hover:hover) {
+   .ReplayTimelineMoment:hover {
+     outline: 2px solid #f6f6f6;
+     z-index: 6
+   }
```

#### 56. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L311-L312` → after: `L12081-L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12081-L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12081-L12083) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L311-L312)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput {
-   max-width: 100%
+ .ReplayTimelineMoment:focus-visible {
+   outline: 2px solid #f6f6f6;
+   z-index: 6
```

#### 57. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L315-L316` → after: `L12086-L12087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12086-L12087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12086-L12087) · [Before (L315-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L315-L316)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .NameInput .TextInput {
-   min-width: 0
+ .ReplayMomentTooltip {
+   text-align: left
```

#### 58. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L319-L320` → after: `L12090-L12093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12090-L12093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12090-L12093) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L319-L320)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput {
-   width: 100%
+ .ReplayMomentTooltip .ReplayMomentTooltipTime {
+   font-feature-settings: "tnum";
+   color: #adadad;
+   font-variant-numeric: tabular-nums
```

#### 59. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L323-L324` → after: `L12096-L12097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12096-L12097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12096-L12097) · [Before (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L323-L324)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   flex: 1 1 auto
+ .SegmentedToggle.ReplayMomentScope {
+   margin-right: auto
```

#### 60. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L327-L329` → after: `L12100-L12106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12100-L12106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12100-L12106) · [Before (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L327-L329)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-   font-size: 2rem
+ .SegmentedToggle.ReplayMomentScope .ReplayMomentScopeName {
+   display: inline-block;
+   max-width: 10rem;
+   overflow: hidden;
+   text-overflow: ellipsis;
+   vertical-align: bottom;
+   white-space: nowrap
```

#### 61. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L332` → after: `L12109-L12115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12109-L12115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12109-L12115) · [Before (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L332)

```diff
- @media(orientation:portrait)and (max-width:600px) {
+ @media not all and (pointer:coarse) {
+   .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+     font-size: .75rem;
+     min-width: 0;
+     padding: .125rem .5rem
+   }
+ }
```

#### 62. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L334-L336` → after: `L12117-L12130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12117-L12130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12117-L12130) · [Before (L334-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L334-L336)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .Label,
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby:not(.AdvancedMode) .NameInput .TextInput {
-     font-size: 1.6rem
+ @media(max-height:720px), (max-width:1100px) {
+   .ReplayTimelineMoments {
+     --replay-moment-size: 12px;
+     --replay-moment-bottom: 0px
+   }
+ 
+   .ReplayTimelineMoment {
+     font-size: 7px
+   }
+ 
+   @media not all and (pointer:coarse) {
+     .SegmentedToggle.ReplayMomentScope .SegmentedToggleOption {
+       font-size: .65rem
+     }
```

#### 63. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L340-L349` → after: `L12134-L12137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12134-L12137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12134-L12137) · [Before (L340-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L340-L349)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyError {
-   align-items: center;
-   background-color: rgba(208, 44, 44, .1);
-   color: #f39898;
-   display: flex;
-   font-size: 1.25rem;
-   justify-content: center;
-   min-width: 0;
-   padding: 0 1rem;
-   text-align: left
+ @media(pointer:coarse) {
+   .ReplayTimelineMoments {
+     --replay-moment-spacing: 44px
+   }
```

#### 64. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L352-L362` → after: `L12140-L12141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12140-L12141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12140-L12141) · [Before (L352-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L352-L362)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter {
-   align-items: center;
-   border-top: 2px solid hsla(0, 0%, 96%, .1);
-   display: flex;
-   flex: none;
-   flex-wrap: wrap;
-   gap: .5rem 1rem;
-   margin-top: 1rem;
-   min-width: 0;
-   padding-top: 1rem;
-   text-align: left
+ .ReplayFreecamTouchControls {
+   z-index: 1
```

#### 65. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L365-L366` → after: `L12144-L12148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12144-L12148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12144-L12148) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L365-L366)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput {
-   position: relative
+ .ReplayFreecamTouchControls,
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap {
+   inset: 0;
+   pointer-events: none;
+   position: absolute
```

#### 66. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L369-L373` → after: `L12151-L12161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12151-L12161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12151-L12161) · [Before (L369-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L369-L373)

```diff
- @media(pointer:coarse) {
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyAdvancedToggle .ClickableOtherInput:before {
-     content: "";
-     inset: min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2) min(0px, (100% - 44px)/2);
-     position: absolute
+ .ReplayFreecamTouchControls .ReplayFreecamJoystickWrap .JoystickZone {
+   pointer-events: auto
+ }
+ 
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   --touch-unit: 1rem
+ }
+ 
+ @supports(width:1cqw) {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+     --touch-unit: clamp(1rem, 6cqw, 1.5rem)
```

#### 67. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L377-L378` → after: `L12165-L12195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12165-L12195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12165-L12195) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L377-L378)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyError {
-   flex-basis: 100%
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButtons {
+   bottom: 50vh;
+   display: flex;
+   flex-direction: column;
+   gap: calc(var(--touch-unit)*.75);
+   pointer-events: none;
+   position: absolute;
+   right: calc(var(--touch-unit)*1.25);
+   transform: translateY(50%)
+ }
+ 
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   align-items: center;
+   background-color: rgba(29, 37, 64, .6);
+   border: none;
+   display: flex;
+ ... (15 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L381-L385` → after: `L12198-L12203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12198-L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12198-L12203) · [Before (L381-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L381-L385)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton {
-   align-items: center;
-   display: inline-flex;
-   height: 3rem;
-   justify-content: center
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton .svg-inline--fa path:only-of-type,
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton.svg-inline--fa path:only-of-type {
+   stroke: #000;
+   vector-effect: non-scaling-stroke;
+   stroke-width: 2px;
+   stroke-linejoin: round
```

#### 69. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L389` → after: `L12207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12207) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L389)

```diff
-   .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton:before {
+   .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:before {
```

#### 70. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L396-L398` → after: `L12214-L12215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12214-L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12214-L12215) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L396-L398)

```diff
- .MiddleScreenPopupBackground .MiddleScreenPopup.CreateCustomLobbyPopup .CreateCustomLobby .CreateCustomLobbyFooter .CreateCustomLobbyButton .ButtonBody {
-   overflow: hidden;
-   padding: 0 1rem
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalButton:active {
+   background-color: rgba(29, 37, 64, .85)
```

#### 71. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L401-L402` → after: `L12218-L12219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12218-L12219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12218-L12219) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L401-L402)

```diff
- .CustomLobbyDescription {
-   width: 100%
+ .TouchKeysRound .ReplayFreecamTouchControls .ReplayFreecamVerticalButton {
+   border-radius: 50%
```

#### 72. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L405-L406` → after: `L12222-L12225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12222-L12225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12222-L12225) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L405-L406)

```diff
- .CustomLobbyDescription .TextInput {
-   flex-grow: 1
+ .ReplayFreecamTouchControls .ReplayFreecamVerticalIcon {
+   color: #fff;
+   font-size: calc(var(--touch-unit)*2);
+   pointer-events: none
```

#### 73. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L409-L410` → after: `L12228-L12233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12228-L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12228-L12233) · [Before (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L409-L410)

```diff
- .WorldGamemode .Dropdown-placeholder {
-   width: 12rem
+ .SpectatorViewCatcher {
+   inset: 0;
+   pointer-events: auto;
+   position: absolute;
+   touch-action: none;
+   z-index: 0
```

#### 74. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L413-L418` → after: `L12236-L12243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12236-L12243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12236-L12243) · [Before (L413-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L413-L418)

```diff
- .SchematicListTitle {
-   color: #d2d2d2;
-   font-size: 1rem;
-   padding-top: .5rem;
-   text-align: left;
-   width: 100%
+ .SpectatorBannerLayer {
+   align-items: center;
+   display: flex;
+   flex-direction: column;
+   inset: 0;
+   pointer-events: none;
+   position: absolute;
+   z-index: 6
```

#### 75. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L421-L424` → after: `L12246-L12249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12246-L12249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12246-L12249) · [Before (L421-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L421-L424)

```diff
- .SchematicListContainer {
-   background-color: #2e3a66;
-   padding: .5rem;
-   width: 100%
+ .SpectatorRibbon {
+   background: linear-gradient(90deg, transparent, rgba(23, 29, 51, .6) 15%, rgba(23, 29, 51, .6) 85%, transparent);
+   margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + .25rem);
+   padding: .4rem 2.5rem
```

#### 76. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L427-L429` → after: `L12252-L12259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12252-L12259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12252-L12259) · [Before (L427-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L427-L429)

```diff
- .SchematicListContainer.SchematicListContainerDisabled {
-   filter: brightness(.6);
-   pointer-events: none
+ .SpectatorRibbon .SpectatorRibbonTitle {
+   align-items: center;
+   color: #ffb914;
+   display: flex;
+   font-size: 1.9rem;
+   gap: .5rem;
+   letter-spacing: .08em;
+   text-transform: uppercase
```

#### 77. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L432-L437` → after: `L12262-L12281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12262-L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12262-L12281) · [Before (L432-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L432-L437)

```diff
- .PluginsGrid {
-   grid-gap: .5rem;
-   align-items: stretch;
-   display: grid;
-   gap: .5rem;
-   grid-template-columns: repeat(2, 1fr)
+ @media(orientation:portrait)and (max-width:600px) {
+   .SpectatorRibbon {
+     margin-top: calc(var(--InGameHeaderRowsHeight, 2.5rem) + 15.25rem + 44px);
+     padding: .3rem 1.5rem
+   }
+ 
+   .SpectatorRibbon .SpectatorRibbonTitle {
+     font-size: 1.4rem
+   }
+ 
+   .SpectatorBannerLayer[data-spectator-view=chase] .SpectatorRibbon {
+     box-sizing: border-box;
+     left: 50%;
+     margin-top: 0;
+     max-width: 100%;
+     position: absolute;
+ ... (4 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L440-L441` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12284) · [Before (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L440-L441)

```diff
- .PluginCard {
-   --boxBackground: rgba(46, 58, 102, .5);
+ .SpectatorControlsBar {
```

#### 79. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L445-L448` → after: `L12287-L12291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12287-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12287-L12291) · [Before (L445-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L445-L448)

```diff
-   gap: .75rem;
-   min-width: 0;
-   padding: .6rem .75rem;
-   transition: scale .15s, background-color .15s, border-color .15s
+   flex-direction: row;
+   flex-wrap: wrap;
+   gap: max(12px, .75rem);
+   justify-content: center;
+   pointer-events: auto
```

#### 80. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L451-L454` → after: `L12294-L12296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12294-L12296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12294-L12296) · [Before (L451-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L451-L454)

```diff
- @media(hover:hover) {
-   .PluginCard:hover {
-     scale: 1.03
-   }
+ html.TouchHotbar .SpectatorControlsBar {
+   left: calc(var(--hotbar-ends-offset, 0px)*-1);
+   position: relative
```

#### 81. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L457-L458` → after: `L12299-L12300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12299-L12300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12299-L12300) · [Before (L457-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L457-L458)

```diff
- .PluginCard.pad-focused {
-   scale: 1.03
+ .SpectatorControlsBar .SpectatorButton {
+   font-size: max(13px, .95rem)
```

#### 82. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L461-L463` → after: `L12303-L12307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12303-L12307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12303-L12307) · [Before (L461-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L461-L463)

```diff
- @media(hover:none) {
-   .PluginCard:active {
-     scale: 1.03
+ @media(pointer:coarse) {
+   .SpectatorControlsBar .SpectatorButton:before {
+     content: "";
+     inset: min(0px, (100% - 44px)/2) max(max(12px, .75rem)/-2, min(0px, (100% - 44px)/2)) min(0px, (100% - 44px)/2);
+     position: absolute
```

#### 83. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L467-L469` → after: `L12311-L12312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12311-L12312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12311-L12312) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L467-L469)

```diff
- .PluginCard.PluginCardDisabledForm {
-   filter: brightness(.6);
-   pointer-events: none
+ .SpectatorControlsBar .SpectatorButton .ButtonBody {
+   overflow: hidden
```

#### 84. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L472` → after: `L12315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12315) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L472)

```diff
- .PluginCard .PluginCardIcon {
+ .SpectatorControlsBar .SpectatorButtonInner {
```

#### 85. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L475-L476` → after: `L12318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12318) · [Before (L475-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L475-L476)

```diff
-   flex-shrink: 0;
-   height: 4rem;
+   gap: .4rem;
```

#### 86. `bundles/preprod.bloxd.io/chunks/css/148.css` (Changed code · before: `L478-L506` → after: `L12320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717R12320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3e5246a732e228b740117fe66d4378e7e432812bf9b94c9d32742e5c00848717) · [After (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/css/148.css#L12320) · [Before (L478-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/css/148.css#L478-L506)

```diff
-   width: 4rem
- }
- 
- .PluginCard .PluginCardIcon img {
-   -ms-interpolation-mode: nearest-neighbor;
-   height: 100%;
-   image-rendering: optimizeSpeed;
-   image-rendering: -o-crisp-edges;
-   image-rendering: pixelated;
-   image-rendering: optimize-contrast;
-   object-fit: contain;
-   width: 100%
- }
- 
- .PluginCard .PluginCardBody {
-   display: flex;
- ... (13 more removed lines; see GitHub link above)
+   min-height: max(34px, 2.2rem);
```
