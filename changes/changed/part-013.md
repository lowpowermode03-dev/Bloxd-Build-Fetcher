# Changed — Bundle Modifications Report (Part 013 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `13 / 199` (**351** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2868 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1944. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20701-L20706` → after: `L20717-L20722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20717-L20722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20717-L20722) · [Before (L20701-L20706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20701-L20706)

```diff
-                           start: XI.index,
-                           end: aI,
-                           facts: pO(yI, fI),
-                           sentence: fI,
-                           before: II.slice(KI, XI.index),
-                           clause: uI
+                           start: iV.index,
+                           end: lV,
+                           facts: oC(XV, yV),
+                           sentence: yV,
+                           before: VV.slice(fV, iV.index),
+                           clause: dV
```

#### 1945. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20711-L20712` → after: `L20727-L20728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20727-L20728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20727-L20728) · [Before (L20711-L20712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20711-L20712)

```diff
-                     function mO(II, LI, eI, AI) {
-                       var XI, aI, KI;
+                     function TC(VV, GV, FV, kV) {
+                       var iV, lV, fV;
```

#### 1946. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20714-L20731` → after: `L20730-L20747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20730-L20747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20730-L20747) · [Before (L20714-L20731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20714-L20731)

```diff
-                         start: SI,
-                         end: fI,
-                         facts: GI,
-                         before: uI,
-                         clause: yI
-                       } = LI;
-                       const TI = JO(GI),
-                         HI = II.slice(fI),
-                         vI = "sessions" === TI ? (AI ? eO : IO).exec(HI) : "players" !== TI || AI ? null : LO.exec(HI),
-                         cI = null === vI && "sessions" === TI && /^(?:players|people|kids)$/i.test(null !== (XI = null === (aI = aO.exec(uI)) || void 0 === aI ? void 0 : aI[1]) && void 0 !== XI ? XI : "");
-                       if (null === vI && !cI || null === TI) return [];
-                       const JI = null !== vI && void 0 !== vI ? vI : ["", AI ? " " : " of ", ""],
-                         BI = /\ball\b/i.test(JI[2]) ? "all " : "",
-                         hI = `${JI[1]}${BI}${"sessions"===TI?eI.sessionsWord:TI}`;
-                       if ("players" === TI) return [{
-                         start: fI,
- ... (2 more removed lines; see GitHub link above)
+                         start: KV,
+                         end: yV,
+                         facts: IV,
+                         before: dV,
+                         clause: XV
+                       } = GV;
+                       const MV = gC(IV),
+                         LV = VV.slice(yV),
+                         jV = "sessions" === MV ? (kV ? kC : GC).exec(LV) : "players" !== MV || kV ? null : FC.exec(LV),
+                         RV = null === jV && "sessions" === MV && /^(?:players|people|kids)$/i.test(null !== (iV = null === (lV = fC.exec(dV)) || void 0 === lV ? void 0 : lV[1]) && void 0 !== iV ? iV : "");
+                       if (null === jV && !RV || null === MV) return [];
+                       const eV = null !== jV && void 0 !== jV ? jV : ["", kV ? " " : " of ", ""],
+                         gV = /\ball\b/i.test(eV[2]) ? "all " : "",
+                         YV = `${eV[1]}${gV}${"sessions"===MV?FV.sessionsWord:MV}`;
+                       if ("players" === MV) return [{
+                         start: yV,
+ ... (2 more added lines; see GitHub link above)
```

#### 1947. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20734-L20738` → after: `L20750-L20754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20750-L20754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20750-L20754) · [Before (L20734-L20738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20734-L20738)

```diff
-                       const pI = uO.test(yI) || eI.facts.stepNames.some((II => HO(yI, II))) || /^\s*\([^)]*\bplayers\b/i.test(HI.slice(JI[0].length)),
-                         zI = HI.slice(JI[0].length),
-                         dI = XO.find((II => {
-                           let [LI] = II;
-                           return LI.test(zI)
+                       const wV = XC.test(XV) || FV.facts.stepNames.some((VV => jC(XV, VV))) || /^\s*\([^)]*\bplayers\b/i.test(LV.slice(eV[0].length)),
+                         oV = LV.slice(eV[0].length),
+                         OV = lC.find((VV => {
+                           let [GV] = VV;
+                           return GV.test(oV)
```

#### 1948. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20740-L20749` → after: `L20756-L20765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20756-L20765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20756-L20765) · [Before (L20740-L20749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20740-L20749)

```diff
-                       if (pI || void 0 === dI && (cI || /^\s+who\b/i.test(zI))) return [];
-                       const CI = II.slice(0, SI),
-                         wI = null !== (KI = null === dI || void 0 === dI ? void 0 : dI[2]) && void 0 !== KI ? KI : KO.test(CI) ? "stayed" : SO.test(CI) ? "left" : null;
-                       if (AI && null === wI) return [];
-                       const mI = GI.map((II => "sessions" === II.noun ? II.side : null));
-                       if (!(null === wI || mI.includes(wI) && mI.every((II => null === II || II === wI)))) return [];
-                       if (void 0 === dI) return [{
-                         start: fI,
-                         end: fI + JI[0].length,
-                         text: hI,
+                       if (wV || void 0 === OV && (RV || /^\s+who\b/i.test(oV))) return [];
+                       const tV = VV.slice(0, KV),
+                         qV = null !== (fV = null === OV || void 0 === OV ? void 0 : OV[2]) && void 0 !== fV ? fV : KC.test(tV) ? "stayed" : yC.test(tV) ? "left" : null;
+                       if (kV && null === qV) return [];
+                       const AV = IV.map((VV => "sessions" === VV.noun ? VV.side : null));
+                       if (!(null === qV || AV.includes(qV) && AV.every((VV => null === VV || VV === qV)))) return [];
+                       if (void 0 === OV) return [{
+                         start: yV,
+                         end: yV + eV[0].length,
+                         text: YV,
```

#### 1949. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20752` → after: `L20768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20768) · [Before (L20752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20752)

```diff
-                       const [UI, sI] = dI, WI = UI.exec(zI);
+                       const [TV, cV] = OV, pV = TV.exec(oV);
```

#### 1950. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20754-L20756` → after: `L20770-L20772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20770-L20772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20770-L20772) · [Before (L20754-L20756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20754-L20756)

```diff
-                         start: fI,
-                         end: fI + JI[0].length + WI[0].length,
-                         text: `${hI}${WI[1]}${/\bwho\b/i.test(WI[0])?"that ":""}${sI}`,
+                         start: yV,
+                         end: yV + eV[0].length + pV[0].length,
+                         text: `${YV}${pV[1]}${/\bwho\b/i.test(pV[0])?"that ":""}${cV}`,
```

#### 1951. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20761-L20764` → after: `L20777-L20780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20777-L20780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20777-L20780) · [Before (L20761-L20764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20761-L20764)

```diff
-                     function UO(II) {
-                       var LI;
-                       const eI = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(II);
-                       return null === eI || void 0 !== eI[2] && void 0 === eI[3] ? null : Math.round(Number(`${eI[1].replace(/,/g,"")}${null!==(LI=eI[2])&&void 0!==LI?LI:""}`) * (void 0 === eI[3] ? 1 : 1e3))
+                     function cC(VV) {
+                       var GV;
+                       const FV = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(VV);
+                       return null === FV || void 0 !== FV[2] && void 0 === FV[3] ? null : Math.round(Number(`${FV[1].replace(/,/g,"")}${null!==(GV=FV[2])&&void 0!==GV?GV:""}`) * (void 0 === FV[3] ? 1 : 1e3))
```

#### 1952. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20766-L20771` → after: `L20782-L20787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20782-L20787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20782-L20787) · [Before (L20766-L20771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20766-L20771)

```diff
-                     const sO = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-                       WO = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-                       FO = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-                       lO = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-                       nO = /\b[xyz]\s*[:=]?\s*-?$/i,
-                       DO = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+                     const pC = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+                       aC = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+                       BC = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+                       mC = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+                       DC = /\b[xyz]\s*[:=]?\s*-?$/i,
+                       CC = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
```

#### 1953. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20773-L20776` → after: `L20789-L20792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20789-L20792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20789-L20792) · [Before (L20773-L20776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20773-L20776)

```diff
-                     function OO(II, LI, eI) {
-                       var AI;
-                       const XI = DO.exec(II.slice(LI)),
-                         aI = LI + (null !== (AI = null === XI || void 0 === XI ? void 0 : XI[0].length) && void 0 !== AI ? AI : 0);
+                     function UC(VV, GV, FV) {
+                       var kV;
+                       const iV = CC.exec(VV.slice(GV)),
+                         lV = GV + (null !== (kV = null === iV || void 0 === iV ? void 0 : iV[0].length) && void 0 !== kV ? kV : 0);
```

#### 1954. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20778-L20780` → after: `L20794-L20796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20794-L20796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20794-L20796) · [Before (L20778-L20780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20778-L20780)

```diff
-                         start: aI,
-                         end: aI,
-                         text: ")" === II[aI] ? `, ${eI}` : ` (${eI})`,
+                         start: lV,
+                         end: lV,
+                         text: ")" === VV[lV] ? `, ${FV}` : ` (${FV})`,
```

#### 1955. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20784-L20785` → after: `L20800-L20801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20800-L20801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20800-L20801) · [Before (L20784-L20785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20784-L20785)

```diff
-                     const MO = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
-                       NO = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
+                     const JC = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
+                       EC = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
```

#### 1956. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20787-L20788` → after: `L20803-L20804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20803-L20804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20803-L20804) · [Before (L20787-L20788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20787-L20788)

```diff
-                     function ZO(II, LI) {
-                       return LI ? String(II) : II.toLocaleString("en-US")
+                     function uC(VV, GV) {
+                       return GV ? String(VV) : VV.toLocaleString("en-US")
```

#### 1957. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20790` → after: `L20806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20806) · [Before (L20790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20790)

```diff
-                     const jO = {
+                     const rC = {
```

#### 1958. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20800-L20804` → after: `L20816-L20820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20816-L20820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20816-L20820) · [Before (L20800-L20804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20800-L20804)

```diff
-                       QO = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       iO = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       VO = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
-                     const EO = [function(II, LI) {
-                       return Id(II, LI.goodStages).flatMap((eI => {
+                       ZC = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+                       WC = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+                       vC = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+                     const SC = [function(VV, GV) {
+                       return KO(VV, GV.goodStages).flatMap((FV => {
```

#### 1959. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20806-L20814` → after: `L20822-L20830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20822-L20830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20822-L20830) · [Before (L20806-L20814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20806-L20814)

```diff
-                           start: AI,
-                           end: XI
-                         } = eI;
-                         const aI = II.slice(AI, XI),
-                           KI = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(aI);
-                         if (null !== KI) return [{
-                           start: AI,
-                           end: AI + KI[0].length,
-                           text: CO("some", aI),
+                           start: kV,
+                           end: iV
+                         } = FV;
+                         const lV = VV.slice(kV, iV),
+                           fV = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(lV);
+                         if (null !== fV) return [{
+                           start: kV,
+                           end: kV + fV[0].length,
+                           text: qC("some", lV),
```

#### 1960. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20817-L20825` → after: `L20833-L20841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20833-L20841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20833-L20841) · [Before (L20817-L20825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20817-L20825)

```diff
-                         const SI = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(aI);
-                         if (null === SI) return [];
-                         const fI = SI[2],
-                           GI = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(II.slice(XI));
-                         if (null !== GI && "sessions" === JO(cO(LI.facts, GI[1])) && function(II, LI, eI, AI, XI) {
-                             const aI = II.slice(eI),
-                               KI = XO.find((II => {
-                                 let [LI] = II;
-                                 return LI.test(aI)
+                         const KV = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(lV);
+                         if (null === KV) return [];
+                         const yV = KV[2],
+                           IV = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(VV.slice(iV));
+                         if (null !== IV && "sessions" === gC(eC(GV.facts, IV[1])) && function(VV, GV, FV, kV, iV) {
+                             const lV = VV.slice(FV),
+                               fV = lC.find((VV => {
+                                 let [GV] = VV;
+                                 return GV.test(lV)
```

#### 1961. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20827-L20838` → after: `L20843-L20854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20843-L20854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20843-L20854) · [Before (L20827-L20838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20827-L20838)

```diff
-                               SI = /[,;:](?=\s)|[.!?](?!\d)/.exec(aI),
-                               fI = aI.slice(0, null === SI ? aI.length : SI.index),
-                               GI = uO.test(fI) || XI.facts.stepNames.some((II => HO(fI, II))),
-                               uI = cO(XI.facts, AI).map((II => "sessions" === II.noun ? II.side : null));
-                             if (void 0 === KI || GI || !uI.every((II => null === II || II === KI[2]))) return !1;
-                             const yI = `${II.slice(0,LI)}${AI}% of players${II.slice(eI)}`,
-                               TI = wO(yI, XI).find((II => II.start === LI));
-                             return void 0 !== TI && mO(yI, TI, XI, !1).length > 0
-                           }(II, AI, XI + GI[0].length, GI[1], LI)) return [{
-                           start: AI,
-                           end: XI + GI[0].length,
-                           text: `${GI[1]}% of players`,
+                               KV = /[,;:](?=\s)|[.!?](?!\d)/.exec(lV),
+                               yV = lV.slice(0, null === KV ? lV.length : KV.index),
+                               IV = XC.test(yV) || iV.facts.stepNames.some((VV => jC(yV, VV))),
+                               dV = eC(iV.facts, kV).map((VV => "sessions" === VV.noun ? VV.side : null));
+                             if (void 0 === fV || IV || !dV.every((VV => null === VV || VV === fV[2]))) return !1;
+                             const XV = `${VV.slice(0,GV)}${kV}% of players${VV.slice(FV)}`,
+                               MV = AC(XV, iV).find((VV => VV.start === GV));
+                             return void 0 !== MV && TC(XV, MV, iV, !1).length > 0
+                           }(VV, kV, iV + IV[0].length, IV[1], GV)) return [{
+                           start: kV,
+                           end: iV + IV[0].length,
+                           text: `${IV[1]}% of players`,
```

#### 1962. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20841-L20845` → after: `L20857-L20861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20857-L20861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20857-L20861) · [Before (L20841-L20845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20841-L20845)

```diff
-                         const uI = (0, Ea.e)(function(II, LI) {
-                             return II.slice(...(0, Va.L)(II, LI))
-                           }(II, AI), bD, Ea.o).map((II => Number(II[1]))),
-                           yI = null === GI ? Math.max(...uI) : Number(GI[1]),
-                           TI = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(fI);
+                         const dV = (0, Hl.d)(function(VV, GV) {
+                             return VV.slice(...(0, Pl.K)(VV, GV))
+                           }(VV, kV), hD, Hl.m).map((VV => Number(VV[1]))),
+                           XV = null === IV ? Math.max(...dV) : Number(IV[1]),
+                           MV = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(yV);
```

#### 1963. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20847-L20849` → after: `L20863-L20865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20863-L20865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20863-L20865) · [Before (L20847-L20849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20847-L20849)

```diff
-                           start: AI,
-                           end: XI,
-                           text: CO((yI >= 45 ? "nearly half of" : yI >= 30 ? TI ? "many of" : "many" : TI ? "some of" : "some") + fI, aI),
+                           start: kV,
+                           end: iV,
+                           text: qC((XV >= 45 ? "nearly half of" : XV >= 30 ? MV ? "many of" : "many" : MV ? "some of" : "some") + yV, lV),
```

#### 1964. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20853-L20860` → after: `L20869-L20876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20869-L20876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20869-L20876) · [Before (L20853-L20860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20853-L20860)

```diff
-                     }, function(II, LI) {
-                       const eI = [...LI.facts.shares].flatMap((II => {
-                         let [LI, eI] = II;
-                         return eI.flatMap((II => {
-                           if ("players" !== II.noun || null === II.step) return [];
-                           const eI = [II.step.from, II.step.to].flatMap((II => {
-                             const LI = null === II || void 0 === II ? void 0 : II.split(": ")[1];
-                             return null === II ? [] : void 0 !== LI && /^[a-z_]{4,}$/i.test(LI) ? [II, LI] : [II]
+                     }, function(VV, GV) {
+                       const FV = [...GV.facts.shares].flatMap((VV => {
+                         let [GV, FV] = VV;
+                         return FV.flatMap((VV => {
+                           if ("players" !== VV.noun || null === VV.step) return [];
+                           const FV = [VV.step.from, VV.step.to].flatMap((VV => {
+                             const GV = null === VV || void 0 === VV ? void 0 : VV.split(": ")[1];
+                             return null === VV ? [] : void 0 !== GV && /^[a-z_]{4,}$/i.test(GV) ? [VV, GV] : [VV]
```

#### 1965. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20863-L20864` → after: `L20879-L20880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20879-L20880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20879-L20880) · [Before (L20863-L20864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20863-L20864)

```diff
-                             value: LI,
-                             names: eI
+                             value: GV,
+                             names: FV
```

#### 1966. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20866-L20867` → after: `L20882-L20883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20882-L20883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20882-L20883) · [Before (L20866-L20867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20866-L20867)

```diff
-                             value: 100 - LI,
-                             names: eI
+                             value: 100 - GV,
+                             names: FV
```

#### 1967. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20871-L20872` → after: `L20887-L20888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20887-L20888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20887-L20888) · [Before (L20871-L20872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20871-L20872)

```diff
-                       return yn(II, LI.facts.timeMarks, eI, HO).map((II => ({
-                         ...II,
+                       return jm(VV, GV.facts.timeMarks, FV, jC).map((VV => ({
+                         ...VV,
```

#### 1968. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20875-L20879` → after: `L20891-L20895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20891-L20895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20891-L20895) · [Before (L20875-L20879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20875-L20879)

```diff
-                     }, function(II, LI) {
-                       return [...wO(II, LI).flatMap((eI => mO(II, eI, LI, !1))), ...wO(II, LI, !0).flatMap((eI => mO(II, eI, LI, !0)))]
-                     }, function(II, LI) {
-                       return wO(II, LI).flatMap((eI => {
-                         var AI;
+                     }, function(VV, GV) {
+                       return [...AC(VV, GV).flatMap((FV => TC(VV, FV, GV, !1))), ...AC(VV, GV, !0).flatMap((FV => TC(VV, FV, GV, !0)))]
+                     }, function(VV, GV) {
+                       return AC(VV, GV).flatMap((FV => {
+                         var kV;
```

#### 1969. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20881-L20894` → after: `L20897-L20910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20897-L20910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20897-L20910) · [Before (L20881-L20894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20881-L20894)

```diff
-                           start: XI,
-                           end: aI,
-                           facts: KI
-                         } = eI;
-                         const SI = hO(KI);
-                         if (null === SI || !SI.isLost || null === SI.to) return [];
-                         const fI = `\`?(?:${[SI.from,SI.to].flatMap((II=>null===II?[]:[yO(II)])).join("|")})\`?`,
-                           GI = null === (AI = /(\d+)$/.exec(SI.to)) || void 0 === AI ? void 0 : AI[1],
-                           uI = new RegExp(`^((?:\\s+of\\s+${oD}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${fI})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
-                         if (null === uI || !fO.test(II.slice(aI + uI[0].length))) return [];
-                         return "" === uI[1] && /^\s+(?:drop|drops)\b/i.test(uI[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(II.slice(0, XI)) ? [] : [{
-                           start: aI,
-                           end: aI + uI[0].length,
-                           text: `${uI[1]} didn't reach ${vO(SI.to,LI.markdown)}`,
+                           start: iV,
+                           end: lV,
+                           facts: fV
+                         } = FV;
+                         const KV = wC(fV);
+                         if (null === KV || !KV.isLost || null === KV.to) return [];
+                         const yV = `\`?(?:${[KV.from,KV.to].flatMap((VV=>null===VV?[]:[MC(VV)])).join("|")})\`?`,
+                           IV = null === (kV = /(\d+)$/.exec(KV.to)) || void 0 === kV ? void 0 : kV[1],
+                           dV = new RegExp(`^((?:\\s+of\\s+${VC}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${yV})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
+                         if (null === dV || !IC.test(VV.slice(lV + dV[0].length))) return [];
+                         return "" === dV[1] && /^\s+(?:drop|drops)\b/i.test(dV[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(VV.slice(0, iV)) ? [] : [{
+                           start: lV,
+                           end: lV + dV[0].length,
+                           text: `${dV[1]} didn't reach ${RC(KV.to,GV.markdown)}`,
```

#### 1970. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20898-L20900` → after: `L20914-L20916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20914-L20916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20914-L20916) · [Before (L20898-L20900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20898-L20900)

```diff
-                     }, function(II, LI) {
-                       return wO(II, LI).flatMap((eI => {
-                         var AI, XI;
+                     }, function(VV, GV) {
+                       return AC(VV, GV).flatMap((FV => {
+                         var kV, iV;
```

#### 1971. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20902-L20916` → after: `L20918-L20932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20918-L20932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20918-L20932) · [Before (L20902-L20916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20902-L20916)

```diff
-                           end: aI,
-                           facts: KI,
-                           sentence: SI
-                         } = eI;
-                         const fI = hO(KI),
-                           GI = new RegExp(`^(\\s+of\\s+)${oD}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(II.slice(aI));
-                         if (null === fI || null === fI.from || null === fI.to || null === GI) return [];
-                         const uI = BO(fI.to),
-                           yI = LI.facts.stepNames.some((II => BO(II) !== uI && HO(SI, II))),
-                           TI = null === (AI = /(\d+)$/.exec(fI.from)) || void 0 === AI ? void 0 : AI[1],
-                           HI = void 0 !== TI && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${TI}(?![\\d%])`, "i").test(SI);
-                         if (!HO(SI, fI.to) || yI || HI || GO.test(SI)) return [];
-                         const vI = TO(SI, fI.to, "i")[0][0],
-                           cI = /^[^:`]*$/.test(fI.from) ? fI.from : null === (XI = /^(.+?):\s*(\d+)$/.exec(fI.from)) || void 0 === XI ? void 0 : XI.slice(1).join(" "),
-                           JI = void 0 === cI || /[:`]/.test(vI) ? vO(fI.from, LI.markdown) : cI;
+                           end: lV,
+                           facts: fV,
+                           sentence: KV
+                         } = FV;
+                         const yV = wC(fV),
+                           IV = new RegExp(`^(\\s+of\\s+)${VC}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(VV.slice(lV));
+                         if (null === yV || null === yV.from || null === yV.to || null === IV) return [];
+                         const dV = YC(yV.to),
+                           XV = GV.facts.stepNames.some((VV => YC(VV) !== dV && jC(KV, VV))),
+                           MV = null === (kV = /(\d+)$/.exec(yV.from)) || void 0 === kV ? void 0 : kV[1],
+                           LV = void 0 !== MV && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${MV}(?![\\d%])`, "i").test(KV);
+                         if (!jC(KV, yV.to) || XV || LV || dC.test(KV)) return [];
+                         const jV = LC(KV, yV.to, "i")[0][0],
+                           RV = /^[^:`]*$/.test(yV.from) ? yV.from : null === (iV = /^(.+?):\s*(\d+)$/.exec(yV.from)) || void 0 === iV ? void 0 : iV.slice(1).join(" "),
+                           eV = void 0 === RV || /[:`]/.test(jV) ? RC(yV.from, GV.markdown) : RV;
```

#### 1972. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20918-L20920` → after: `L20934-L20936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20934-L20936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20934-L20936) · [Before (L20918-L20920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20918-L20920)

```diff
-                           start: aI,
-                           end: aI + GI[0].length,
-                           text: `${GI[1]}players who reached ${JI}`,
+                           start: lV,
+                           end: lV + IV[0].length,
+                           text: `${IV[1]}players who reached ${eV}`,
```

#### 1973. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20924` → after: `L20940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20940) · [Before (L20924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20924)

```diff
-                     }, function(II, LI) {
+                     }, function(VV, GV) {
```

#### 1974. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20926-L20930` → after: `L20942-L20946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20942-L20946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20942-L20946) · [Before (L20926-L20930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20926-L20930)

```diff
-                         periods: eI,
-                         wholeCounts: AI
-                       } = LI.facts, XI = zO(II);
-                       return [...FB(II, eI.allTimeCounts, AI, XI).map((II => ({
-                         ...II,
+                         periods: FV,
+                         wholeCounts: kV
+                       } = GV.facts, iV = OC(VV);
+                       return [...Ug(VV, FV.allTimeCounts, kV, iV).map((VV => ({
+                         ...VV,
```

#### 1975. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20932-L20933` → after: `L20948-L20949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20948-L20949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20948-L20949) · [Before (L20932-L20933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20932-L20933)

```diff
-                       }))), ...DB(II, AI, XI).map((II => ({
-                         ...II,
+                       }))), ...ug(VV, kV, iV).map((VV => ({
+                         ...VV,
```

#### 1976. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20936-L20938` → after: `L20952-L20954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20952-L20954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20952-L20954) · [Before (L20936-L20938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20936-L20938)

```diff
-                     }, function(II, LI) {
-                       return uD(II, LI.facts.eventTimes, zO(II)).map((II => ({
-                         ...II,
+                     }, function(VV, GV) {
+                       return XD(VV, GV.facts.eventTimes, OC(VV)).map((VV => ({
+                         ...VV,
```

#### 1977. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20941` → after: `L20957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20957) · [Before (L20941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20941)

```diff
-                     }, function(II, LI) {
+                     }, function(VV, GV) {
```

#### 1978. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20943-L20964` → after: `L20959-L20980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20959-L20980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20959-L20980) · [Before (L20943-L20964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20943-L20964)

```diff
-                         checked: eI,
-                         facts: AI
-                       } = LI;
-                       if (null === eI) return [];
-                       const XI = zO(II);
-                       return dc(II, eI).flatMap((LI => {
-                         var eI;
-                         const aI = LI.index + LI.raw.length;
-                         if (LI.isChecked || !dO(LI.index, aI, XI)) return [];
-                         if (MO.test(II.slice(Math.max(0, LI.index - 20), LI.index)) || NO.test(II.slice(aI)) || en(II, LI.index, aI)) return [];
-                         const KI = LI.raw.endsWith("%"),
-                           SI = KI ? Number(LI.raw.slice(0, -1)) : UO(LI.raw);
-                         if (null === SI || !KI && (SI < 1e3 || /k$/i.test(LI.raw))) return [];
-                         const fI = (KI ? [...AI.shares.keys()] : [...AI.periods.counts]).filter((II => KI ? Math.abs(II - SI) <= 2 : Math.abs(II - SI) <= .03 * II)),
-                           GI = KI && [...AI.shares.keys()].some((II => Math.abs(100 - II - SI) < .5));
-                         if (1 !== fI.length || GI) return [];
- ... (6 more removed lines; see GitHub link above)
+                         checked: FV,
+                         facts: kV
+                       } = GV;
+                       if (null === FV) return [];
+                       const iV = OC(VV);
+                       return cR(VV, FV).flatMap((GV => {
+                         var FV;
+                         const lV = GV.index + GV.raw.length;
+                         if (GV.isChecked || !tC(GV.index, lV, iV)) return [];
+                         if (JC.test(VV.slice(Math.max(0, GV.index - 20), GV.index)) || EC.test(VV.slice(lV)) || lm(VV, GV.index, lV)) return [];
+                         const fV = GV.raw.endsWith("%"),
+                           KV = fV ? Number(GV.raw.slice(0, -1)) : cC(GV.raw);
+                         if (null === KV || !fV && (KV < 1e3 || /k$/i.test(GV.raw))) return [];
+                         const yV = (fV ? [...kV.shares.keys()] : [...kV.periods.counts]).filter((VV => fV ? Math.abs(VV - KV) <= 2 : Math.abs(VV - KV) <= .03 * VV)),
+                           IV = fV && [...kV.shares.keys()].some((VV => Math.abs(100 - VV - KV) < .5));
+                         if (1 !== yV.length || IV) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1979. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20968` → after: `L20984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20984) · [Before (L20968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20968)

```diff
-                     }, function(II, LI) {
+                     }, function(VV, GV) {
```

#### 1980. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20970-L20981` → after: `L20986-L20997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20986-L20997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L20986-L20997) · [Before (L20970-L20981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20970-L20981)

```diff
-                         allTimeCounts: eI,
-                         weeklyCounts: AI
-                       } = LI.facts.periods;
-                       if (0 === eI.size) return [];
-                       const XI = zO(II),
-                         aI = dc(II, new Set).flatMap((II => {
-                           const LI = UO(II.raw),
-                             eI = II.index + II.raw.length;
-                           return null !== LI && dO(II.index, eI, XI) ? [{
-                             ...II,
-                             value: LI,
-                             end: eI
+                         allTimeCounts: FV,
+                         weeklyCounts: kV
+                       } = GV.facts.periods;
+                       if (0 === FV.size) return [];
+                       const iV = OC(VV),
+                         lV = cR(VV, new Set).flatMap((VV => {
+                           const GV = cC(VV.raw),
+                             FV = VV.index + VV.raw.length;
+                           return null !== GV && tC(VV.index, FV, iV) ? [{
+                             ...VV,
+                             value: GV,
+                             end: FV
```

#### 1981. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20984-L20992` → after: `L21000-L21008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21000-L21008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21000-L21008) · [Before (L20984-L20992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20984-L20992)

```diff
-                         KI = [],
-                         SI = new Set;
-                       for (const fI of aI) {
-                         const [LI, XI] = (0, Va.L)(II, fI.index), GI = II.slice(LI, XI), uI = LI + Math.max(0, ...[...II.slice(LI, fI.index).matchAll(/[,;:]\s/g)].map((II => II.index + 2))), yI = /[,;:]\s/.exec(II.slice(fI.end, XI)), TI = II.slice(uI, null === yI ? XI : fI.end +  … [truncated]
-                         if (eI.has(fI.value) && !HI && !vI && !/^\s*\(?\s*all[- ]time/i.test(II.slice(fI.end)) && (KI.push(OO(II, fI.end, "all time")), !SI.has(LI) && !WO.test(GI))) {
-                           SI.add(LI);
-                           for (const eI of aI) {
-                             const aI = eI.value >= 100 && !lO.test(II.slice(eI.end));
-                             eI.index >= LI && eI.end <= XI && AI.has(eI.value) && aI && KI.push(OO(II, eI.end, "this week"))
+                         fV = [],
+                         KV = new Set;
+                       for (const yV of lV) {
+                         const [GV, iV] = (0, Pl.K)(VV, yV.index), IV = VV.slice(GV, iV), dV = GV + Math.max(0, ...[...VV.slice(GV, yV.index).matchAll(/[,;:]\s/g)].map((VV => VV.index + 2))), XV = /[,;:]\s/.exec(VV.slice(yV.end, iV)), MV = VV.slice(dV, null === XV ? iV : yV.end +  … [truncated]
+                         if (FV.has(yV.value) && !LV && !jV && !/^\s*\(?\s*all[- ]time/i.test(VV.slice(yV.end)) && (fV.push(UC(VV, yV.end, "all time")), !KV.has(GV) && !aC.test(IV))) {
+                           KV.add(GV);
+                           for (const FV of lV) {
+                             const lV = FV.value >= 100 && !mC.test(VV.slice(FV.end));
+                             FV.index >= GV && FV.end <= iV && kV.has(FV.value) && lV && fV.push(UC(VV, FV.end, "this week"))
```

#### 1982. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20996-L20997` → after: `L21012-L21013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21012-L21013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21012-L21013) · [Before (L20996-L20997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20996-L20997)

```diff
-                       return KI
-                     }, function(II, LI) {
+                       return fV
+                     }, function(VV, GV) {
```

#### 1983. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20999-L21015` → after: `L21015-L21031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21015-L21031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21015-L21031) · [Before (L20999-L21015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L20999-L21015)

```diff
-                         playsPerPlayer: eI,
-                         playsPerPlayerShares: AI
-                       } = LI.facts.periods;
-                       if (0 === eI.size) return [];
-                       const XI = zO(II);
-                       return (0, Ea.e)(II, /(\d+(?:\.\d+)?)(%?)/g, Ea.o).flatMap((LI => {
-                         var aI, KI, SI;
-                         const fI = Number(LI[1]),
-                           GI = LI.index + LI[0].length;
-                         if (!dO(LI.index, GI, XI)) return [];
-                         const uI = II.slice(GI);
-                         if ("%" === LI[2]) {
-                           const II = AI.has(fI) ? VO.exec(uI) : null;
-                           return null === II ? [] : [{
-                             start: GI,
-                             end: GI + II[0].length,
- ... (1 more removed lines; see GitHub link above)
+                         playsPerPlayer: FV,
+                         playsPerPlayerShares: kV
+                       } = GV.facts.periods;
+                       if (0 === FV.size) return [];
+                       const iV = OC(VV);
+                       return (0, Hl.d)(VV, /(\d+(?:\.\d+)?)(%?)/g, Hl.m).flatMap((GV => {
+                         var lV, fV, KV;
+                         const yV = Number(GV[1]),
+                           IV = GV.index + GV[0].length;
+                         if (!tC(GV.index, IV, iV)) return [];
+                         const dV = VV.slice(IV);
+                         if ("%" === GV[2]) {
+                           const VV = kV.has(yV) ? vC.exec(dV) : null;
+                           return null === VV ? [] : [{
+                             start: IV,
+                             end: IV + VV[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1984. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21019-L21025` → after: `L21035-L21041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21035-L21041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21035-L21041) · [Before (L21019-L21025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21019-L21025)

```diff
-                         const yI = 10 ** (null !== (aI = null === (KI = LI[1].split(".")[1]) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0);
-                         if (![...eI].some((II => Math.round(II * yI) === Math.round(fI * yI)))) return [];
-                         const TI = iO.exec(uI);
-                         if (null !== TI) return [{
-                           start: GI,
-                           end: GI + TI[0].length,
-                           text: `${TI[1]}plays`,
+                         const XV = 10 ** (null !== (lV = null === (fV = GV[1].split(".")[1]) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0);
+                         if (![...FV].some((VV => Math.round(VV * XV) === Math.round(yV * XV)))) return [];
+                         const MV = WC.exec(dV);
+                         if (null !== MV) return [{
+                           start: IV,
+                           end: IV + MV[0].length,
+                           text: `${MV[1]}plays`,
```

#### 1985. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21028-L21030` → after: `L21044-L21046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21044-L21046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21044-L21046) · [Before (L21028-L21030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21028-L21030)

```diff
-                         const HI = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(uI) ? QO.exec(II.slice(0, LI.index)) : null;
-                         if (null === HI) return [];
-                         const vI = jO[HI[1].toLowerCase().replace(/\s+/g, " ")];
+                         const LV = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(dV) ? ZC.exec(VV.slice(0, GV.index)) : null;
+                         if (null === LV) return [];
+                         const jV = rC[LV[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1986. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21032-L21034` → after: `L21048-L21050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21048-L21050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21048-L21050) · [Before (L21032-L21034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21032-L21034)

```diff
-                           start: LI.index - HI[0].length,
-                           end: LI.index,
-                           text: `${CO(vI,HI[1])} ${null!==(SI=HI[2])&&void 0!==SI?SI:""}`,
+                           start: GV.index - LV[0].length,
+                           end: GV.index,
+                           text: `${qC(jV,LV[1])} ${null!==(KV=LV[2])&&void 0!==KV?KV:""}`,
```

#### 1987. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21040-L21043` → after: `L21056-L21059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21056-L21059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21056-L21059) · [Before (L21040-L21043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21040-L21043)

```diff
-                     function xO(II, LI) {
-                       const eI = II.split("\n");
-                       let AI = !1;
-                       return eI.map(((II, XI) => Kf.test(II) ? (AI = !AI && Sf(eI, XI, eI.length), II) : AI ? II : LI(II))).join("\n")
+                     function PC(VV, GV) {
+                       const FV = VV.split("\n");
+                       let kV = !1;
+                       return FV.map(((VV, iV) => Xy.test(VV) ? (kV = !kV && My(FV, iV, FV.length), VV) : kV ? VV : GV(VV))).join("\n")
```

#### 1988. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21046-L21051` → after: `L21062-L21067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21062-L21067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21062-L21067) · [Before (L21046-L21051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21046-L21051)

```diff
-                     function YO(II, LI, eI) {
-                       const AI = [],
-                         XI = {
-                           facts: LI,
-                           goodStages: eI,
-                           markdown: II,
+                     function HC(VV, GV, FV) {
+                       const kV = [],
+                         iV = {
+                           facts: GV,
+                           goodStages: FV,
+                           markdown: VV,
```

#### 1989. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21055-L21066` → after: `L21071-L21082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21071-L21082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21071-L21082) · [Before (L21055-L21066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21055-L21066)

```diff
-                         aI = xO(II, (II => EO.reduce(((II, LI) => function(II, LI, eI) {
-                           const AI = zO(II);
-                           let XI = "",
-                             aI = 0;
-                           for (const KI of [...LI].sort(((II, LI) => II.start - LI.start))) {
-                             if (KI.start < aI || !dO(KI.start, KI.end, AI)) continue;
-                             const LI = II.slice(KI.start, KI.end);
-                             LI !== KI.text && (eI.push({
-                               kind: KI.kind,
-                               from: LI.trim(),
-                               to: KI.text.trim()
-                             }), XI += II.slice(aI, KI.start) + KI.text, aI = KI.end)
+                         lV = PC(VV, (VV => SC.reduce(((VV, GV) => function(VV, GV, FV) {
+                           const kV = OC(VV);
+                           let iV = "",
+                             lV = 0;
+                           for (const fV of [...GV].sort(((VV, GV) => VV.start - GV.start))) {
+                             if (fV.start < lV || !tC(fV.start, fV.end, kV)) continue;
+                             const GV = VV.slice(fV.start, fV.end);
+                             GV !== fV.text && (FV.push({
+                               kind: fV.kind,
+                               from: GV.trim(),
+                               to: fV.text.trim()
+                             }), iV += VV.slice(lV, fV.start) + fV.text, lV = fV.end)
```

#### 1990. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21068-L21069` → after: `L21084-L21085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21084-L21085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21084-L21085) · [Before (L21068-L21069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21068-L21069)

```diff
-                           return XI + II.slice(aI)
-                         }(II, LI(II, XI), AI)), II)));
+                           return iV + VV.slice(lV)
+                         }(VV, GV(VV, iV), kV)), VV)));
```

#### 1991. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21071-L21087` → after: `L21087-L21103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21087-L21103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21087-L21103) · [Before (L21071-L21087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21071-L21087)

```diff
-                         markdown: aI,
-                         repairs: AI
-                       }
-                     }
-                     const rO = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       RO = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function qO(II, LI) {
-                       const eI = [];
-                       return xO(II, (II => {
-                         const AI = II.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const XI of dc(AI, LI)) {
-                           const II = AI.slice(XI.index + XI.raw.length, XI.index + XI.raw.length + 40),
-                             LI = XI.raw.endsWith("%") && !RO.test(II);
-                           eI.push({
-                             isChecked: XI.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                         markdown: lV,
+                         repairs: kV
+                       }
+                     }
+                     const nC = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                       xC = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                     function sC(VV, GV) {
+                       const FV = [];
+                       return PC(VV, (VV => {
+                         const kV = VV.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                         for (const iV of cR(kV, GV)) {
+                           const VV = kV.slice(iV.index + iV.raw.length, iV.index + iV.raw.length + 40),
+                             GV = iV.raw.endsWith("%") && !xC.test(VV);
+                           FV.push({
+                             isChecked: iV.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1992. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21090-L21116` → after: `L21106-L21132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21106-L21132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21106-L21132) · [Before (L21090-L21116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21090-L21116)

```diff
-                         return II
-                       })), eI
-                     }
-                     const tO = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       gO = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function PO(II) {
-                       const LI = tO.exec(II);
-                       if (null === LI) return null;
-                       const eI = II.slice(LI[0].length);
-                       return `${LI[1]}${eI.charAt(0).toUpperCase()}${eI.slice(1)}`
-                     }
- 
-                     function bO(II) {
-                       let LI = 0;
-                       const eI = [],
- ... (11 more removed lines; see GitHub link above)
+                         return VV
+                       })), FV
+                     }
+                     const NC = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                       zC = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                     function bC(VV) {
+                       const GV = NC.exec(VV);
+                       if (null === GV) return null;
+                       const FV = VV.slice(GV[0].length);
+                       return `${GV[1]}${FV.charAt(0).toUpperCase()}${FV.slice(1)}`
+                     }
+ 
+                     function hC(VV) {
+                       let GV = 0;
+                       const FV = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1993. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21119-L21125` → after: `L21135-L21141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21135-L21141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21135-L21141) · [Before (L21119-L21125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21119-L21125)

```diff
-                             }(II.markdown),
-                             XI = [];
-                           for (let aI = 0; aI < AI.length; aI++) {
-                             const KI = AI[aI],
-                               SI = KI.isCode ? null : PO(KI.text);
-                             if (null === SI) XI.push(KI.text);
-                             else if ("tryNext" === II.key) XI.push(SI), LI++;
+                             }(VV.markdown),
+                             iV = [];
+                           for (let lV = 0; lV < kV.length; lV++) {
+                             const fV = kV[lV],
+                               KV = fV.isCode ? null : bC(fV.text);
+                             if (null === KV) iV.push(fV.text);
+                             else if ("tryNext" === VV.key) iV.push(KV), GV++;
```

#### 1994. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21127-L21129` → after: `L21143-L21145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21143-L21145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21143-L21145) · [Before (L21127-L21129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21127-L21129)

```diff
-                               const II = [SI.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                               for (; aI + 1 < AI.length && "" !== AI[aI + 1].text.trim() && !gO.test(AI[aI + 1].text);) aI++, II.push(AI[aI].text.trim());
-                               eI.push(`- ${II.join(" ")}`), LI++
+                               const VV = [KV.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                               for (; lV + 1 < kV.length && "" !== kV[lV + 1].text.trim() && !zC.test(kV[lV + 1].text);) lV++, VV.push(kV[lV].text.trim());
+                               FV.push(`- ${VV.join(" ")}`), GV++
```

#### 1995. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21133-L21134` → after: `L21149-L21150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21149-L21150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21149-L21150) · [Before (L21133-L21134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21133-L21134)

```diff
-                             ...II,
-                             markdown: XI.join("\n").trim()
+                             ...VV,
+                             markdown: iV.join("\n").trim()
```

#### 1996. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21137-L21140` → after: `L21153-L21156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21153-L21156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21153-L21156) · [Before (L21137-L21140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21137-L21140)

```diff
-                       if (0 === eI.length) return {
-                         layout: 0 === LI ? II : {
-                           ...II,
-                           sections: AI
+                       if (0 === FV.length) return {
+                         layout: 0 === GV ? VV : {
+                           ...VV,
+                           sections: kV
```

#### 1997. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21143` → after: `L21159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21159) · [Before (L21143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21143)

```diff
-                         unlabelled: LI
+                         unlabelled: GV
```

#### 1998. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21145-L21151` → after: `L21161-L21167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21161-L21167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21161-L21167) · [Before (L21145-L21151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21145-L21151)

```diff
-                       const XI = AI.findIndex((II => "tryNext" === II.key));
-                       if (-1 !== XI) {
-                         const II = AI[XI],
-                           LI = /^\s*[-*+]\s/.test(II.markdown) || "" === II.markdown ? "\n" : "\n\n";
-                         AI[XI] = {
-                           ...II,
-                           markdown: `${eI.join("\n")}${LI}${II.markdown}`.trim()
+                       const iV = kV.findIndex((VV => "tryNext" === VV.key));
+                       if (-1 !== iV) {
+                         const VV = kV[iV],
+                           GV = /^\s*[-*+]\s/.test(VV.markdown) || "" === VV.markdown ? "\n" : "\n\n";
+                         kV[iV] = {
+                           ...VV,
+                           markdown: `${FV.join("\n")}${GV}${VV.markdown}`.trim()
```

#### 1999. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21154-L21155` → after: `L21170-L21171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21170-L21171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21170-L21171) · [Before (L21154-L21155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21154-L21155)

```diff
-                         const II = AI.findIndex((II => "fixFirst" === II.key));
-                         AI.splice(II + 1, 0, {
+                         const VV = kV.findIndex((VV => "fixFirst" === VV.key));
+                         kV.splice(VV + 1, 0, {
```

#### 2000. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21157-L21158` → after: `L21173-L21174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21173-L21174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21173-L21174) · [Before (L21157-L21158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21157-L21158)

```diff
-                           heading: Lf("tryNext", !1),
-                           markdown: eI.join("\n")
+                           heading: fy("tryNext", !1),
+                           markdown: FV.join("\n")
```

#### 2001. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21163-L21164` → after: `L21179-L21180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21179-L21180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21179-L21180) · [Before (L21163-L21164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21163-L21164)

```diff
-                           ...II,
-                           sections: AI.filter((II => "" !== II.markdown))
+                           ...VV,
+                           sections: kV.filter((VV => "" !== VV.markdown))
```

#### 2002. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21166-L21167` → after: `L21182-L21183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21182-L21183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21182-L21183) · [Before (L21166-L21167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21166-L21167)

```diff
-                         moved: eI.length,
-                         unlabelled: LI
+                         moved: FV.length,
+                         unlabelled: GV
```

#### 2003. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21170-L21171` → after: `L21186-L21187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21186-L21187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21186-L21187) · [Before (L21170-L21171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21170-L21171)

```diff
-                     const kO = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                       oO = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                     const QC = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                       VU = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 2004. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21205` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21221) · [Before (L21205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21205)

```diff
-                               if (!eI.startsWith(`${LI}: `)) continue;
+                               if (!FV.startsWith(`${GV}: `)) continue;
```

#### 2005. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21214` → after: `L21230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21230) · [Before (L21214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21214)

```diff
-                           }(null !== (XI = null !== (aI = KI[1]) && void 0 !== aI ? aI : KI[2]) && void 0 !== XI ? XI : KI[3], LI) : null;
+                           }(null !== (iV = null !== (lV = fV[1]) && void 0 !== lV ? lV : fV[2]) && void 0 !== iV ? iV : fV[3], GV) : null;
```

#### 2006. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21219` → after: `L21235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21235) · [Before (L21219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21219)

```diff
-                                 return II.isLiteralType && (AI === LI || AI.startsWith(`${LI}: `))
+                                 return VV.isLiteralType && (kV === GV || kV.startsWith(`${GV}: `))
```

#### 2007. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21222-L21223` → after: `L21238-L21239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21238-L21239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21238-L21239) · [Before (L21222-L21223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21222-L21223)

```diff
-                             const aI = (0, Ea.e)(LI, AM, (0, Ea.i)("\\w$")).map((II => II[1]));
-                             return aI.length > 0 && !aI.some((II => XI.some((LI => new RegExp(`(?:^|[^\\w$])${(0,Va.f)(II)}(?![\\w$])`).test(LI.where)))))
+                             const lV = (0, Hl.d)(GV, iU, (0, Hl.i)("\\w$")).map((VV => VV[1]));
+                             return lV.length > 0 && !lV.some((VV => iV.some((GV => new RegExp(`(?:^|[^\\w$])${(0,Pl.d)(VV)}(?![\\w$])`).test(GV.where)))))
```

#### 2008. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21229-L21230` → after: `L21245-L21246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21245-L21246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21245-L21246) · [Before (L21229-L21230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21229-L21230)

```diff
-                         const II = (null !== (SI = null !== (fI = null !== (GI = KI[1]) && void 0 !== GI ? GI : KI[2]) && void 0 !== fI ? fI : KI[3]) && void 0 !== SI ? SI : KI[4]).trim(),
-                           eI = (null !== (uI = LI.calls) && void 0 !== uI ? uI : []).find((LI => {
+                         const VV = (null !== (KV = null !== (yV = null !== (IV = fV[1]) && void 0 !== IV ? IV : fV[2]) && void 0 !== yV ? yV : fV[3]) && void 0 !== KV ? KV : fV[4]).trim(),
+                           FV = (null !== (dV = GV.calls) && void 0 !== dV ? dV : []).find((GV => {
```

#### 2009. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21232` → after: `L21248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21248) · [Before (L21232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21232)

```diff
-                             return "giveItem" === LI.name && "onPlayerJoin" === LI.where.split(" > ")[0] && fM(null !== (eI = LI.strings[0]) && void 0 !== eI ? eI : "") === fM(II)
+                             return "giveItem" === GV.name && "onPlayerJoin" === GV.where.split(" > ")[0] && IU(null !== (FV = GV.strings[0]) && void 0 !== FV ? FV : "") === IU(VV)
```

#### 2010. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21266` → after: `L21282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21282) · [Before (L21266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21266)

```diff
-                             const LI = AI.indexOf(`\`${II}\``);
+                             const GV = kV.indexOf(`\`${VV}\``);
```

#### 2011. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21269` → after: `L21285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21285) · [Before (L21269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21269)

```diff
-                           const LI = (0, Ea.e)(AI, new RegExp(`${(0,Va.g)(II)}(?![\\w$])`), Ea.k)[0];
+                           const GV = (0, Hl.d)(kV, new RegExp(`${(0,Pl.f)(VV)}(?![\\w$])`), Hl.k)[0];
```

#### 2012. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21307` → after: `L21323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21323) · [Before (L21307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21307)

```diff
-                             XI = (0, zG.e)(LI.constants);
+                             iV = (0, qI.c)(GV.constants);
```

#### 2013. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21316` → after: `L21332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21332) · [Before (L21316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21316)

```diff
-                               value: (0, zG.w)(KI)
+                               value: (0, qI.u)(fV)
```

#### 2014. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21319` → after: `L21335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21335) · [Before (L21319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21319)

```diff
-                             const LI = (0, zG.z)(aI, XI);
+                             const GV = (0, qI.A)(lV, iV);
```

#### 2015. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21328` → after: `L21344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21344) · [Before (L21328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21328)

```diff
-                         return (null !== (LI = II.messages) && void 0 !== LI ? LI : []).some((II => {
+                         return (null !== (GV = VV.messages) && void 0 !== GV ? GV : []).some((VV => {
```

#### 2016. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21358-L21359` → after: `L21374-L21375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21374-L21375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21374-L21375) · [Before (L21358-L21359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21358-L21359)

```diff
-                       lM = new RegExp(String.raw`\b(${FM})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                       nM = new RegExp(String.raw`\b(${FM})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                       mU = new RegExp(String.raw`\b(${BU})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                       DU = new RegExp(String.raw`\b(${BU})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2017. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21368-L21369` → after: `L21384-L21385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21384-L21385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21384-L21385) · [Before (L21368-L21369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21368-L21369)

```diff
-                       const eI = (0, Va.g)(LI.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${eI}(?![\\p{L}\\p{N}])`, "u").test(function(II) {
+                       const FV = (0, Pl.f)(GV.toLowerCase());
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${FV}(?![\\p{L}\\p{N}])`, "u").test(function(VV) {
```

#### 2018. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21377` → after: `L21393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21393) · [Before (L21377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21377)

```diff
-                       for (let XI = LI.start + 1; XI < LI.end; XI++) Kf.test(II[XI]) ? AI = !AI : AI && eI.push(XI);
+                       for (let iV = GV.start + 1; iV < GV.end; iV++) Xy.test(VV[iV]) ? kV = !kV : kV && FV.push(iV);
```

#### 2019. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21388` → after: `L21404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21404) · [Before (L21388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21388)

```diff
-                             return void 0 === SI || NM(eI, `${XI} Potion`) ? II : `api.applyEffect(${LI}, ${AI}${SI}${AI}, ${dM}, { inbuiltLevel: ${aI&&wM.has(KI)?2:1} })`
+                             return void 0 === KV || EU(FV, `${iV} Potion`) ? VV : `api.applyEffect(${GV}, ${kV}${KV}${kV}, ${tU}, { inbuiltLevel: ${lV&&AU.has(fV)?2:1} })`
```

#### 2020. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21398` → after: `L21414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21414) · [Before (L21398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21398)

```diff
-                         for (let AI = LI.start + 1; AI < LI.end; AI++) eI.has(AI) || Kf.test(II[AI]) || (II[AI] = II[AI].replace(UM, ((II, LI, eI, AI) => void 0 === LI ? AI : `${LI[0]}${eI}${AI}`)))
+                         for (let kV = GV.start + 1; kV < GV.end; kV++) FV.has(kV) || Xy.test(VV[kV]) || (VV[kV] = VV[kV].replace(cU, ((VV, GV, FV, kV) => void 0 === GV ? kV : `${GV[0]}${FV}${kV}`)))
```

#### 2021. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21421` → after: `L21437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21437) · [Before (L21421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21421)

```diff
-                             fI = null !== KI && void 0 !== KI ? KI : SI;
+                             yV = null !== fV && void 0 !== fV ? fV : KV;
```

#### 2022. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21425-L21427` → after: `L21441-L21443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21441-L21443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21441-L21443) · [Before (L21425-L21427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21425-L21427)

```diff
-                           if (!(null !== KI ? !NM(AI, GI.replace(/^the\s+/i, "")) : !OM.test(yI) && !NM(AI, yI) && !NM(`${eI.from}\n${eI.to}`, yI))) return II;
-                           const TI = `${aI.slice(0,fI.index)}${fI[1]}${XI}${aI.slice(fI.index+fI[0].length)}`;
-                           return TI.includes(LI) ? II : (uI.set(aI, TI), `${LI}${TI}${LI}`)
+                           if (!(null !== fV ? !EU(kV, IV.replace(/^the\s+/i, "")) : !UU.test(XV) && !EU(kV, XV) && !EU(`${FV.from}\n${FV.to}`, XV))) return VV;
+                           const MV = `${lV.slice(0,yV.index)}${yV[1]}${iV}${lV.slice(yV.index+yV[0].length)}`;
+                           return MV.includes(GV) ? VV : (dV.set(lV, MV), `${GV}${MV}${GV}`)
```

#### 2023. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21438` → after: `L21454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21454) · [Before (L21438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21438)

```diff
-                           for (const [LI, eI] of uI) II[TI] = II[TI].split(`"${LI}"`).join(`"${eI}"`);
+                           for (const [GV, FV] of dV) VV[MV] = VV[MV].split(`"${GV}"`).join(`"${FV}"`);
```

#### 2024. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21446` → after: `L21462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21462) · [Before (L21446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21446)

```diff
-                         const eI = `${(0,Va.g)(II)}(?![\\w$])`,
+                         const FV = `${(0,Pl.f)(VV)}(?![\\w$])`,
```

#### 2025. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21448` → after: `L21464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21464) · [Before (L21448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21448)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${AI}${eI}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${AI}${eI}`), new RegExp(`(?:^|[^\\w$.])${eI}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${kV}${FV}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${kV}${FV}`), new RegExp(`(?:^|[^\\w$.])${FV}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
```

#### 2026. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21457` → after: `L21473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21473) · [Before (L21457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21457)

```diff
-                       const XI = Math.min((0, Va.M)(II, LI), eI);
+                       const iV = Math.min((0, Pl.O)(VV, GV), FV);
```

#### 2027. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21461` → after: `L21477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21477) · [Before (L21461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21461)

```diff
-                         fI = (0, Va.M)(SI, 0),
+                         yV = (0, Pl.O)(KV, 0),
```

#### 2028. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21466-L21467` → after: `L21482-L21483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21482-L21483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21482-L21483) · [Before (L21466-L21467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21466-L21467)

```diff
-                         yI = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(GI) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(GI) && uI.some((II => new RegExp(`\\b${II}`, "i").test(GI)));
-                       return "" !== SI.trim() && yI && (aI = `${aI} ${GI}`, KI = XI + fI), {
+                         XV = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(IV) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(IV) && dV.some((VV => new RegExp(`\\b${VV}`, "i").test(IV)));
+                       return "" !== KV.trim() && XV && (lV = `${lV} ${IV}`, fV = iV + yV), {
```

#### 2029. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21478` → after: `L21494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21494) · [Before (L21478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21478)

```diff
-                         const KI = null !== (XI = null === (aI = eI[AI + 1]) || void 0 === aI ? void 0 : aI.start) && void 0 !== XI ? XI : II.length,
+                         const fV = null !== (iV = null === (lV = FV[kV + 1]) || void 0 === lV ? void 0 : lV.start) && void 0 !== iV ? iV : VV.length,
```

#### 2030. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21502-L21503` → after: `L21518-L21519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21518-L21519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21518-L21519) · [Before (L21502-L21503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21502-L21503)

```diff
-                       const LI = `\`${II.event}\``;
-                       return II.clusterShare >= 90 ? `where your ${LI} events happen` : II.clusterShare >= 50 ? `where most of your ${LI} events happen` : `where the most ${LI} events happen`
+                       const GV = `\`${VV.event}\``;
+                       return VV.clusterShare >= 90 ? `where your ${GV} events happen` : VV.clusterShare >= 50 ? `where most of your ${GV} events happen` : `where the most ${GV} events happen`
```

#### 2031. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21512-L21513` → after: `L21528-L21529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21528-L21529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21528-L21529) · [Before (L21512-L21513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21512-L21513)

```diff
-                       const KI = (null !== (AI = null === (XI = II.match(/`/g)) || void 0 === XI ? void 0 : XI.length) && void 0 !== AI ? AI : 0) % 2 === 1,
-                         SI = !kM.test(II) || /\/\/|\/\*/.test(II) || KI ? null : null !== (aI = (0, Ea.e)(II, bM, (0, Ea.i)("\\w."))[0]) && void 0 !== aI ? aI : null;
+                       const fV = (null !== (kV = null === (iV = VV.match(/`/g)) || void 0 === iV ? void 0 : iV.length) && void 0 !== kV ? kV : 0) % 2 === 1,
+                         KV = !QU.test(VV) || /\/\/|\/\*/.test(VV) || fV ? null : null !== (lV = (0, Hl.d)(VV, hU, (0, Hl.i)("\\w."))[0]) && void 0 !== lV ? lV : null;
```

#### 2032. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21521` → after: `L21537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21537) · [Before (L21521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21521)

```diff
-                           return 1 !== AI.length ? null : `your ${"spawn"===AI[0].place?"spawn point":"lobby"} from ${AI[0].from}`
+                           return 1 !== kV.length ? null : `your ${"spawn"===kV[0].place?"spawn point":"lobby"} from ${kV[0].from}`
```

#### 2033. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21523` → after: `L21539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21539) · [Before (L21523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21523)

```diff
-                       return null === GI ? II : (eI.add(fI), `${II.trimEnd()} // ${GI}`)
+                       return null === IV ? VV : (FV.add(yV), `${VV.trimEnd()} // ${IV}`)
```

#### 2034. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21527-L21528` → after: `L21543-L21544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21543-L21544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21543-L21544) · [Before (L21527-L21528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21527-L21528)

```diff
-                       const [eI, AI] = II.event.split(": "), XI = (0, Va.A)(eI).every((II => "death" === EJ(II))) ? void 0 === AI || "" === AI ? "deaths" : "fall" === EJ(AI) ? "falls" : `${AI} deaths` : `\`${II.event}\` events`;
-                       return LI || "" === II.category ? XI : `${XI} in ${II.category}`
+                       const [FV, kV] = VV.event.split(": "), iV = (0, Pl.z)(FV).every((VV => "death" === xe(VV))) ? void 0 === kV || "" === kV ? "deaths" : "fall" === xe(kV) ? "falls" : `${kV} deaths` : `\`${VV.event}\` events`;
+                       return GV || "" === VV.category ? iV : `${iV} in ${VV.category}`
```

#### 2035. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21555` → after: `L21571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21571) · [Before (L21555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21555)

```diff
-                         const KI = II.markdown.split("\n").map((II => Kf.test(II) ? (eI = !eI, II) : eI ? aN(II, LI, AI) : /^\s*#/.test(II) ? II : function(II, LI, eI) {
+                         const fV = VV.markdown.split("\n").map((VV => Xy.test(VV) ? (FV = !FV, VV) : FV ? fJ(VV, GV, kV) : /^\s*#/.test(VV) ? VV : function(VV, GV, FV) {
```

#### 2036. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21567` → after: `L21583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21583) · [Before (L21567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21567)

```diff
-                                   SI = !/[\w$]/.test(null !== (eI = II[aI]) && void 0 !== eI ? eI : "") && !(/^[\w$]/.test(LI) && /[\w$]/.test(null !== (AI = II[XI - 1]) && void 0 !== AI ? AI : "")),
+                                   KV = !/[\w$]/.test(null !== (FV = VV[lV]) && void 0 !== FV ? FV : "") && !(/^[\w$]/.test(GV) && /[\w$]/.test(null !== (kV = VV[iV - 1]) && void 0 !== kV ? kV : "")),
```

#### 2037. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21582` → after: `L21598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21598) · [Before (L21582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21582)

```diff
-                               text: ` (${fI.note})`
+                               text: ` (${yV.note})`
```

#### 2038. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21602` → after: `L21618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21618) · [Before (L21602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21602)

```diff
-                                 text: ` (the spot with the most ${KN(yI,eI.isOneCategory)})`
+                                 text: ` (the spot with the most ${KJ(XV,FV.isOneCategory)})`
```

#### 2039. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21614` → after: `L21630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21630) · [Before (L21614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21614)

```diff
-                         return aI ||= KI !== II.markdown, KI === II.markdown ? II : {
+                         return lV ||= fV !== VV.markdown, fV === VV.markdown ? VV : {
```

#### 2040. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21628-L21629` → after: `L21644-L21645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21644-L21645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21644-L21645) · [Before (L21628-L21629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21628-L21629)

```diff
-                       HN = new RegExp(String.raw`^\s*,?\s*${TN}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       vN = new RegExp(String.raw`\b${TN}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       jJ = new RegExp(String.raw`^\s*,?\s*${LJ}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       RJ = new RegExp(String.raw`\b${LJ}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2041. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21632-L21633` → after: `L21648-L21649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21648-L21649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21648-L21649) · [Before (L21632-L21633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21632-L21633)

```diff
-                       BN = new RegExp(String.raw`${JN}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       hN = new RegExp(String.raw`${JN}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       YJ = new RegExp(String.raw`${gJ}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       wJ = new RegExp(String.raw`${gJ}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2042. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21638-L21639` → after: `L21654-L21655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21654-L21655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21654-L21655) · [Before (L21638-L21639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21638-L21639)

```diff
-                         [new RegExp(String.raw`(${zN})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${zN}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${OJ})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${OJ}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2043. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21656` → after: `L21672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21672) · [Before (L21656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21656)

```diff
-                       if (1 !== new Set(XI.map((II => `${II.category}\n${wN(II.event)}`))).size) return null;
+                       if (1 !== new Set(iV.map((VV => `${VV.category}\n${AJ(VV.event)}`))).size) return null;
```

#### 2044. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21658` → after: `L21674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21674) · [Before (L21658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21658)

```diff
-                         KI = (0, Va.A)(aI).map(EJ).includes(AI),
+                         fV = (0, Pl.z)(lV).map(xe).includes(kV),
```

#### 2045. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21671-L21672` → after: `L21687-L21688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21687-L21688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21687-L21688) · [Before (L21671-L21672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21671-L21672)

```diff
-                               eI = `${II.x},${II.z}`,
-                               uI = null !== (aI = AI.get(eI)) && void 0 !== aI ? aI : {
+                               FV = `${VV.x},${VV.z}`,
+                               dV = null !== (lV = kV.get(FV)) && void 0 !== lV ? lV : {
```

#### 2046. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21678` → after: `L21694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21694) · [Before (L21678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21678)

```diff
-                                 y: null !== (KI = II.y) && void 0 !== KI ? KI : 0,
+                                 y: null !== (fV = VV.y) && void 0 !== fV ? fV : 0,
```

#### 2047. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21682` → after: `L21698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21698) · [Before (L21682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21682)

```diff
-                             if (uI.count += LI, uI.sumX += (null !== (SI = II.centreX) && void 0 !== SI ? SI : II.x + XI) * LI, uI.sumZ += (null !== (fI = II.centreZ) && void 0 !== fI ? fI : II.z + XI) * LI, LI > uI.yCount) uI.y = null !== (GI = II.y) && void 0 !== GI ? GI : 0, u … [truncated]
+                             if (dV.count += GV, dV.sumX += (null !== (KV = VV.centreX) && void 0 !== KV ? KV : VV.x + iV) * GV, dV.sumZ += (null !== (yV = VV.centreZ) && void 0 !== yV ? yV : VV.z + iV) * GV, GV > dV.yCount) dV.y = null !== (IV = VV.y) && void 0 !== IV ? IV : 0, d … [truncated]
```

#### 2048. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21722` → after: `L21738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21738) · [Before (L21722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21722)

```diff
-                         return LI ? AB(II) : `x ${Math.round(II.centreX)}, z ${Math.round(II.centreZ)}`
+                         return GV ? yg(VV) : `x ${Math.round(VV.centreX)}, z ${Math.round(VV.centreZ)}`
```

#### 2049. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21727` → after: `L21743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21743) · [Before (L21727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21727)

```diff
-                         return LI === eI ? `${LI}` : `${LI} to ${eI}`
+                         return GV === FV ? `${GV}` : `${GV} to ${FV}`
```

#### 2050. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21729` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21745) · [Before (L21729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21729)

```diff
-                       return `x ${AI(eI.map((II=>Math.round(II.centreX))))}, z ${AI(eI.map((II=>Math.round(II.centreZ))))}`
+                       return `x ${kV(FV.map((VV=>Math.round(VV.centreX))))}, z ${kV(FV.map((VV=>Math.round(VV.centreZ))))}`
```

#### 2051. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21738` → after: `L21754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21754) · [Before (L21738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21738)

```diff
-                       }, aI = LI.reduce(((II, LI) => XI(LI) < XI(II) ? LI : II));
+                       }, lV = GV.reduce(((VV, GV) => iV(GV) < iV(VV) ? GV : VV));
```

#### 2052. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21750` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21766) · [Before (L21750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21750)

```diff
-                           for (const AI of LI) null !== AI.event && AI.words.includes(II) && eI.set(`${AI.category}\n${wN(AI.event)}`, II)
+                           for (const kV of GV) null !== kV.event && kV.words.includes(VV) && FV.set(`${kV.category}\n${AJ(kV.event)}`, VV)
```

#### 2053. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21790` → after: `L21806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21806) · [Before (L21790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21790)

```diff
-                         const uI = 0 === LI.length ? fI : function(II, LI, eI, AI) {
+                         const dV = 0 === GV.length ? yV : function(VV, GV, FV, kV) {
```

#### 2054. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21830` → after: `L21846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21846) · [Before (L21830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21830)

```diff
-                                       SI = II.slice(0, pI) + wI.slice(null !== (HI = null === KI || void 0 === KI ? void 0 : KI[0].length) && void 0 !== HI ? HI : 0);
+                                       KV = VV.slice(0, wV) + qV.slice(null !== (LV = null === fV || void 0 === fV ? void 0 : fV[0].length) && void 0 !== LV ? LV : 0);
```

#### 2055. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21835` → after: `L21851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21851) · [Before (L21835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21835)

```diff
-                                         fI = null === KI || eI ? "" : XI ? null !== (vI = KI[1]) && void 0 !== vI ? vI : "" : `${null!==(cI=KI[1])&&void 0!==cI?cI:""}, where ${LI.clusterShare}% of \`${LI.event}\` events happen`;
+                                         yV = null === fV || FV ? "" : iV ? null !== (jV = fV[1]) && void 0 !== jV ? jV : "" : `${null!==(RV=fV[1])&&void 0!==RV?RV:""}, where ${GV.clusterShare}% of \`${GV.event}\` events happen`;
```

#### 2056. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21847-L21848` → after: `L21863-L21864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21863-L21864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21863-L21864) · [Before (L21847-L21848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21847-L21848)

```diff
-                                     UI = null !== (SI = null === mI || void 0 === mI ? void 0 : mI[1]) && void 0 !== SI ? SI : null === (fI = vN.exec(CI)) || void 0 === fI ? void 0 : fI[1],
-                                     sI = null !== (GI = null === (uI = lN.exec(wI.slice(null !== (yI = null === mI || void 0 === mI ? void 0 : mI[0].length) && void 0 !== yI ? yI : 0))) || void 0 === uI ? void 0 : uI[1]) && void 0 !== GI ? GI : "",
+                                     TV = null !== (KV = null === AV || void 0 === AV ? void 0 : AV[1]) && void 0 !== KV ? KV : null === (yV = RJ.exec(tV)) || void 0 === yV ? void 0 : yV[1],
+                                     cV = null !== (IV = null === (dV = mJ.exec(qV.slice(null !== (XV = null === AV || void 0 === AV ? void 0 : AV[0].length) && void 0 !== XV ? XV : 0))) || void 0 === dV ? void 0 : dV[1]) && void 0 !== IV ? IV : "",
```

#### 2057. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21853` → after: `L21869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21869) · [Before (L21853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21853)

```diff
-                                       return DN(II, pI, zI + (null !== (LI = null === mI || void 0 === mI ? void 0 : mI[0].length) && void 0 !== LI ? LI : 0), WI, AI)
+                                       return CJ(VV, wV, oV + (null !== (GV = null === AV || void 0 === AV ? void 0 : AV[0].length) && void 0 !== GV ? GV : 0), pV, kV)
```

#### 2058. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21887` → after: `L21903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21903) · [Before (L21887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21887)

```diff
-                                     to: ` at ${sN(KI,!1)}`,
+                                     to: ` at ${pJ(fV,!1)}`,
```

#### 2059. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21963` → after: `L21979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21979) · [Before (L21963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21963)

```diff
-                             return null === LI ? null : "-" === II.text ? -LI : LI
+                             return null === GV ? null : "-" === VV.text ? -GV : GV
```

#### 2060. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21979` → after: `L21995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L21995) · [Before (L21979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21979)

```diff
-                             II = LI ? II / aI : II * aI
+                             VV = GV ? VV / lV : VV * lV
```

#### 2061. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21990` → after: `L22006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22006) · [Before (L21990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21990)

```diff
-                             II = LI ? II - XI : II + XI
+                             VV = GV ? VV - iV : VV + iV
```

#### 2062. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21995` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22011) · [Before (L21995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L21995)

```diff
-                       return null !== SI && eI === LI.length && Number.isFinite(SI) ? SI : null
+                       return null !== KV && FV === GV.length && Number.isFinite(KV) ? KV : null
```

#### 2063. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22001` → after: `L22017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22017) · [Before (L22001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22001)

```diff
-                     const ZN = `\\b(${KG})\\b`,
+                     const uJ = `\\b(${II})\\b`,
```

#### 2064. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22003-L22004` → after: `L22019-L22020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22019-L22020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22019-L22020) · [Before (L22003-L22004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22003-L22004)

```diff
-                       QN = new RegExp(`${ZN}${`((?:(?!\\b(?:${KG})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${jN}\\s+to\\s+|${jN}\\s*(?:\u2192|->)\\s*)${jN}`, "gi"),
-                       iN = new RegExp(`${ZN}[*_]*\\s+${jN}\\s+to\\s+${jN}`, "gi"),
+                       ZJ = new RegExp(`${uJ}${`((?:(?!\\b(?:${II})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${rJ}\\s+to\\s+|${rJ}\\s*(?:\u2192|->)\\s*)${rJ}`, "gi"),
+                       WJ = new RegExp(`${uJ}[*_]*\\s+${rJ}\\s+to\\s+${rJ}`, "gi"),
```

#### 2065. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22021` → after: `L22037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22037) · [Before (L22021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22021)

```diff
-                         if ((null !== (LI = II.slice(0, fI).match(/`/g)) && void 0 !== LI ? LI : []).length % 2 === 1) return SI;
+                         if ((null !== (GV = VV.slice(0, yV).match(/`/g)) && void 0 !== GV ? GV : []).length % 2 === 1) return KV;
```

#### 2066. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22023` → after: `L22039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22039) · [Before (L22023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22023)

```diff
-                         return null === uI || uI === SI ? SI : (AI++, uI)
+                         return null === dV || dV === KV ? KV : (kV++, dV)
```

#### 2067. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22044` → after: `L22060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22060) · [Before (L22044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22044)

```diff
-                         for (const AI of null !== (eI = null === II || void 0 === II ? void 0 : II.constants) && void 0 !== eI ? eI : []) {
+                         for (const kV of null !== (FV = null === VV || void 0 === VV ? void 0 : VV.constants) && void 0 !== FV ? FV : []) {
```

#### 2068. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22057` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22073) · [Before (L22057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22057)

```diff
-                             const [eI, AI, XI, aI, KI, SI] = II, fI = null !== aI && void 0 !== aI ? aI : KI;
+                             const [FV, kV, iV, lV, fV, KV] = VV, yV = null !== lV && void 0 !== lV ? lV : fV;
```

#### 2069. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22069` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22085) · [Before (L22069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22069)

```diff
-                               GI = EN.test(fI) ? null !== (AI = eI.get(fI)) && void 0 !== AI ? AI : null : MN(KI),
+                               IV = SJ.test(yV) ? null !== (kV = FV.get(yV)) && void 0 !== kV ? kV : null : JJ(fV),
```

#### 2070. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22076` → after: `L22092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22092) · [Before (L22076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22076)

```diff
-                         markdown: 0 === XI ? II : aI.join("\n"),
+                         markdown: 0 === iV ? VV : lV.join("\n"),
```

#### 2071. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22092` → after: `L22108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22108) · [Before (L22092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22092)

```diff
-                         return bN(II) && (null !== (LI = II.match(/\p{L}/gu)) && void 0 !== LI ? LI : []).length >= 4
+                         return hJ(VV) && (null !== (GV = VV.match(/\p{L}/gu)) && void 0 !== GV ? GV : []).length >= 4
```

#### 2072. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22098` → after: `L22114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22114) · [Before (L22098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22098)

```diff
-                           return II.length < gN ? null : `${II.replace(/\.+$/,"")}\u2026`
+                           return VV.length < zJ ? null : `${VV.replace(/\.+$/,"")}\u2026`
```

#### 2073. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22103` → after: `L22119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22119) · [Before (L22103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22103)

```diff
-                         return `${(XI>qN/2?AI.slice(0,XI):AI).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(iV>sJ/2?kV.slice(0,iV):kV).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2074. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22106` → after: `L22122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22122) · [Before (L22106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22106)

```diff
-                         words: `"${LI}"`,
+                         words: `"${GV}"`,
```

#### 2075. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22124` → after: `L22140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22140) · [Before (L22124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22124)

```diff
-                           return null !== (LI = II.messages) && void 0 !== LI ? LI : II.playerText.map((II => ({
+                           return null !== (GV = VV.messages) && void 0 !== GV ? GV : VV.playerText.map((VV => ({
```

#### 2076. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22148` → after: `L22164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22164) · [Before (L22148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22148)

```diff
-                       const XI = oN(null !== (LI = II.messages) && void 0 !== LI ? LI : [], (II => {
+                       const iV = VE(null !== (GV = VV.messages) && void 0 !== GV ? GV : [], (VV => {
```

#### 2077. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22152` → after: `L22168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22168) · [Before (L22152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22152)

```diff
-                         return "onPlayerJoin" === (0, ny.j)(LI)
+                         return "onPlayerJoin" === (0, EX.i)(GV)
```

#### 2078. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22159` → after: `L22175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22175) · [Before (L22159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22159)

```diff
-                       const eI = oN(null !== (LI = II.messages) && void 0 !== LI ? LI : [], (II => {
+                       const FV = VE(null !== (GV = VV.messages) && void 0 !== GV ? GV : [], (VV => {
```

#### 2079. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22164` → after: `L22180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22180) · [Before (L22164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22164)

```diff
-                         return "onPlayerJoin" !== (0, ny.j)(eI) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(LI)
+                         return "onPlayerJoin" !== (0, EX.i)(FV) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(GV)
```

#### 2080. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22172` → after: `L22188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22188) · [Before (L22172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22172)

```diff
-                       const eI = oN(null !== (LI = II.messages) && void 0 !== LI ? LI : [], (II => {
+                       const FV = VE(null !== (GV = VV.messages) && void 0 !== GV ? GV : [], (VV => {
```

#### 2081. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22177` → after: `L22193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22193) · [Before (L22177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22177)

```diff
-                         return eZ.test((0, ny.j)(eI)) || /\b(?:got you|you died|eliminated)\b/i.test(LI)
+                         return kE.test((0, EX.i)(FV)) || /\b(?:got you|you died|eliminated)\b/i.test(GV)
```

#### 2082. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22189` → after: `L22205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22205) · [Before (L22189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22189)

```diff
-                             values: (null !== (LI = II[2]) && void 0 !== LI ? LI : "").split(/,\s*/).filter((II => "" !== II.trim()))
+                             values: (null !== (GV = VV[2]) && void 0 !== GV ? GV : "").split(/,\s*/).filter((VV => "" !== VV.trim()))
```

#### 2083. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22193` → after: `L22209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22209) · [Before (L22193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22193)

```diff
-                       return eI.length > 0 ? eI : II.events
+                       return FV.length > 0 ? FV : VV.events
```

#### 2084. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22212` → after: `L22228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22228) · [Before (L22212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22212)

```diff
-                           return 0 === eI.length ? null : eI.length < II.length ? `${eI.join(", ")}, \u2026` : eI.join(", ")
+                           return 0 === FV.length ? null : FV.length < VV.length ? `${FV.join(", ")}, \u2026` : FV.join(", ")
```

#### 2085. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22215` → after: `L22231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22231) · [Before (L22215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22215)

```diff
-                         words: `(${AI})`,
+                         words: `(${kV})`,
```

#### 2086. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22242` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22258) · [Before (L22242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22242)

```diff
-                         words: `${AI.replace(/(^|\s)([a-z])/g,((II,LI,eI)=>LI+eI.toUpperCase()))}${/\bboss$/.test(AI)?"":" boss"}`,
+                         words: `${kV.replace(/(^|\s)([a-z])/g,((VV,GV,FV)=>GV+FV.toUpperCase()))}${/\bboss$/.test(kV)?"":" boss"}`,
```

#### 2087. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22251` → after: `L22267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22267) · [Before (L22251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22251)

```diff
-                       TZ = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${yZ}?|(?:ROUND|MATCH|GAME)${yZ}|TIME_?LIMIT${yZ}?)$`),
+                       LE = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${ME}?|(?:ROUND|MATCH|GAME)${ME}|TIME_?LIMIT${ME}?)$`),
```

#### 2088. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22260` → after: `L22276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22276) · [Before (L22260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22260)

```diff
-                         aI = /MS\b|MILLI/.test(XI) || /\*\s*1000\b/.test(LI) ? AI / 1e3 : /SEC/.test(XI) ? AI : /MIN/.test(XI) ? 60 * AI : null;
+                         lV = /MS\b|MILLI/.test(iV) || /\*\s*1000\b/.test(GV) ? kV / 1e3 : /SEC/.test(iV) ? kV : /MIN/.test(iV) ? 60 * kV : null;
```

#### 2089. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22262` → after: `L22278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22278) · [Before (L22262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22262)

```diff
-                       if (aI < 60) return `${aI} second${1===aI?"":"s"}`;
+                       if (lV < 60) return `${lV} second${1===lV?"":"s"}`;
```

#### 2090. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22264` → after: `L22280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22280) · [Before (L22264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22264)

```diff
-                       return Number.isInteger(2 * KI) ? `${KI} minute${1===KI?"":"s"}` : null
+                       return Number.isInteger(2 * fV) ? `${fV} minute${1===fV?"":"s"}` : null
```

#### 2091. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22282` → after: `L22298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22298) · [Before (L22282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22282)

```diff
-                         words: `\`${AI} = ${XI}\``,
+                         words: `\`${kV} = ${iV}\``,
```

#### 2092. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22326-L22327` → after: `L22342-L22343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22342-L22343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22342-L22343) · [Before (L22326-L22327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22326-L22327)

```diff
-                           TI = `${yI?"Your":"your"} ${GI} ${eI.words}`
-                         } else if ("boss" === LI) TI = `${fI} ${GI}${eI.words}`;
+                           MV = `${XV?"Your":"your"} ${IV} ${FV.words}`
+                         } else if ("boss" === GV) MV = `${yV} ${IV}${FV.words}`;
```

#### 2093. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22330` → after: `L22346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22346) · [Before (L22330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22330)

```diff
-                           const LI = null !== (XI = eI.length) && void 0 !== XI ? XI : null,
+                           const GV = null !== (iV = FV.length) && void 0 !== iV ? iV : null,
```

#### 2094. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22332-L22335` → after: `L22348-L22351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22348-L22351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22348-L22351) · [Before (L22332-L22335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22332-L22335)

```diff
-                             aI = null !== AI && (0, Ea.e)(II, new RegExp(`${AI.replace(".","\\.")}(?![\\d.])`), (0, Ea.i)("\\d.")).length > 0;
-                           TI = `${fI} ${GI} (${null===LI||aI?eI.words:`${eI.words.slice(0,-1)} // ${LI}\``})`
-                         } else TI = `${yI?"Your":"your"} ${GI} (${eI.words})`;
-                         return `${II.slice(0,KI)}${TI}${II.slice(SI)}`
+                             lV = null !== kV && (0, Hl.d)(VV, new RegExp(`${kV.replace(".","\\.")}(?![\\d.])`), (0, Hl.i)("\\d.")).length > 0;
+                           MV = `${yV} ${IV} (${null===GV||lV?FV.words:`${FV.words.slice(0,-1)} // ${GV}\``})`
+                         } else MV = `${XV?"Your":"your"} ${IV} (${FV.words})`;
+                         return `${VV.slice(0,fV)}${MV}${VV.slice(KV)}`
```

#### 2095. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22407` → after: `L22423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22423) · [Before (L22407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22407)

```diff
-                       return II.length > wZ ? `${(0,Va.l)(II,wZ-1).trimEnd()}\u2026` : II
+                       return VV.length > AE ? `${(0,Pl.k)(VV,AE-1).trimEnd()}\u2026` : VV
```

#### 2096. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22412-L22413` → after: `L22428-L22429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22428-L22429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22428-L22429) · [Before (L22412-L22413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22412-L22413)

```diff
-                       const aI = null !== (eI = II.messages) && void 0 !== eI ? eI : [],
-                         KI = aI.find((II => "onPlayerJoin" === (0, ny.j)(II.where))),
+                       const lV = null !== (FV = VV.messages) && void 0 !== FV ? FV : [],
+                         fV = lV.find((VV => "onPlayerJoin" === (0, EX.i)(VV.where))),
```

#### 2097. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22416` → after: `L22432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22432) · [Before (L22416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22416)

```diff
-                           return void 0 === II ? null : null !== (LI = null === (eI = /\bapi\.(\w+)/.exec(II)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : null
+                           return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
```

#### 2098. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22418` → after: `L22434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22434) · [Before (L22418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22418)

```diff
-                       return null !== (AI = null !== (XI = SI.find((II => /\bwelcome\b/i.test(II.text)))) && void 0 !== XI ? XI : SI[0]) && void 0 !== AI ? AI : null
+                       return null !== (kV = null !== (iV = KV.find((VV => /\bwelcome\b/i.test(VV.text)))) && void 0 !== iV ? iV : KV[0]) && void 0 !== kV ? kV : null
```

#### 2099. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22446` → after: `L22462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22462) · [Before (L22446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22446)

```diff
-                           SI = null === KI ? LI : LI.slice(KI[0].length);
+                           KV = null === fV ? GV : GV.slice(fV[0].length);
```

#### 2100. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22448` → after: `L22464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22464) · [Before (L22448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22448)

```diff
-                           ZZ.test(SI) || !AI.isAddStep(SI) ? aI.push(LI) : XI || (aI.push(`${KI[1]}${AI.change}`), XI = !0);
+                           uE.test(KV) || !kV.isAddStep(KV) ? lV.push(GV) : iV || (lV.push(`${fV[1]}${kV.change}`), iV = !0);
```

#### 2101. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22451` → after: `L22467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22467) · [Before (L22451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22451)

```diff
-                         const fI = (0, Ea.y)(SI, /\s+(?=[A-Z`"])/g, (0, Ea.r)(".!?")).flatMap((II => !AI.isAddSentence(II) || ZZ.test(II) ? [II] : XI ? [] : (XI = !0, [AI.change])));
+                         const yV = (0, Hl.s)(KV, /\s+(?=[A-Z`"])/g, (0, Hl.q)(".!?")).flatMap((VV => !kV.isAddSentence(VV) || uE.test(VV) ? [VV] : iV ? [] : (iV = !0, [kV.change])));
```

#### 2102. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22463` → after: `L22479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22479) · [Before (L22463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22463)

```diff
-                       aI[GI] = `${bc.exec(aI[GI])[1]}replace the line \`${AI.replacedLine}\``;
+                       lV[IV] = `${Fe.exec(lV[IV])[1]}replace the line \`${kV.replacedLine}\``;
```

#### 2103. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22473-L22474` → after: `L22489-L22490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22489-L22490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22489-L22490) · [Before (L22473-L22474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22473-L22474)

```diff
-                           const SI = (null !== (eI = uI.get(XI)) && void 0 !== eI ? eI : 0) + 1;
-                           return uI.set(XI, SI), `${AI[1]}${SI}${AI[3]}${II.slice(AI[0].length)}`
+                           const KV = (null !== (FV = dV.get(iV)) && void 0 !== FV ? FV : 0) + 1;
+                           return dV.set(iV, KV), `${kV[1]}${KV}${kV[3]}${VV.slice(kV[0].length)}`
```

#### 2104. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22498-L22500` → after: `L22514-L22516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22514-L22516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22514-L22516) · [Before (L22498-L22500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22498-L22500)

```diff
-                       rZ = new RegExp(`^,?\\s*(?:that|which)\\s+(${YZ})(?:s|es)?\\b\\s*`, "i"),
-                       RZ = new RegExp(`^,?\\s*(${YZ.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       qZ = new RegExp(`^,?\\s*to\\s+(${YZ})\\b\\s*`, "i");
+                       nE = new RegExp(`^,?\\s*(?:that|which)\\s+(${HE})(?:s|es)?\\b\\s*`, "i"),
+                       xE = new RegExp(`^,?\\s*(${HE.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       sE = new RegExp(`^,?\\s*to\\s+(${HE})\\b\\s*`, "i");
```

#### 2105. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22514` → after: `L22530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22530) · [Before (L22514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22514)

```diff
-                           XI = null !== (eI = xZ[AI]) && void 0 !== eI ? eI : xZ[`${AI}e`];
+                           iV = null !== (FV = PE[kV]) && void 0 !== FV ? FV : PE[`${kV}e`];
```

#### 2106. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22547` → after: `L22563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22563) · [Before (L22547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22547)

```diff
-                         SI = null !== (LI = null === (eI = mZ.exec(KI)) || void 0 === eI ? void 0 : eI[0]) && void 0 !== LI ? LI : "",
+                         KV = null !== (GV = null === (FV = TE.exec(fV)) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : "",
```

#### 2107. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22549` → after: `L22565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22565) · [Before (L22549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22549)

```diff
-                         GI = null !== (AI = null === (XI = UZ.exec(fI)) || void 0 === XI ? void 0 : XI[0]) && void 0 !== AI ? AI : "";
+                         IV = null !== (kV = null === (iV = cE.exec(yV)) || void 0 === iV ? void 0 : iV[0]) && void 0 !== kV ? kV : "";
```

#### 2108. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22551` → after: `L22567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22567) · [Before (L22551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22551)

```diff
-                         head: `${aI[0]}${SI}`,
+                         head: `${lV[0]}${KV}`,
```

#### 2109. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22562` → after: `L22578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22578) · [Before (L22562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22562)

```diff
-                       if (null === aI || VZ.test(null !== (eI = aI[1]) && void 0 !== eI ? eI : "")) return null;
+                       if (null === lV || vE.test(null !== (FV = lV[1]) && void 0 !== FV ? FV : "")) return null;
```

#### 2110. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22566` → after: `L22582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22582) · [Before (L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22566)

```diff
-                       KI = KI.slice(null !== (AI = null === SI || void 0 === SI ? void 0 : SI[0].length) && void 0 !== AI ? AI : 0);
+                       fV = fV.slice(null !== (kV = null === KV || void 0 === KV ? void 0 : KV[0].length) && void 0 !== kV ? kV : 0);
```

#### 2111. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22569-L22572` → after: `L22585-L22588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22585-L22588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22585-L22588) · [Before (L22569-L22572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22569-L22572)

```diff
-                       if (null === fI) return /\bwelcome\b/i.test(null !== (GI = aI[1]) && void 0 !== GI ? GI : "") ? "drop" : null;
-                       const uI = "onPlayerJoin" === (0, ny.j)(LI.where) ? XI.joinStep : "",
-                         yI = `change your welcome message ("${FZ(LI.text)}") so it also ${fI.verb} ${fI.after}`;
-                       return `${XI.head}${uI}${""===uI&&/^[A-Z]/.test(XI.text)?`C${yI.slice(1)}`:yI}`
+                       if (null === yV) return /\bwelcome\b/i.test(null !== (IV = lV[1]) && void 0 !== IV ? IV : "") ? "drop" : null;
+                       const dV = "onPlayerJoin" === (0, EX.i)(GV.where) ? iV.joinStep : "",
+                         XV = `change your welcome message ("${BE(GV.text)}") so it also ${yV.verb} ${yV.after}`;
+                       return `${iV.head}${dV}${""===dV&&/^[A-Z]/.test(iV.text)?`C${XV.slice(1)}`:XV}`
```

#### 2112. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22589` → after: `L22605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22605) · [Before (L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22589)

```diff
-                       const fI = (null !== (AI = null !== (XI = null !== (aI = SI[1]) && void 0 !== aI ? aI : SI[2]) && void 0 !== XI ? XI : SI[3]) && void 0 !== AI ? AI : SI[4]).trim(),
+                       const yV = (null !== (kV = null !== (iV = null !== (lV = KV[1]) && void 0 !== lV ? lV : KV[2]) && void 0 !== iV ? iV : KV[3]) && void 0 !== kV ? kV : KV[4]).trim(),
```

#### 2113. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22600` → after: `L22616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22616) · [Before (L22600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22600)

```diff
-                       return null === yI ? "drop" : `${KI.head}Your shop already has "${fI}": make it ${Lj[yI[1].toLowerCase()]}${uI.slice(yI[0].length)}`
+                       return null === XV ? "drop" : `${fV.head}Your shop already has "${yV}": make it ${Fu[XV[1].toLowerCase()]}${dV.slice(XV[0].length)}`
```

#### 2114. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22611-L22612` → after: `L22627-L22628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22627-L22628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22627-L22628) · [Before (L22611-L22612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22611-L22612)

```diff
-                       const fI = sZ(null !== (eI = null !== (AI = null !== (XI = SI[1]) && void 0 !== XI ? XI : SI[2]) && void 0 !== AI ? AI : SI[3]) && void 0 !== eI ? eI : SI[4]),
-                         GI = (null !== (aI = LI.calls) && void 0 !== aI ? aI : []).flatMap((II => {
+                       const yV = pE(null !== (FV = null !== (kV = null !== (iV = KV[1]) && void 0 !== iV ? iV : KV[2]) && void 0 !== kV ? kV : KV[3]) && void 0 !== FV ? FV : KV[4]),
+                         IV = (null !== (lV = GV.calls) && void 0 !== lV ? lV : []).flatMap((VV => {
```

#### 2115. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22614` → after: `L22630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22630) · [Before (L22614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22614)

```diff
-                           return "giveItem" === II.name && sZ(null !== (LI = II.strings[0]) && void 0 !== LI ? LI : "") === fI ? [(0, ny.j)(II.where)] : []
+                           return "giveItem" === VV.name && pE(null !== (GV = VV.strings[0]) && void 0 !== GV ? GV : "") === yV ? [(0, EX.i)(VV.where)] : []
```

#### 2116. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22621` → after: `L22637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22637) · [Before (L22621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22621)

```diff
-                       return GI.length > 0 && (0 === uI.size ? !yI : [...uI].every((II => GI.includes(II))))
+                       return IV.length > 0 && (0 === dV.size ? !XV : [...dV].every((VV => IV.includes(VV))))
```

#### 2117. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22630` → after: `L22646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22646) · [Before (L22630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22630)

```diff
-                       const SI = (null !== (eI = LI.calls) && void 0 !== eI ? eI : []).filter((II => II.strings.some((II => /leaderboard/i.test(II)))));
+                       const KV = (null !== (FV = GV.calls) && void 0 !== FV ? FV : []).filter((VV => VV.strings.some((VV => /leaderboard/i.test(VV)))));
```

#### 2118. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22634-L22635` → after: `L22650-L22651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22650-L22651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22650-L22651) · [Before (L22634-L22635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22634-L22635)

```diff
-                         return /\bkills?\s*:/i.test(null !== (LI = II.line) && void 0 !== LI ? LI : "")
-                       })) || (null !== (fI = LI.messages) && void 0 !== fI ? fI : []).some((II => {
+                         return /\bkills?\s*:/i.test(null !== (GV = VV.line) && void 0 !== GV ? GV : "")
+                       })) || (null !== (yV = GV.messages) && void 0 !== yV ? yV : []).some((VV => {
```

#### 2119. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22644` → after: `L22660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22660) · [Before (L22644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22644)

```diff
-                         return (null !== (LI = II.line) && void 0 !== LI ? LI : "").toLowerCase().includes(GI)
+                         return (null !== (GV = VV.line) && void 0 !== GV ? GV : "").toLowerCase().includes(IV)
```

#### 2120. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22651` → after: `L22667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22667) · [Before (L22651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22651)

```diff
-                       if (null === LI || void 0 === LI || II.length > Va.r) return {
+                       if (null === GV || void 0 === GV || VV.length > Pl.p) return {
```

#### 2121. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22670-L22671` → after: `L22686-L22687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22686-L22687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22686-L22687) · [Before (L22670-L22671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22670-L22671)

```diff
-                           const uI = (0, yd.z)(SI[0], fI[0].length),
-                             yI = null === uI ? null : (0, yd.t)(SI[0], fI[0].length),
+                           const dV = (0, gO.u)(KV[0], yV[0].length),
+                             XV = null === dV ? null : (0, gO.r)(KV[0], yV[0].length),
```

#### 2122. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22677` → after: `L22693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22693) · [Before (L22677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22677)

```diff
-                           if ((0, yd.c)(vI, cI.text)) return null;
+                           if ((0, gO.e)(jV, RV.text)) return null;
```

#### 2123. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22681` → after: `L22697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22697) · [Before (L22681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22681)

```diff
-                             pI = OZ.test(`${JI}\n${BI}`) || "" !== hI && hI === NZ(cI.text),
+                             wV = UE.test(`${eV}\n${gV}`) || "" !== YV && YV === EE(RV.text),
```

#### 2124. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22684-L22685` → after: `L22700-L22701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22700-L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22700-L22701) · [Before (L22684-L22685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22684-L22685)

```diff
-                           const dI = pI ? vI.trim() : /[.!?]$/.test(cI.text.trim()) ? `${cI.text.trim()} ${zI}` : `${cI.text.trim()}. ${zI}`,
-                             CI = "onPlayerJoin" === (0, ny.j)(cI.where),
+                           const OV = wV ? jV.trim() : /[.!?]$/.test(RV.text.trim()) ? `${RV.text.trim()} ${oV}` : `${RV.text.trim()}. ${oV}`,
+                             tV = "onPlayerJoin" === (0, EX.i)(RV.where),
```

#### 2125. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22688-L22689` → after: `L22704-L22705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22704-L22705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22704-L22705) · [Before (L22688-L22689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22688-L22689)

```diff
-                             UI = `${cI.line.slice(0,wI.start)}${(0,Va.P)(dI,wI.quote)}${cI.line.slice(wI.end)}`,
-                             sI = `Change your welcome message ("${FZ(cI.text)}") to "${dI}".`,
+                             TV = `${RV.line.slice(0,qV.start)}${(0,Pl.S)(OV,qV.quote)}${RV.line.slice(qV.end)}`,
+                             cV = `Change your welcome message ("${BE(RV.text)}") to "${OV}".`,
```

#### 2126. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22697` → after: `L22713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22713) · [Before (L22697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22697)

```diff
-                             newCode: [`${mI}${UI}`],
+                             newCode: [`${AV}${TV}`],
```

#### 2127. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22720` → after: `L22736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22736) · [Before (L22720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22720)

```diff
-                         if (Kf.test(II) && (TI = !TI), !TI && /^##\s/.test(II) && (uI = hI, yI = /track|measure/i.test(II)), null !== SI && hI === SI.start) GI.set(uI, (null !== (cI = GI.get(uI)) && void 0 !== cI ? cI : 0) + 1);
+                         if (Xy.test(VV) && (MV = !MV), !MV && /^##\s/.test(VV) && (dV = YV, XV = /track|measure/i.test(VV)), null !== KV && YV === KV.start) IV.set(dV, (null !== (RV = IV.get(dV)) && void 0 !== RV ? RV : 0) + 1);
```

#### 2128. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22726` → after: `L22742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22742) · [Before (L22726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22726)

```diff
-                         if (GI.set(uI, (null !== (HI = GI.get(uI)) && void 0 !== HI ? HI : 0) + 1), null !== SI && hI > SI.start && hI < SI.end && /^\s*\d+[.)]/.test(II)) {
+                         if (IV.set(dV, (null !== (LV = IV.get(dV)) && void 0 !== LV ? LV : 0) + 1), null !== KV && YV > KV.start && YV < KV.end && /^\s*\d+[.)]/.test(VV)) {
```

#### 2129. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22733-L22734` → after: `L22749-L22750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22749-L22750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22749-L22750) · [Before (L22733-L22734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22733-L22734)

```diff
-                           pI = null !== (vI = null !== aI && void 0 !== aI ? aI : JI) && void 0 !== vI ? vI : null === BI ? null : "drop",
-                           zI = null !== aI ? "drop" === aI ? "welcomeDropped" : "welcomeIdea" : null !== JI ? "drop" === JI ? "shopDropped" : "shopItem" : null !== BI && void 0 !== BI ? BI : "givenDropped";
+                           wV = null !== (jV = null !== lV && void 0 !== lV ? lV : eV) && void 0 !== jV ? jV : null === gV ? null : "drop",
+                           oV = null !== lV ? "drop" === lV ? "welcomeDropped" : "welcomeIdea" : null !== eV ? "drop" === eV ? "shopDropped" : "shopItem" : null !== gV && void 0 !== gV ? gV : "givenDropped";
```

#### 2130. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22746` → after: `L22762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22762) · [Before (L22746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22746)

```diff
-                         if ("drop" === hI.to) JI.set(hI.section, (null !== (BI = JI.get(hI.section)) && void 0 !== BI ? BI : 0) + 1)
+                         if ("drop" === YV.to) eV.set(YV.section, (null !== (gV = eV.get(YV.section)) && void 0 !== gV ? gV : 0) + 1)
```

#### 2131. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22798-L22799` → after: `L22814-L22815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22814-L22815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22814-L22815) · [Before (L22798-L22799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22798-L22799)

```diff
-                       const eI = (0, Va.g)(LI);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${eI}(?![\\p{L}\\p{N}])`, "iu").test(II)
+                       const FV = (0, Pl.f)(GV);
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${FV}(?![\\p{L}\\p{N}])`, "iu").test(VV)
```

#### 2132. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22812-L22813` → after: `L22828-L22829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22828-L22829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22828-L22829) · [Before (L22812-L22813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22812-L22813)

```diff
-                           for (const [KI] of(0, Ea.e)(II, /\/[a-z][\w-]*/gi, (0, Ea.i)("\\w/"))) AI.push(KI);
-                         const XI = (null !== (eI = LI.calls) && void 0 !== eI ? eI : []).flatMap((II => /^createShopItem/.test(II.name) && void 0 !== II.strings[0] ? [II.strings[0]] : [])),
+                           for (const [fV] of(0, Hl.d)(VV, /\/[a-z][\w-]*/gi, (0, Hl.i)("\\w/"))) kV.push(fV);
+                         const iV = (null !== (FV = GV.calls) && void 0 !== FV ? FV : []).flatMap((VV => /^createShopItem/.test(VV.name) && void 0 !== VV.strings[0] ? [VV.strings[0]] : [])),
```

#### 2133. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22827` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22843) · [Before (L22827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22827)

```diff
-                       return II.length > Hj ? `${II.slice(0,Hj-1).trimEnd()}\u2026` : II
+                       return VV.length > ju ? `${VV.slice(0,ju-1).trimEnd()}\u2026` : VV
```

#### 2134. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22831` → after: `L22847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22847) · [Before (L22831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22831)

```diff
-                       return /[.!?]$/.test(II.trim()) ? II.trim() : `${II.trim()}.`
+                       return /[.!?]$/.test(VV.trim()) ? VV.trim() : `${VV.trim()}.`
```

#### 2135. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22844-L22846` → after: `L22860-L22862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22860-L22862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22860-L22862) · [Before (L22844-L22846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22844-L22846)

```diff
-                             KI = aI[1][0] === aI[1][0].toUpperCase() ? `${AI[0].toUpperCase()}${AI.slice(1)}` : AI,
-                             SI = `${null!==(eI=aI[2])&&void 0!==eI?eI:""}${aI[3]}`;
-                           return `${II.slice(0,aI.index)}${KI} "${LI}" to your ${SI}${II.slice(aI.index+aI[0].length)}`
+                             fV = lV[1][0] === lV[1][0].toUpperCase() ? `${kV[0].toUpperCase()}${kV.slice(1)}` : kV,
+                             KV = `${null!==(FV=lV[2])&&void 0!==FV?FV:""}${lV[3]}`;
+                           return `${VV.slice(0,lV.index)}${fV} "${GV}" to your ${KV}${VV.slice(lV.index+lV[0].length)}`
```

#### 2136. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22865-L22866` → after: `L22881-L22882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22881-L22882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22881-L22882) · [Before (L22865-L22866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22865-L22866)

```diff
-                       const uI = (0, yd.z)(SI[0], fI[0].length),
-                         yI = null === uI ? null : (0, yd.t)(SI[0], fI[0].length),
+                       const dV = (0, gO.u)(KV[0], yV[0].length),
+                         XV = null === dV ? null : (0, gO.r)(KV[0], yV[0].length),
```

#### 2137. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22873` → after: `L22889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22889) · [Before (L22873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22873)

```diff
-                         const SI = (null !== (AI = LI.messages) && void 0 !== AI ? AI : []).filter((II => void 0 !== II.line && null !== dj(II.line, II.text) && !II.text.includes("\u2026"))),
+                         const KV = (null !== (kV = GV.messages) && void 0 !== kV ? kV : []).filter((VV => void 0 !== VV.line && null !== tu(VV.line, VV.text) && !VV.text.includes("\u2026"))),
```

#### 2138. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22878` → after: `L22894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22894) · [Before (L22878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22878)

```diff
-                           return null !== (GI = SI.find((LI => LI.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === II))) && void 0 !== GI ? GI : null
+                           return null !== (IV = KV.find((GV => GV.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === VV))) && void 0 !== IV ? IV : null
```

#### 2139. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22882` → after: `L22898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22898) · [Before (L22882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22882)

```diff
-                         const yI = SI.filter((II => (0, ny.j)(II.where) === uI && new RegExp(`\\bapi\\.${eI}\\s*\\(`).test(II.line))),
+                         const XV = KV.filter((VV => (0, EX.i)(VV.where) === dV && new RegExp(`\\bapi\\.${FV}\\s*\\(`).test(VV.line))),
```

#### 2140. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22890` → after: `L22906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22906) · [Before (L22890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22890)

```diff
-                       if (0 === pI.length || !cj.test(`${BI}\n${hI}`)) return null;
+                       if (0 === wV.length || !eu.test(`${gV}\n${YV}`)) return null;
```

#### 2141. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22892` → after: `L22908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22908) · [Before (L22892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22892)

```diff
-                       if ("" === zI || (0, yd.c)(zI, JI.text)) return null;
+                       if ("" === oV || (0, gO.e)(oV, eV.text)) return null;
```

#### 2142. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22895` → after: `L22911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22911) · [Before (L22895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22895)

```diff
-                           if (null === eI) return `${Uj(II)} ${Uj(LI)}`;
+                           if (null === FV) return `${cu(VV)} ${cu(GV)}`;
```

#### 2143. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22897` → after: `L22913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22913) · [Before (L22897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22897)

```diff
-                           return "" === AI ? `${eI[1]} ${Uj(LI)}` : `${eI[1]} ${Uj(LI)} ${AI}`
+                           return "" === kV ? `${FV[1]} ${cu(GV)}` : `${FV[1]} ${cu(GV)} ${kV}`
```

#### 2144. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22901-L22902` → after: `L22917-L22918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22917-L22918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22917-L22918) · [Before (L22901-L22902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22901-L22902)

```diff
-                         mI = `${JI.line.slice(0,CI.start)}${(0,Va.P)(dI,CI.quote)}${JI.line.slice(CI.end)}`,
-                         UI = `Change your ${/\bwelcome\b/i.test(JI.text)?`welcome message ("${mj(JI.text)}")`:`"${mj(JI.text)}" message in ${(0,ny.j)(JI.where)}`} so it also says "${zI}".`,
+                         AV = `${eV.line.slice(0,tV.start)}${(0,Pl.S)(OV,tV.quote)}${eV.line.slice(tV.end)}`,
+                         TV = `Change your ${/\bwelcome\b/i.test(eV.text)?`welcome message ("${Tu(eV.text)}")`:`"${Tu(eV.text)}" message in ${(0,EX.i)(eV.where)}`} so it also says "${oV}".`,
```

#### 2145. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22911` → after: `L22927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22927) · [Before (L22911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22911)

```diff
-                         newCode: [`${wI}${mI}`],
+                         newCode: [`${qV}${AV}`],
```

#### 2146. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22919` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22935) · [Before (L22919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22919)

```diff
-                         null !== LI && null !== AI && (II[FI] = `${LI[0]}${AI[1]}${UI}`)
+                         null !== GV && null !== kV && (VV[aV] = `${GV[0]}${kV[1]}${TV}`)
```

#### 2147. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22937` → after: `L22953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22953) · [Before (L22937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22937)

```diff
-                       const [, XI, aI, KI, SI, fI] = AI, GI = (null !== (eI = LI.messages) && void 0 !== eI ? eI : []).find((II => zj(II.text) === zj(SI)));
+                       const [, iV, lV, fV, KV, yV] = kV, IV = (null !== (FV = GV.messages) && void 0 !== FV ? FV : []).find((VV => Ou(VV.text) === Ou(KV)));
```

#### 2148. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22940` → after: `L22956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22956) · [Before (L22940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22940)

```diff
-                       if (0 === uI.length || (0, yd.c)(KI, GI.text)) return null;
+                       if (0 === dV.length || (0, gO.e)(fV, IV.text)) return null;
```

#### 2149. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22942` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22958) · [Before (L22942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22942)

```diff
-                         to: `${XI}${aI}hange your "${SI}" message in ${(0,ny.j)(GI.where)} so it also says "${KI}"${fI}`,
+                         to: `${iV}${lV}hange your "${KV}" message in ${(0,EX.i)(IV.where)} so it also says "${fV}"${yV}`,
```

#### 2150. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22948` → after: `L22964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22964) · [Before (L22948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22948)

```diff
-                       Oj = new RegExp(`\\b(?:the|your)\\s+(${[...nj,...Dj].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       Uu = new RegExp(`\\b(?:the|your)\\s+(${[...Du,...Cu].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2151. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22977` → after: `L22993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L22993) · [Before (L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L22977)

```diff
-                       const AI = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.messageOrders) && void 0 !== eI ? eI : [];
+                       const kV = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.messageOrders) && void 0 !== FV ? FV : [];
```

#### 2152. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23045` → after: `L23061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23061) · [Before (L23045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23045)

```diff
-                       return `(?:\\b${II}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${II}s?\\b)`
+                       return `(?:\\b${VV}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${VV}s?\\b)`
```

#### 2153. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23067` → after: `L23083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23083) · [Before (L23067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23067)

```diff
-                         for (const LI of (0, Ea.e)(II[XI], eI, AI)) {
+                         for (const GV of (0, Hl.d)(VV[iV], FV, kV)) {
```

#### 2154. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23083` → after: `L23099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23099) · [Before (L23083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23083)

```diff
-                       return "final" === II ? "final\\s+wave" : (0, Va.g)(II)
+                       return "final" === VV ? "final\\s+wave" : (0, Pl.f)(VV)
```

#### 2155. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23090-L23092` → after: `L23106-L23108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23106-L23108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23106-L23108) · [Before (L23090-L23092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23090-L23092)

```diff
-                         KI = `[\\w'\u2019-]+${aI}`,
-                         SI = `(?:['\u2019]s)?${aI}(?:${KI}){0,${rj}}?`,
-                         fI = new RegExp(`(?:^|[^\\w-])${AI}(?![\\w-])${SI}${XI}|${XI}${SI}(?:${KI})?${AI}(?![\\w-])`, "i");
+                         fV = `[\\w'\u2019-]+${lV}`,
+                         KV = `(?:['\u2019]s)?${lV}(?:${fV}){0,${nu}}?`,
+                         yV = new RegExp(`(?:^|[^\\w-])${kV}(?![\\w-])${KV}${iV}|${iV}${KV}(?:${fV})?${kV}(?![\\w-])`, "i");
```

#### 2156. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23097-L23098` → after: `L23113-L23114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23113-L23114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23113-L23114) · [Before (L23097-L23098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23097-L23098)

```diff
-                       const eI = new RegExp(`\\b(${LI})\\s+\\d+`, "i").exec(II);
-                       return null === eI ? LI : eI[1]
+                       const FV = new RegExp(`\\b(${GV})\\s+\\d+`, "i").exec(VV);
+                       return null === FV ? GV : FV[1]
```

#### 2157. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23103` → after: `L23119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23119) · [Before (L23103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23103)

```diff
-                       return (null !== (LI = null === II || void 0 === II ? void 0 : II.ordinals) && void 0 !== LI ? LI : []).filter((II => /^[a-z]{3,20}$/.test(II.thing)))
+                       return (null !== (GV = null === VV || void 0 === VV ? void 0 : VV.ordinals) && void 0 !== GV ? GV : []).filter((VV => /^[a-z]{3,20}$/.test(VV.thing)))
```

#### 2158. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23121` → after: `L23137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23137) · [Before (L23121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23121)

```diff
-                         const LI = `${fI.unit}\n${fI.n}`;
+                         const GV = `${yV.unit}\n${yV.n}`;
```

#### 2159. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23124-L23126` → after: `L23140-L23142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23140-L23142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23140-L23142) · [Before (L23124-L23126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23124-L23126)

```diff
-                           GI = new RegExp(`(?:^|[^\\w-])${xj}\\s+(?:the|your)\\s+${Ej}$`, "i"),
-                           uI = new RegExp(`${AI}(?![\\w-])`, "gi"),
-                           yI = "final" === fI.thing ? ` (${kj(II,fI.unit)} ${fI.n})` : ` ${"round"===fI.unit?"in":"on"} ${kj(II,fI.unit)} ${fI.n}`,
+                           IV = new RegExp(`(?:^|[^\\w-])${Pu}\\s+(?:the|your)\\s+${Su}$`, "i"),
+                           dV = new RegExp(`${kV}(?![\\w-])`, "gi"),
+                           XV = "final" === yV.thing ? ` (${Qu(VV,yV.unit)} ${yV.n})` : ` ${"round"===yV.unit?"in":"on"} ${Qu(VV,yV.unit)} ${yV.n}`,
```

#### 2160. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23128` → after: `L23144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23144) · [Before (L23128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23128)

```diff
-                           HI = new RegExp(`(?:^|[^\\d.,])${fI.n}(?!\\d|[.,]\\d)`),
+                           LV = new RegExp(`(?:^|[^\\d.,])${yV.n}(?!\\d|[.,]\\d)`),
```

#### 2161. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23136` → after: `L23152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23152) · [Before (L23136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23136)

```diff
-                         eI.has(cI) || !GI.test(hI.slice(0, JI)) || /^(?:['\u2019]s\b|-)/.test(hI.slice(pI)) || HI.test(hI.slice(zI, dI)) || TI.test(hI.slice(pI, dI)) || !Yj.test(hI.slice(pI)) || (XI[cI] = `${hI.slice(0,pI)}${yI}${hI.slice(pI)}`, KI.push({
+                         FV.has(RV) || !IV.test(YV.slice(0, eV)) || /^(?:['\u2019]s\b|-)/.test(YV.slice(wV)) || LV.test(YV.slice(oV, OV)) || MV.test(YV.slice(wV, OV)) || !Hu.test(YV.slice(wV)) || (iV[RV] = `${YV.slice(0,wV)}${XV}${YV.slice(wV)}`, fV.push({
```

#### 2162. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23138` → after: `L23154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23154) · [Before (L23138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23138)

```diff
-                           text: `${hI.slice(JI,pI)}${yI}`
+                           text: `${YV.slice(eV,wV)}${XV}`
```

#### 2163. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23142` → after: `L23158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23158) · [Before (L23142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23142)

```diff
-                         markdown: 0 === KI.length ? II : XI.join("\n"),
+                         markdown: 0 === fV.length ? VV : iV.join("\n"),
```

#### 2164. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23181` → after: `L23197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23197) · [Before (L23181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23181)

```diff
-                         sections: II.sections.map(((II, LI) => uI[LI + 1] === II.markdown ? II : {
+                         sections: VV.sections.map(((VV, GV) => dV[GV + 1] === VV.markdown ? VV : {
```

#### 2165. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23191` → after: `L23207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23207) · [Before (L23191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23191)

```diff
-                         XI = null !== (eI = null === II || void 0 === II ? void 0 : II.ordinals) && void 0 !== eI ? eI : [],
+                         iV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.ordinals) && void 0 !== FV ? FV : [],
```

#### 2166. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23197` → after: `L23213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23213) · [Before (L23197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23197)

```diff
-                           return `${LI}\n${eI}`
+                           return `${GV}\n${FV}`
```

#### 2167. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23211` → after: `L23227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23227) · [Before (L23211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23211)

```diff
-                         })).filter((II => "final" !== II)), uI = GI.includes("boss") ? "boss" : null !== (KI = GI[0]) && void 0 !== KI ? KI : null;
+                         })).filter((VV => "final" !== VV)), dV = IV.includes("boss") ? "boss" : null !== (fV = IV[0]) && void 0 !== fV ? fV : null;
```

#### 2168. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23220` → after: `L23236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23236) · [Before (L23220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23220)

```diff
-                           const eI = fI ? `${LI("your last")} ${II}, ${LI("with the")} ${uI}` : `${LI("your")} ${uI} ${II}`;
+                           const FV = yV ? `${GV("your last")} ${VV}, ${GV("with the")} ${dV}` : `${GV("your")} ${dV} ${VV}`;
```

#### 2169. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23226-L23227` → after: `L23242-L23243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23242-L23243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23242-L23243) · [Before (L23226-L23227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23226-L23227)

```diff
-                           paren: `${LI("your last")} ${II}`,
-                           inline: `${LI("your last")} ${II}`
+                           paren: `${GV("your last")} ${VV}`,
+                           inline: `${GV("your last")} ${VV}`
```

#### 2170. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23235-L23236` → after: `L23251-L23252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23251-L23252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23251-L23252) · [Before (L23235-L23236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23235-L23236)

```diff
-                       return 0 === LI.size ? [...II] : II.map((II => "string" !== typeof II ? II : II.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((II, AI, XI, aI) => {
-                         const KI = `${AI.toLowerCase()}\n${XI}`,
+                       return 0 === GV.size ? [...VV] : VV.map((VV => "string" !== typeof VV ? VV : VV.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((VV, kV, iV, lV) => {
+                         const fV = `${kV.toLowerCase()}\n${iV}`,
```

#### 2171. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23238` → after: `L23254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23254) · [Before (L23238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23238)

```diff
-                         return void 0 === SI || eI.has(KI) || null !== aI && void 0 !== aI && aI.includes("\u2192") ? II : (eI.add(KI), void 0 === aI ? `${AI} ${XI} (${SI.paren})` : `${AI} ${XI}, ${SI.inline}${aI}`)
+                         return void 0 === KV || FV.has(fV) || null !== lV && void 0 !== lV && lV.includes("\u2192") ? VV : (FV.add(fV), void 0 === lV ? `${kV} ${iV} (${KV.paren})` : `${kV} ${iV}, ${KV.inline}${lV}`)
```

#### 2172. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23273` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23289) · [Before (L23273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23273)

```diff
-                         keep: (0, Ea.f)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, Hl.g)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2173. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23333-L23334` → after: `L23349-L23350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23349-L23350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23349-L23350) · [Before (L23333-L23334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23333-L23334)

```diff
-                       const eI = (0, Va.g)(LI);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${eI}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${eI}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(II.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const FV = (0, Pl.f)(GV);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${FV}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${FV}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(VV.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2174. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23339` → after: `L23355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23355) · [Before (L23339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23339)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,Va.g)(LI)}(?![\\w])`).test(II)
+                       return new RegExp(`(?:^|\\W)${(0,Pl.f)(GV)}(?![\\w])`).test(VV)
```

#### 2175. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23375` → after: `L23391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23391) · [Before (L23375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23375)

```diff
-                         } = GI[0], TI = uI.split(".").pop(), HI = /(?:ms|millis?)$/i.test(TI) || /\*\s*1000$/.test(yI) ? vZ(/ms$/i.test(TI) ? TI : `${TI}_MS`, yI.trim()) : null, vI = null === HI ? null : /^[\d.]+/.exec(HI)[0];
+                         } = IV[0], MV = dV.split(".").pop(), LV = /(?:ms|millis?)$/i.test(MV) || /\*\s*1000$/.test(XV) ? RE(/ms$/i.test(MV) ? MV : `${MV}_MS`, XV.trim()) : null, jV = null === LV ? null : /^[\d.]+/.exec(LV)[0];
```

#### 2176. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23386` → after: `L23402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23402) · [Before (L23386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23386)

```diff
-                             return `${II} (\`${uI}${aI?"":` = ${yI.trim()}${null===HI?"":` // ${HI}`}`}\`)`
+                             return `${VV} (\`${dV}${lV?"":` = ${XV.trim()}${null===LV?"":` // ${LV}`}`}\`)`
```

#### 2177. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23397` → after: `L23413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23413) · [Before (L23397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23397)

```diff
-                         const AI = null !== (eI = II.calls) && void 0 !== eI ? eI : null;
+                         const kV = null !== (FV = VV.calls) && void 0 !== FV ? FV : null;
```

#### 2178. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23469` → after: `L23485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23485) · [Before (L23469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23469)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${II}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${VV}\\b(?!\\s*-)`, "i"),
```

#### 2179. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23479` → after: `L23495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23495) · [Before (L23479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23479)

```diff
-                             return [/^[A-Z]/.test(AI) ? `${GI[0].toUpperCase()}${GI.slice(1)}` : GI, ...XI, aI].join(" ")
+                             return [/^[A-Z]/.test(kV) ? `${IV[0].toUpperCase()}${IV.slice(1)}` : IV, ...iV, lV].join(" ")
```

#### 2180. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23501` → after: `L23517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23517) · [Before (L23501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23501)

```diff
-                           return [`\`${LI}\``, `${LI}:`, `"${LI}"`, `${LI} event`]
+                           return [`\`${GV}\``, `${GV}:`, `"${GV}"`, `${GV} event`]
```

#### 2181. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23509` → after: `L23525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23525) · [Before (L23509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23509)

```diff
-                         rewrite: II => `${II} (logged as \`${KI}\`)`
+                         rewrite: VV => `${VV} (logged as \`${fV}\`)`
```

#### 2182. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23517` → after: `L23533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23533) · [Before (L23517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23517)

```diff
-                         rewrite: II => `${II} (logged as \`${SI}\`)`
+                         rewrite: VV => `${VV} (logged as \`${KV}\`)`
```

#### 2183. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23537` → after: `L23553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23553) · [Before (L23537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23537)

```diff
-                             return LI.includes(AI) ? `${eI} (logged as \`${II}: ${AI}\`)` : null
+                             return GV.includes(kV) ? `${FV} (logged as \`${VV}: ${kV}\`)` : null
```

#### 2184. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23546` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23562) · [Before (L23546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23546)

```diff
-                       for (const AI of (0, Ea.e)(II, new RegExp(LI.phrase.source, "gi"), LI.keep)) {
+                       for (const kV of (0, Hl.d)(VV, new RegExp(GV.phrase.source, "gi"), GV.keep)) {
```

#### 2185. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23555` → after: `L23571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23571) · [Before (L23555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23555)

```diff
-                         if (null !== SI && SI !== AI[0]) return `${II.slice(0,XI)}${SI}${II.slice(aI)}`
+                         if (null !== KV && KV !== kV[0]) return `${VV.slice(0,iV)}${KV}${VV.slice(lV)}`
```

#### 2186. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23606` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23622) · [Before (L23606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23606)

```diff
-                       CQ = new RegExp(String.raw`(${dQ})\s*,\s*(${dQ})\s*,\s*(${dQ})(?![\w.])`, "g"),
+                       qr = new RegExp(String.raw`(${tr})\s*,\s*(${tr})\s*,\s*(${tr})(?![\w.])`, "g"),
```

#### 2187. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23608-L23610` → after: `L23624-L23626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23624-L23626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23624-L23626) · [Before (L23608-L23610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23608-L23610)

```diff
-                       mQ = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${dQ}|x)(\s*,\s*)(${dQ}|y)(\s*,\s*)(${dQ}|z)(\s*\]?\s*\))`, "g"),
-                       UQ = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${dQ}|x)(\s*,\s*)(${dQ}|y)(\s*,\s*)(${dQ}|z)(\s*\]?\s*,)`, "g"),
-                       sQ = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${dQ})\s*,\s*(${dQ})\s*,\s*(${dQ})\s*\]`),
+                       Tr = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${tr}|x)(\s*,\s*)(${tr}|y)(\s*,\s*)(${tr}|z)(\s*\]?\s*\))`, "g"),
+                       cr = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${tr}|x)(\s*,\s*)(${tr}|y)(\s*,\s*)(${tr}|z)(\s*\]?\s*,)`, "g"),
+                       pr = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${tr})\s*,\s*(${tr})\s*,\s*(${tr})\s*\]`),
```

#### 2188. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23642` → after: `L23658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23658) · [Before (L23642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23642)

```diff
-                             const aI = null !== (XI = eI.get(II)) && void 0 !== XI ? XI : new Map;
+                             const lV = null !== (iV = FV.get(VV)) && void 0 !== iV ? iV : new Map;
```

#### 2189. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23657` → after: `L23673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23673) · [Before (L23657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23657)

```diff
-                           for (const aI of [...II.callbacks, ...null !== (eI = II.functions) && void 0 !== eI ? eI : []]) {
+                           for (const lV of [...VV.callbacks, ...null !== (FV = VV.functions) && void 0 !== FV ? FV : []]) {
```

#### 2190. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23680` → after: `L23696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23696) · [Before (L23680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23680)

```diff
-                             of [...null !== (AI = II.messages) && void 0 !== AI ? AI : [], ...null !== (XI = II.calls) && void 0 !== XI ? XI : []]) {
+                             of [...null !== (kV = VV.messages) && void 0 !== kV ? kV : [], ...null !== (iV = VV.calls) && void 0 !== iV ? iV : []]) {
```

#### 2191. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23689` → after: `L23705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23705) · [Before (L23689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23689)

```diff
-                             text: `${aI.name} = ${aI.value}`,
+                             text: `${lV.name} = ${lV.value}`,
```

#### 2192. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23699` → after: `L23715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23715) · [Before (L23699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23699)

```diff
-                         for (const AI of (0, Ea.e)(XI, CQ, wQ)) LI.add(QQ([AI[1], AI[2], AI[3]]));
+                         for (const kV of (0, Hl.d)(iV, qr, Ar)) GV.add(Zr([kV[1], kV[2], kV[3]]));
```

#### 2193. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23705` → after: `L23721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23721) · [Before (L23705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23705)

```diff
-                             test: `${null!==KI&&void 0!==KI?KI:""} ${XI.slice(0,II.index)}`,
+                             test: `${null!==fV&&void 0!==fV?fV:""} ${iV.slice(0,VV.index)}`,
```

#### 2194. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23709` → after: `L23725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23725) · [Before (L23709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23709)

```diff
-                             test: `${null!==KI&&void 0!==KI?KI:""} ${eI[1]}`,
+                             test: `${null!==fV&&void 0!==fV?fV:""} ${FV[1]}`,
```

#### 2195. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23715` → after: `L23731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23731) · [Before (L23715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23715)

```diff
-                         AI(GI ? jQ(fI.test, !1) : null !== uI && void 0 !== uI ? uI : jQ(aI, !1), fI.position, aI)
+                         kV(IV ? rr(yV.test, !1) : null !== dV && void 0 !== dV ? dV : rr(lV, !1), yV.position, lV)
```

#### 2196. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23733-L23735` → after: `L23749-L23751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23749-L23751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23749-L23751) · [Before (L23733-L23735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23733-L23735)

```diff
-                             if (null === II || "" === II[1] || !new RegExp(`^${dQ}$`).test(KI)) continue;
-                             const SI = null !== (AI = LI.get(II[1])) && void 0 !== AI ? AI : {};
-                             SI[II[2].toLowerCase()] = KI, LI.set(II[1], SI), eI.set(II[1], [...null !== (XI = eI.get(II[1])) && void 0 !== XI ? XI : [], aI])
+                             if (null === VV || "" === VV[1] || !new RegExp(`^${tr}$`).test(fV)) continue;
+                             const KV = null !== (kV = GV.get(VV[1])) && void 0 !== kV ? kV : {};
+                             KV[VV[2].toLowerCase()] = fV, GV.set(VV[1], KV), FV.set(VV[1], [...null !== (iV = FV.get(VV[1])) && void 0 !== iV ? iV : [], lV])
```

#### 2197. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23768-L23770` → after: `L23784-L23786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23784-L23786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23784-L23786) · [Before (L23768-L23770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23768-L23770)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${II}\b|\{[^}]*\b${II}\b|${II}\b)|\(([^()]*\b)?${II}\b[^()]*\)\s*=>`).test(LI)) return !0;
-                       const fI = new Set(null !== (XI = eI.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== XI ? XI : []),
-                         GI = [...null !== (aI = AI.messages) && void 0 !== aI ? aI : [], ...null !== (KI = AI.calls) && void 0 !== KI ? KI : []].flatMap((II => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${VV}\b|\{[^}]*\b${VV}\b|${VV}\b)|\(([^()]*\b)?${VV}\b[^()]*\)\s*=>`).test(GV)) return !0;
+                       const yV = new Set(null !== (iV = FV.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== iV ? iV : []),
+                         IV = [...null !== (lV = kV.messages) && void 0 !== lV ? lV : [], ...null !== (fV = kV.calls) && void 0 !== fV ? fV : []].flatMap((VV => {
```

#### 2198. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23777` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23793) · [Before (L23777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23777)

```diff
-                       return [...AI.callbacks, ...null !== (SI = AI.functions) && void 0 !== SI ? SI : []].some((LI => {
+                       return [...kV.callbacks, ...null !== (KV = kV.functions) && void 0 !== KV ? KV : []].some((GV => {
```

#### 2199. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23779` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23795) · [Before (L23779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23779)

```diff
-                         return (fI.has(LI.name) || GI.includes(LI.name)) && ((null !== (eI = LI.params) && void 0 !== eI ? eI : []).includes(II) || (null !== (AI = null === (XI = LI.body) || void 0 === XI ? void 0 : XI.locals) && void 0 !== AI ? AI : []).includes(II))
+                         return (yV.has(GV.name) || IV.includes(GV.name)) && ((null !== (FV = GV.params) && void 0 !== FV ? FV : []).includes(VV) || (null !== (kV = null === (iV = GV.body) || void 0 === iV ? void 0 : iV.locals) && void 0 !== kV ? kV : []).includes(VV))
```

#### 2200. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23807` → after: `L23823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23823) · [Before (L23807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23807)

```diff
-                         const eI = [...II.matchAll(new RegExp(String.raw`\b${TN}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((II => {
+                         const FV = [...VV.matchAll(new RegExp(String.raw`\b${LJ}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((VV => {
```

#### 2201. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23835` → after: `L23851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23851) · [Before (L23835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23835)

```diff
-                       for (const BI of null !== (vI = null === XI || void 0 === XI ? void 0 : XI.codeLines) && void 0 !== vI ? vI : []) {
+                       for (const gV of null !== (jV = null === iV || void 0 === iV ? void 0 : iV.codeLines) && void 0 !== jV ? jV : []) {
```

#### 2202. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23837` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23853) · [Before (L23837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23837)

```diff
-                         for (const II of (0, Ea.e)(BI, CQ, wQ)) SI.add(QQ([II[1], II[2], II[3]]))
+                         for (const VV of (0, Hl.d)(gV, qr, Ar)) KV.add(Zr([VV[1], VV[2], VV[3]]))
```

#### 2203. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23856-L23859` → after: `L23872-L23875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23872-L23875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23872-L23875) · [Before (L23856-L23859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23856-L23859)

```diff
-                       const XI = new RegExp(String.raw`\bthe\s+(?:${AI.join("|")})\b`, "gi");
-                       return II.replace(LI ? ZQ : NQ, (II => II.replace(XI, (II => {
-                         const LI = `the ${eI}`;
-                         return II === II.toUpperCase() ? LI.toUpperCase() : /^The/.test(II) ? `T${LI.slice(1)}` : LI
+                       const iV = new RegExp(String.raw`\bthe\s+(?:${kV.join("|")})\b`, "gi");
+                       return VV.replace(GV ? ur : Er, (VV => VV.replace(iV, (VV => {
+                         const GV = `the ${FV}`;
+                         return VV === VV.toUpperCase() ? GV.toUpperCase() : /^The/.test(VV) ? `T${GV.slice(1)}` : GV
```

#### 2204. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23893` → after: `L23909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23909) · [Before (L23893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23893)

```diff
-                         cI = YQ(TI.code, null !== (XI = TI.where) && void 0 !== XI ? XI : "", HI, LI, eI, AI, aI);
+                         RV = Hr(MV.code, null !== (iV = MV.where) && void 0 !== iV ? iV : "", LV, GV, FV, kV, lV);
```

#### 2205. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23899` → after: `L23915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23915) · [Before (L23899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23899)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(LI=arguments.length<=2?void 0:arguments[2])&&void 0!==LI?LI:""}${eI}${arguments.length<=4?void 0:arguments[4]}${AI}${arguments.length<=6?void 0:arguments[6]}${XI}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(GV=arguments.length<=2?void 0:arguments[2])&&void 0!==GV?GV:""}${FV}${arguments.length<=4?void 0:arguments[4]}${kV}${arguments.length<=6?void 0:arguments[6]}${iV}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2206. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23920` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23936) · [Before (L23920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23920)

```diff
-                         const II = [...LI.playerText, ...(null !== (BI = LI.messages) && void 0 !== BI ? BI : []).map((II => {
+                         const VV = [...GV.playerText, ...(null !== (gV = GV.messages) && void 0 !== gV ? gV : []).map((VV => {
```

#### 2207. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23925-L23926` → after: `L23941-L23942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23941-L23942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23941-L23942) · [Before (L23925-L23926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23925-L23926)

```diff
-                           })), null !== (hI = null === eI || void 0 === eI ? void 0 : eI.gameText) && void 0 !== hI ? hI : ""].join("\n"),
-                           AI = ["exit", "finish line", "finish"].filter((LI => !new RegExp(`\\b${LI.split(" ")[0]}`, "i").test(II)));
+                           })), null !== (YV = null === FV || void 0 === FV ? void 0 : FV.gameText) && void 0 !== YV ? YV : ""].join("\n"),
+                           kV = ["exit", "finish line", "finish"].filter((GV => !new RegExp(`\\b${GV.split(" ")[0]}`, "i").test(VV)));
```

#### 2208. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23936` → after: `L23952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23952) · [Before (L23936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23936)

```diff
-                       return 0 === vI.length ? KI : {
+                       return 0 === jV.length ? fV : {
```

#### 2209. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23957-L23961` → after: `L23973-L23977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23973-L23977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23973-L23977) · [Before (L23957-L23961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23957-L23961)

```diff
-                         SI = null !== KI && KI.length >= 3 && !/^-?\d+$/.test(KI) ? KI : null,
-                         fI = [...new Set([II, XI, ...null === SI ? [] : [SI, SI.replace(/_/g, " ")]])].sort(((II, LI) => LI.length - II.length)).map(Va.g),
-                         GI = null !== (LI = null === (eI = /(?:^|\s|:)(-?\d+)$/.exec(II)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : null,
-                         uI = null === GI ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,Va.g)(GI)}(?![\\w]|\\.\\d)`,
-                         yI = `(${fI.join("|")})(?![\\w])${uI}`,
+                         KV = null !== fV && fV.length >= 3 && !/^-?\d+$/.test(fV) ? fV : null,
+                         yV = [...new Set([VV, iV, ...null === KV ? [] : [KV, KV.replace(/_/g, " ")]])].sort(((VV, GV) => GV.length - VV.length)).map(Pl.f),
+                         IV = null !== (GV = null === (FV = /(?:^|\s|:)(-?\d+)$/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null,
+                         dV = null === IV ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,Pl.f)(IV)}(?![\\w]|\\.\\d)`,
+                         XV = `(${yV.join("|")})(?![\\w])${dV}`,
```

#### 2210. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23966-L23968` → after: `L23982-L23984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23982-L23984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L23982-L23984) · [Before (L23966-L23968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L23966-L23968)

```diff
-                           parts: (0, Va.A)(II),
-                           atStart: new RegExp(`^(?:${yI})`, "i"),
-                           anywhere: new RegExp(`(?:${yI})`, "gi")
+                           parts: (0, Pl.z)(VV),
+                           atStart: new RegExp(`^(?:${XV})`, "i"),
+                           anywhere: new RegExp(`(?:${XV})`, "gi")
```

#### 2211. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24001` → after: `L24017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24017) · [Before (L24001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24001)

```diff
-                       for (const eI of (0, Ea.e)(II, LI.anywhere, qQ)) {
+                       for (const FV of (0, Hl.d)(VV, GV.anywhere, sr)) {
```

#### 2212. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24022` → after: `L24038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24038) · [Before (L24022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24022)

```diff
-                       return [II, ...LI.flowSteps].some((LI => LI.from === II.from && (0, Va.A)(LI.to).some((II => PQ.test(II)))))
+                       return [VV, ...GV.flowSteps].some((GV => GV.from === VV.from && (0, Pl.z)(GV.to).some((VV => br.test(VV)))))
```

#### 2213. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24031` → after: `L24047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24047) · [Before (L24031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24031)

```diff
-                       for (const eI of (0, Ea.e)(II, ai, (0, Ea.i)("\\w.,"))) {
+                       for (const FV of (0, Hl.d)(VV, fZ, (0, Hl.i)("\\w.,"))) {
```

#### 2214. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24068` → after: `L24084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24084) · [Before (L24068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24068)

```diff
-                       }(LI, II)))))) && void 0 !== XI ? XI : null : 1 === eI.length && Ti.test(LI) ? eI[0] : null
+                       }(GV, VV)))))) && void 0 !== iV ? iV : null : 1 === FV.length && LZ.test(GV) ? FV[0] : null
```

#### 2215. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24101` → after: `L24117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24117) · [Before (L24101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24101)

```diff
-                       return null !== LI.word && null !== II.number && oQ(LI.word, II) ? `${LI.word} ${II.number}` : LI.isValue && null !== II.value ? II.value : II.plain
+                       return null !== GV.word && null !== VV.number && VZ(GV.word, VV) ? `${GV.word} ${VV.number}` : GV.isValue && null !== VV.value ? VV.value : VV.plain
```

#### 2216. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24114` → after: `L24130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24130) · [Before (L24114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24114)

```diff
-                       const KI = null === LI.to.number ? null : new RegExp(`^${(0,Va.g)(LI.to.number)}(?![\\w]|\\.\\d)`).exec(XI);
+                       const fV = null === GV.to.number ? null : new RegExp(`^${(0,Pl.f)(GV.to.number)}(?![\\w]|\\.\\d)`).exec(iV);
```

#### 2217. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24168` → after: `L24184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24184) · [Before (L24168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24168)

```diff
-                           DI = null !== (fI = null !== (GI = Hi(nI, zI, lI)) && void 0 !== GI ? GI : Hi(nI, zI, li(lI, sI))) && void 0 !== fI ? fI : WI && 1 === lI.length && 0 === Gi(nI).length ? lI[0] : null;
+                           DV = null !== (yV = null !== (IV = jZ(mV, oV, BV)) && void 0 !== IV ? IV : jZ(mV, oV, aZ(BV, cV))) && void 0 !== yV ? yV : pV && 1 === BV.length && 0 === dZ(mV).length ? BV[0] : null;
```

#### 2218. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24178-L24179` → after: `L24194-L24195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24194-L24195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24194-L24195) · [Before (L24178-L24179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24178-L24179)

```diff
-                         })), NI = Ui(mi(null === vI || void 0 === vI ? void 0 : vI.toLowerCase(), cI, JI), AI), ZI = hI + HI.indexOf(JI) - (null !== (uI = null === CI || void 0 === CI || null === (yI = CI[1]) || void 0 === yI ? void 0 : yI.length) && void 0 !== uI ? uI : 0);
-                         let jI = `${NI} `,
+                         })), JV = AZ(qZ(null === jV || void 0 === jV ? void 0 : jV.toLowerCase(), RV, eV), kV), EV = YV + LV.indexOf(eV) - (null !== (dV = null === tV || void 0 === tV || null === (XV = tV[1]) || void 0 === XV ? void 0 : XV.length) && void 0 !== dV ? dV : 0);
+                         let uV = `${JV} `,
```

#### 2219. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24182` → after: `L24198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24198) · [Before (L24182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24182)

```diff
-                         if (null !== MI) jI = `${NI} ${MI.text} after ${UI.slice(0,OI.length)}`, QI = pI + mI.length + OI.length + MI.length, iI = QI;
+                         if (null !== UV) uV = `${JV} ${UV.text} after ${TV.slice(0,CV.length)}`, rV = wV + AV.length + CV.length + UV.length, ZV = rV;
```

#### 2220. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24189` → after: `L24205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24205) · [Before (L24189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24189)

```diff
-                             jI = `${NI} ${LI.slice(eI[0].length,eI[0].length+AI.length)} after ${II}`, QI = pI + II.length + eI[0].length + AI.length, iI = QI
+                             uV = `${JV} ${GV.slice(FV[0].length,FV[0].length+kV.length)} after ${VV}`, rV = wV + VV.length + FV[0].length + kV.length, ZV = rV
```

#### 2221. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24192` → after: `L24208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24208) · [Before (L24192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24192)

```diff
-                             jI = `${NI} ${/^[a-z][a-z_]*$/.test(II)&&new RegExp(`\\bthe\\s+${(0,Va.g)(II)}\\b`,"i").test(nI)?"the ":""}${II} after `, QI = pI
+                             uV = `${JV} ${/^[a-z][a-z_]*$/.test(VV)&&new RegExp(`\\bthe\\s+${(0,Pl.f)(VV)}\\b`,"i").test(mV)?"the ":""}${VV} after `, rV = wV
```

#### 2222. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24218` → after: `L24234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24234) · [Before (L24218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24218)

```diff
-                             CI = null === pI ? Hi(JI, hI, zI) : null !== (fI = LI.find((II => dI.some((LI => yi(LI, II)))))) && void 0 !== fI ? fI : null;
+                             tV = null === wV ? jZ(eV, YV, oV) : null !== (yV = GV.find((VV => OV.some((GV => MZ(GV, VV)))))) && void 0 !== yV ? yV : null;
```

#### 2223. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24221-L24223` → after: `L24237-L24239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24237-L24239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24237-L24239) · [Before (L24221-L24223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24221-L24223)

```diff
-                             mI = /[_:]/.test(CI.to.plain) ? `\`${CI.step.to}\`` : CI.to.plain,
-                             UI = `${Ui(mi(void 0,void 0,HI),AI)} ${null===wI?mI:si(CI.to,wI)}`,
-                             sI = vI - (null !== (GI = null === pI || void 0 === pI || null === (uI = pI[1]) || void 0 === uI ? void 0 : uI.length) && void 0 !== GI ? GI : 0);
+                             AV = /[_:]/.test(tV.to.plain) ? `\`${tV.step.to}\`` : tV.to.plain,
+                             TV = `${AZ(qZ(void 0,void 0,LV),kV)} ${null===qV?AV:TZ(tV.to,qV)}`,
+                             cV = jV - (null !== (IV = null === wV || void 0 === wV || null === (dV = wV[1]) || void 0 === dV ? void 0 : dV.length) && void 0 !== IV ? IV : 0);
```

#### 2224. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24235` → after: `L24251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24251) · [Before (L24235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24235)

```diff
-                         const eI = (0, Ea.e)(II, LI.from.anywhere, qQ).at(-1);
+                         const FV = (0, Hl.d)(VV, GV.from.anywhere, sr).at(-1);
```

#### 2225. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24260` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24276) · [Before (L24260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24260)

```diff
-                             yI = Mi.test((0, Ea.v)((0, Ea.v)(fI, XI.to.anywhere, qQ, tQ), XI.from.anywhere, qQ, tQ));
+                             XV = CZ.test((0, Hl.r)((0, Hl.r)(yV, iV.to.anywhere, sr, Nr), iV.from.anywhere, sr, Nr));
```

#### 2226. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24285` → after: `L24301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24301) · [Before (L24285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24285)

```diff
-                       const LI = (0, Va.l)(II, Qi - 1),
+                       const GV = (0, Pl.k)(VV, uZ - 1),
```

#### 2227. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24287` → after: `L24303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24303) · [Before (L24287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24287)

```diff
-                       return `${(eI>Qi/2?LI.slice(0,eI):LI).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(FV>uZ/2?GV.slice(0,FV):GV).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2228. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24311` → after: `L24327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24327) · [Before (L24311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24311)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Ei}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${WZ}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2229. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24323` → after: `L24339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24339) · [Before (L24323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24323)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Vi}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Ei}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${ZZ}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${WZ}(?!\w)\s*`, "i"),
```

#### 2230. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24335` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24351) · [Before (L24335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24335)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Vi}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Vi}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ZZ}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${ZZ}dies?)(?!\w)\s*`, "i"),
```

#### 2231. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24348` → after: `L24364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24364) · [Before (L24348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24348)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Vi}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${ZZ}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2232. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24360` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24376) · [Before (L24360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24360)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Vi}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ZZ}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2233. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24372` → after: `L24388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24388) · [Before (L24372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24372)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Vi}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ZZ}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2234. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24381-L24382` → after: `L24397-L24398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24397-L24398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24397-L24398) · [Before (L24381-L24382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24381-L24382)

```diff
-                       const LI = (0, ny.m)(II);
-                       return /[|&?=<>!,]/.test(LI) ? `(${LI})` : LI
+                       const GV = (0, EX.n)(VV);
+                       return /[|&?=<>!,]/.test(GV) ? `(${GV})` : GV
```

#### 2235. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24387-L24388` → after: `L24403-L24404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24403-L24404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24403-L24404) · [Before (L24387-L24388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24387-L24388)

```diff
-                       const aI = (0, ny.m)(II);
-                       return null !== (LI = null !== (eI = null === (AI = /^(.+)\.toString\(\)$/.exec(aI)) || void 0 === AI ? void 0 : AI[1]) && void 0 !== eI ? eI : null === (XI = /^String\((.+)\)$/.exec(aI)) || void 0 === XI ? void 0 : XI[1]) && void 0 !== LI ? LI : II
+                       const lV = (0, EX.n)(VV);
+                       return null !== (GV = null !== (FV = null === (kV = /^(.+)\.toString\(\)$/.exec(lV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : null === (iV = /^String\((.+)\)$/.exec(lV)) || void 0 === iV ? void 0 : iV[1]) && void 0 !== GV ? GV : VV
```

#### 2236. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24392` → after: `L24408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24408) · [Before (L24392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24392)

```diff
-                       return (0, ny.m)(II).replace(/\s+/g, "")
+                       return (0, EX.n)(VV).replace(/\s+/g, "")
```

#### 2237. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24398` → after: `L24414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24414) · [Before (L24398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24398)

```diff
-                         return "literal" in eI && new RegExp(String.raw`\b${LI}\s*[:#]?\s*$`, "i").test(eI.literal) && void 0 !== XI && "code" in XI
+                         return "literal" in FV && new RegExp(String.raw`\b${GV}\s*[:#]?\s*$`, "i").test(FV.literal) && void 0 !== iV && "code" in iV
```

#### 2238. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24423` → after: `L24439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24439) · [Before (L24423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24423)

```diff
-                       if (bN(XI) && /\p{L}{2}/u.test(XI)) return `"${xi(XI)}"`;
+                       if (hJ(iV) && /\p{L}{2}/u.test(iV)) return `"${vZ(iV)}"`;
```

#### 2239. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24427` → after: `L24443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24443) · [Before (L24427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24427)

```diff
-                       }(aI) ? `\`${aI}\`` : null
+                       }(lV) ? `\`${lV}\`` : null
```

#### 2240. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24432` → after: `L24448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24448) · [Before (L24432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24432)

```diff
-                       const XI = (null !== (AI = II.messages) && void 0 !== AI ? AI : []).filter((II => LI.isMessage(II) && (null === eI || Yi(II.where).includes(eI)))),
+                       const iV = (null !== (kV = VV.messages) && void 0 !== kV ? kV : []).filter((VV => GV.isMessage(VV) && (null === FV || SZ(VV.where).includes(FV)))),
```

#### 2241. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24437` → after: `L24453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24453) · [Before (L24437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24437)

```diff
-                             aI = null === XI ? null : (0, yd.z)(AI, XI[0].length);
+                             lV = null === iV ? null : (0, gO.u)(kV, iV[0].length);
```

#### 2242. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24454` → after: `L24470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24470) · [Before (L24454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24454)

```diff
-                                       '"' === KI || "'" === KI ? AI = KI : "([{".includes(KI) ? eI++ : ")]}".includes(KI) ? eI-- : "+" === KI && 0 === eI && (LI.push(II.slice(XI, aI).trim()), XI = aI + 1)
+                                       '"' === fV || "'" === fV ? kV = fV : "([{".includes(fV) ? FV++ : ")]}".includes(fV) ? FV-- : "+" === fV && 0 === FV && (GV.push(VV.slice(iV, lV).trim()), iV = lV + 1)
```

#### 2243. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24457` → after: `L24473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24473) · [Before (L24457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24457)

```diff
-                                   return LI.push(II.slice(XI).trim()), LI.every((II => "" !== II)) ? LI : null
+                                   return GV.push(VV.slice(iV).trim()), GV.every((VV => "" !== VV)) ? GV : null
```

#### 2244. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24465-L24466` → after: `L24481-L24482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24481-L24482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24481-L24482) · [Before (L24465-L24466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24465-L24466)

```diff
-                                 }))) && void 0 !== LI ? LI : null
-                               }(null !== (eI = null === AI || void 0 === AI ? void 0 : AI[1]) && void 0 !== eI ? eI : LI);
+                                 }))) && void 0 !== GV ? GV : null
+                               }(null !== (FV = null === kV || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : GV);
```

#### 2245. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24478` → after: `L24494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24494) · [Before (L24478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24478)

```diff
-                           } = KI[0], uI = AI.indexOf(SI, XI[0].length), yI = null !== (LI = null === (eI = /["']/.exec(SI)) || void 0 === eI ? void 0 : eI[0]) && void 0 !== LI ? LI : '"';
+                           } = fV[0], dV = kV.indexOf(KV, iV[0].length), XV = null !== (GV = null === (FV = /["']/.exec(KV)) || void 0 === FV ? void 0 : FV[0]) && void 0 !== GV ? GV : '"';
```

#### 2246. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24497` → after: `L24513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24513) · [Before (L24497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24497)

```diff
-                       return new Set([...II.callbacks, ...null !== (LI = II.functions) && void 0 !== LI ? LI : []].map((II => {
+                       return new Set([...VV.callbacks, ...null !== (GV = VV.functions) && void 0 !== GV ? GV : []].map((VV => {
```

#### 2247. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24512` → after: `L24528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24528) · [Before (L24512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24512)

```diff
-                       if (null === AI || null === XI || VZ.test(null !== (eI = XI[1]) && void 0 !== eI ? eI : "") || AV.test(AI.text)) return null;
+                       if (null === kV || null === iV || vE.test(null !== (FV = iV[1]) && void 0 !== FV ? FV : "") || FW.test(kV.text)) return null;
```

#### 2248. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24527` → after: `L24543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24543) · [Before (L24527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24527)

```diff
-                           const XI = null !== (LI = null === (eI = II.ideaPlace) || void 0 === eI ? void 0 : eI.exec(KI)) && void 0 !== LI ? LI : null;
+                           const iV = null !== (GV = null === (FV = VV.ideaPlace) || void 0 === FV ? void 0 : FV.exec(fV)) && void 0 !== GV ? GV : null;
```

#### 2249. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24530` → after: `L24546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24546) · [Before (L24530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24530)

```diff
-                             number: null !== (AI = XI[1]) && void 0 !== AI ? AI : null,
+                             number: null !== (kV = iV[1]) && void 0 !== kV ? kV : null,
```

#### 2250. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24548-L24550` → after: `L24564-L24566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24564-L24566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24564-L24566) · [Before (L24548-L24550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24548-L24550)

```diff
-                       const cI = null === TI ? "" : `at ${yI.numberWord} ${TI} `,
-                         JI = `hange your ${yI.noun} message (${vI}) so ${cI}it also ${GI.verb} ${GI.after}`;
-                       return `${AI.head}${/^[A-Z]/.test(AI.text)?"C":"c"}${JI}`
+                       const RV = null === MV ? "" : `at ${XV.numberWord} ${MV} `,
+                         eV = `hange your ${XV.noun} message (${jV}) so ${RV}it also ${IV.verb} ${IV.after}`;
+                       return `${kV.head}${/^[A-Z]/.test(kV.text)?"C":"c"}${eV}`
```

#### 2251. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24585` → after: `L24601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24601) · [Before (L24585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24585)

```diff
-                             KI = null === aI ? null : (0, yd.z)(XI, aI[0].length),
+                             fV = null === lV ? null : (0, gO.u)(iV, lV[0].length),
```

#### 2252. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24610` → after: `L24626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24626) · [Before (L24610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24610)

```diff
-                             player: "broadcastMessage" === aI[3] ? null : null !== (LI = KI[0]) && void 0 !== LI ? LI : null,
+                             player: "broadcastMessage" === lV[3] ? null : null !== (GV = fV[0]) && void 0 !== GV ? GV : null,
```

#### 2253. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24612` → after: `L24628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24628) · [Before (L24612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24612)

```diff
-                             condition: null !== (eI = aI[2]) && void 0 !== eI ? eI : null,
+                             condition: null !== (FV = lV[2]) && void 0 !== FV ? FV : null,
```

#### 2254. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24621-L24622` → after: `L24637-L24638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24637-L24638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24637-L24638) · [Before (L24621-L24622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24621-L24622)

```diff
-                           const AI = null === II.mention ? "join" === II.kind && "onPlayerJoin" === cI : II.mention.test(JI),
-                             XI = (null !== (eI = LI.messages) && void 0 !== eI ? eI : []).filter((LI => II.isMessage(LI) && Yi(LI.where).includes(cI)));
+                           const kV = null === VV.mention ? "join" === VV.kind && "onPlayerJoin" === RV : VV.mention.test(eV),
+                             iV = (null !== (FV = GV.messages) && void 0 !== FV ? FV : []).filter((GV => VV.isMessage(GV) && SZ(GV.where).includes(RV)));
```

#### 2255. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24640-L24641` → after: `L24656-L24657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24656-L24657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24656-L24657) · [Before (L24640-L24641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24640-L24641)

```diff
-                           return void 0 === aI || "broadcastMessage" === aI === (null === II.player) && (null === II.player || (0, yd.v)(II.player, LI.line, eI, AI))
-                         }(vI, zI.read, Yi(zI.message.where)[0], LI) || (0, yd.c)(vI.words, zI.message.text)) return null;
+                           return void 0 === lV || "broadcastMessage" === lV === (null === VV.player) && (null === VV.player || (0, gO.t)(VV.player, GV.line, FV, kV))
+                         }(jV, oV.read, SZ(oV.message.where)[0], GV) || (0, gO.e)(jV.words, oV.message.text)) return null;
```

#### 2256. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24646-L24647` → after: `L24662-L24663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24662-L24663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24662-L24663) · [Before (L24646-L24647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24646-L24647)

```diff
-                         UI = null !== pI.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${pI.numberWord}s?\b`, "i").test(JI),
-                         sI = null === pI.numberWord || UI ? new Set : new Set((0, Va.o)(JI).filter((II => !/\d\s*%/.test(II))).flatMap((II => [...II.matchAll(new RegExp(String.raw`\b${pI.numberWord}\s*:?\s*(\d{1,3})\b${Ei}`, "gi"))].map((II => II[1])))));
+                         TV = null !== wV.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${wV.numberWord}s?\b`, "i").test(eV),
+                         cV = null === wV.numberWord || TV ? new Set : new Set((0, Pl.o)(eV).filter((VV => !/\d\s*%/.test(VV))).flatMap((VV => [...VV.matchAll(new RegExp(String.raw`\b${wV.numberWord}\s*:?\s*(\d{1,3})\b${WZ}`, "gi"))].map((VV => VV[1])))));
```

#### 2257. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24649` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24665) · [Before (L24649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24649)

```diff
-                       const WI = null !== (eI = null === mI || void 0 === mI ? void 0 : mI[2]) && void 0 !== eI ? eI : 1 === sI.size ? [...sI][0] : null;
+                       const pV = null !== (FV = null === AV || void 0 === AV ? void 0 : AV[2]) && void 0 !== FV ? FV : 1 === cV.size ? [...cV][0] : null;
```

#### 2258. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24658` → after: `L24674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24674) · [Before (L24658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24658)

```diff
-                       })) && fV.test(II), OI = null !== (AI = pI.mention) && void 0 !== AI ? AI : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && KW.test(VV), CV = null !== (kV = wV.mention) && void 0 !== kV ? kV : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2259. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24662-L24664` → after: `L24678-L24680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24678-L24680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24678-L24680) · [Before (L24662-L24664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24662-L24664)

```diff
-                             eI = null === LI ? II : II.slice(LI[0].length),
-                             AI = (null === LI ? (0, Ea.y)(eI, /\s+(?=[A-Z`"])/g, (0, Ea.r)(".!?")) : [eI]).some((II => {
-                               const LI = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(II) ? `${MI} ${II}` : II;
+                             FV = null === GV ? VV : VV.slice(GV[0].length),
+                             kV = (null === GV ? (0, Hl.s)(FV, /\s+(?=[A-Z`"])/g, (0, Hl.q)(".!?")) : [FV]).some((VV => {
+                               const GV = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(VV) ? `${UV} ${VV}` : VV;
```

#### 2260. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24678` → after: `L24694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24694) · [Before (L24678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24678)

```diff
-                               literal: `${AI}${/[.!?]$/.test(AI)||""===AI?" ":". "}${LI}`
+                               literal: `${kV}${/[.!?]$/.test(kV)||""===kV?" ":". "}${GV}`
```

#### 2261. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24682` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24698) · [Before (L24682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24682)

```diff
-                             literal: `. ${LI}`
+                             literal: `. ${GV}`
```

#### 2262. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24693` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24709) · [Before (L24693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24693)

```diff
-                           return eI.map((II => "literal" in II ? (0, Va.P)(II.literal, LI) : II.code)).join(" + ")
+                           return FV.map((VV => "literal" in VV ? (0, Pl.S)(VV.literal, GV) : VV.code)).join(" + ")
```

#### 2263. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24695-L24696` → after: `L24711-L24712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24711-L24712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24711-L24712) · [Before (L24695-L24696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24695-L24696)

```diff
-                         iI = `${lI.line.slice(0,lI.start)}${lI.isList?`[${QI}]`:QI}${lI.line.slice(lI.end)}`,
-                         VI = null === WI ? HI.map((II => II === vI.line ? `${vI.indent}${iI}` : II)) : [`${vI.indent}if (${null!==(XI=null===(aI=vI.condition)||void 0===aI?void 0:aI.trim())&&void 0!==XI?XI:`${qi(ti(wI))} === ${WI}`}) ${iI}`, `${vI.indent}else ${lI.line}`],
+                         ZV = `${BV.line.slice(0,BV.start)}${BV.isList?`[${rV}]`:rV}${BV.line.slice(BV.end)}`,
+                         WV = null === pV ? LV.map((VV => VV === jV.line ? `${jV.indent}${ZV}` : VV)) : [`${jV.indent}if (${null!==(iV=null===(lV=jV.condition)||void 0===lV?void 0:lV.trim())&&void 0!==iV?iV:`${nZ(xZ(qV))} === ${pV}`}) ${ZV}`, `${jV.indent}else ${BV.line}`],
```

#### 2264. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24698` → after: `L24714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24714) · [Before (L24698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24698)

```diff
-                         xI = NI ? `Change your ${pI.noun} message (${FI}) to "${vI.words}"${EI}` : `Change your ${pI.noun} message (${FI}) so ${null===WI?"":`at ${pI.numberWord} ${WI} `}it also says "${vI.words}"${EI}`,
+                         SV = JV ? `Change your ${wV.noun} message (${aV}) to "${jV.words}"${vV}` : `Change your ${wV.noun} message (${aV}) so ${null===pV?"":`at ${wV.numberWord} ${pV} `}it also says "${jV.words}"${vV}`,
```

#### 2265. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24717` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24733) · [Before (L24717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24717)

```diff
-                       const AI = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.messages) && void 0 !== eI ? eI : [];
+                       const kV = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.messages) && void 0 !== FV ? FV : [];
```

#### 2266. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24742` → after: `L24758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24758) · [Before (L24742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24742)

```diff
-                         return vV(null !== XI && void 0 !== XI ? XI : aI, void 0 === KI ? fI ? "players coming back" : "keeping players" : fI ? "how many players come back" : "how many players stay")
+                         return LW(null !== iV && void 0 !== iV ? iV : lV, void 0 === fV ? yV ? "players coming back" : "keeping players" : yV ? "how many players come back" : "how many players stay")
```

#### 2267. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24756-L24757` → after: `L24772-L24773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24772-L24773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24772-L24773) · [Before (L24756-L24757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24756-L24757)

```diff
-                           const XI = null !== (eI = II.match(hV)) && void 0 !== eI ? eI : [],
-                             aI = null !== (AI = LI.match(hV)) && void 0 !== AI ? AI : [],
+                           const iV = null !== (FV = VV.match(gW)) && void 0 !== FV ? FV : [],
+                             lV = null !== (kV = GV.match(gW)) && void 0 !== kV ? kV : [],
```

#### 2268. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24770` → after: `L24786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24786) · [Before (L24770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24770)

```diff
-                           return "" === fI ? SI : [...SI, fI]
+                           return "" === yV ? KV : [...KV, yV]
```

#### 2269. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24791` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24807) · [Before (L24791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24791)

```diff
-                           AI = (0, zG.e)(II.constants),
+                           kV = (0, qI.c)(VV.constants),
```

#### 2270. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24795` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24811) · [Before (L24795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24795)

```diff
-                           XI.set(uI.name, (null !== (aI = XI.get(uI.name)) && void 0 !== aI ? aI : 0) + 1)
+                           iV.set(dV.name, (null !== (lV = iV.get(dV.name)) && void 0 !== lV ? lV : 0) + 1)
```

#### 2271. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24800` → after: `L24816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24816) · [Before (L24800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24800)

```diff
-                           const II = (0, zG.w)(uI.value),
+                           const VV = (0, qI.u)(dV.value),
```

#### 2272. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24803-L24804` → after: `L24819-L24820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24819-L24820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24819-L24820) · [Before (L24803-L24804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24803-L24804)

```diff
-                             TI = null !== (KI = uI.usedIn) && void 0 !== KI ? KI : "",
-                             HI = void 0 === aI ? null : null !== (SI = bG(aI)) && void 0 !== SI ? SI : null;
+                             MV = null !== (fV = dV.usedIn) && void 0 !== fV ? fV : "",
+                             LV = void 0 === lV ? null : null !== (KV = Vd(lV)) && void 0 !== KV ? KV : null;
```

#### 2273. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24811` → after: `L24827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24827) · [Before (L24811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24811)

```diff
-                             value: null !== (fI = null === aI || void 0 === aI ? void 0 : aI.value) && void 0 !== fI ? fI : II,
+                             value: null !== (yV = null === lV || void 0 === lV ? void 0 : lV.value) && void 0 !== yV ? yV : VV,
```

#### 2274. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24813` → after: `L24829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24829) · [Before (L24813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24813)

```diff
-                             codeKind: null === cI ? HI : null,
+                             codeKind: null === RV ? LV : null,
```

#### 2275. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24815` → after: `L24831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24831) · [Before (L24815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24815)

```diff
-                             hazard: null !== (GI = null === cI || void 0 === cI ? void 0 : cI.hazard) && void 0 !== GI ? GI : null,
+                             hazard: null !== (IV = null === RV || void 0 === RV ? void 0 : RV.hazard) && void 0 !== IV ? IV : null,
```

#### 2276. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24819` → after: `L24835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24835) · [Before (L24819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24819)

```diff
-                           const BI = (0, zG.z)(uI.name, AI);
+                           const gV = (0, qI.A)(dV.name, kV);
```

#### 2277. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24823` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24839) · [Before (L24823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24823)

```diff
-                       }(aI), cI), hI = Wu(JU(aI), cI), pI = null !== (eI = null === KI || void 0 === KI ? void 0 : KI.places) && void 0 !== eI ? eI : BV, zI = null !== (AI = null === fI || void 0 === fI ? void 0 : fI.grounds) && void 0 !== AI ? AI : null, dI = (() => {
+                       }(lV), RV), YV = Cd(oT(lV), RV), wV = null !== (FV = null === fV || void 0 === fV ? void 0 : fV.places) && void 0 !== FV ? FV : eW, oV = null !== (kV = null === yV || void 0 === yV ? void 0 : yV.grounds) && void 0 !== kV ? kV : null, OV = (() => {
```

#### 2278. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24844` → after: `L24860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24860) · [Before (L24844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24844)

```diff
-                                 const LI = (null !== (XI = AI.get(II.name)) && void 0 !== XI ? XI : []).filter((II => JSON.stringify(II.selection) !== JSON.stringify(JI.selection)));
+                                 const GV = (null !== (iV = kV.get(VV.name)) && void 0 !== iV ? iV : []).filter((VV => JSON.stringify(VV.selection) !== JSON.stringify(eV.selection)));
```

#### 2279. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24856` → after: `L24872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24872) · [Before (L24856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24856)

```diff
-                             const [KI, [SI]] = aI[0], fI = new RegExp(`${(0,Va.g)(KI)}(?![\\w$])`);
+                             const [fV, [KV]] = lV[0], yV = new RegExp(`${(0,Pl.f)(fV)}(?![\\w$])`);
```

#### 2280. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24870` → after: `L24886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24886) · [Before (L24870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24870)

```diff
-                               if (GI || !uI || /^\s*[#|]/.test(BI) || bc.test(BI) || 0 === (0, Ea.e)(BI.replace(/\[\[[^\]\n]+\]\]/g, " "), fI, Ea.k).length) continue;
+                               if (IV || !dV || /^\s*[#|]/.test(gV) || Fe.test(gV) || 0 === (0, Hl.d)(gV.replace(/\[\[[^\]\n]+\]\]/g, " "), yV, Hl.k).length) continue;
```

#### 2281. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24875` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24891) · [Before (L24875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24875)

```diff
-                               const LI = null !== (TI = null === (HI = Pc.exec(BI)) || void 0 === HI ? void 0 : HI[0].length) && void 0 !== TI ? TI : 0,
+                               const GV = null !== (MV = null === (LV = Ge.exec(gV)) || void 0 === LV ? void 0 : LV[0].length) && void 0 !== MV ? MV : 0,
```

#### 2282. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24883` → after: `L24899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24899) · [Before (L24883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24883)

```diff
-                                 aI = XI + (null !== (vI = null === (cI = Om.exec(BI.slice(XI))) || void 0 === cI ? void 0 : cI[0].length) && void 0 !== vI ? vI : 0),
+                                 lV = iV + (null !== (jV = null === (RV = uA.exec(gV.slice(iV))) || void 0 === RV ? void 0 : RV[0].length) && void 0 !== jV ? jV : 0),
```

#### 2283. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24885-L24886` → after: `L24901-L24902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24901-L24902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24901-L24902) · [Before (L24885-L24886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24885-L24886)

```diff
-                                 hI = `${Mm(SI)} [[Heatmap]].`;
-                               return yI[JI] = `${BI.slice(0,aI)}${KI} ${hI}${BI.slice(aI)}`, {
+                                 YV = `${rA(KV)} [[Heatmap]].`;
+                               return XV[eV] = `${gV.slice(0,lV)}${fV} ${YV}${gV.slice(lV)}`, {
```

#### 2284. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24902` → after: `L24918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24918) · [Before (L24902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24902)

```diff
-                           }(fI.markdown, [...null !== TI && void 0 !== TI ? TI : [], ...null !== HI && void 0 !== HI ? HI : []], aI);
+                           }(yV.markdown, [...null !== MV && void 0 !== MV ? MV : [], ...null !== LV && void 0 !== LV ? LV : []], lV);
```

#### 2285. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24910-L24912` → after: `L24926-L24928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24926-L24928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24926-L24928) · [Before (L24910-L24912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24910-L24912)

```diff
-                         const II = [...(null !== yI && void 0 !== yI ? yI : []).flatMap((II => [II.reason, II.typical])), ...dI.repairs.map((II => II.to))];
-                         return cc(GI, null === uI ? II : [uI.change, ...II])
-                       })(), wI = new Set((null !== yI && void 0 !== yI ? yI : []).flatMap((II => "good" === II.verdict ? [II.key] : []))), mI = gH(SI), UI = function(II, LI) {
+                         const VV = [...(null !== XV && void 0 !== XV ? XV : []).flatMap((VV => [VV.reason, VV.typical])), ...OV.repairs.map((VV => VV.to))];
+                         return oR(IV, null === dV ? VV : [dV.change, ...VV])
+                       })(), qV = new Set((null !== XV && void 0 !== XV ? XV : []).flatMap((VV => "good" === VV.verdict ? [VV.key] : []))), AV = Vj(KV), TV = function(VV, GV) {
```

#### 2286. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24920-L24921` → after: `L24936-L24937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24936-L24937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24936-L24937) · [Before (L24920-L24921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24920-L24921)

```diff
-                             return `${LI} ${eI}`
-                           })), ...(null !== (eI = LI.calls) && void 0 !== eI ? eI : []).flatMap((II => {
+                             return `${GV} ${FV}`
+                           })), ...(null !== (FV = GV.calls) && void 0 !== FV ? FV : []).flatMap((VV => {
```

#### 2287. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24926` → after: `L24942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24942) · [Before (L24926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24926)

```diff
-                           })), ...(null !== (AI = LI.messages) && void 0 !== AI ? AI : []).map((II => {
+                           })), ...(null !== (kV = GV.messages) && void 0 !== kV ? kV : []).map((VV => {
```

#### 2288. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24937-L24938` → after: `L24953-L24954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24953-L24954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24953-L24954) · [Before (L24937-L24938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24937-L24938)

```diff
-                             return [LI, ...eI, null !== AI && void 0 !== AI ? AI : ""]
-                           })), ...(null !== (XI = LI.functions) && void 0 !== XI ? XI : []).map((II => {
+                             return [GV, ...FV, null !== kV && void 0 !== kV ? kV : ""]
+                           })), ...(null !== (iV = GV.functions) && void 0 !== iV ? iV : []).map((VV => {
```

#### 2289. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24946` → after: `L24962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24962) · [Before (L24946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24946)

```diff
-                           text: `${II.gameText}\n${aI.toLowerCase()}${KI===aI?"":`\n${KI.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${VV.gameText}\n${lV.toLowerCase()}${fV===lV?"":`\n${fV.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2290. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24949` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24965) · [Before (L24949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24949)

```diff
-                       }(zI, aI), sI = dI.markdown, WI = null === fI ? sI : YO(sI, fI, wI, "young" === SI, CI).markdown, FI = mI ? Am(WI, (lI = KI, null === lI ? [] : [...lI.flowSteps, ...lI.progressSteps].flatMap((II => {
+                       }(oV, lV), cV = OV.markdown, pV = null === yV ? cV : HC(cV, yV, qV, "young" === KV, tV).markdown, aV = AV ? yA(pV, (BV = fV, null === BV ? [] : [...BV.flowSteps, ...BV.progressSteps].flatMap((VV => {
```

#### 2291. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24968` → after: `L24984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L24984) · [Before (L24968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24968)

```diff
-                             markdown: 0 === XI.length ? II : aI,
+                             markdown: 0 === iV.length ? VV : lV,
```

#### 2292. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24997` → after: `L25013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L25013) · [Before (L24997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L24997)

```diff
-                             return `${II.slice(0,XI.end)}${KI}${II.slice(aI)}`
+                             return `${VV.slice(0,iV.end)}${fV}${VV.slice(lV)}`
```

#### 2293. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25035` → after: `L25051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L25051) · [Before (L25035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L25035)

```diff
-                             markdown: 0 === LI.length ? II : eI,
+                             markdown: 0 === GV.length ? VV : FV,
```

#### 2294. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25052` → after: `L25068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/116.js#L25068) · [Before (L25052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/116.js#L25052)

```diff
-                               const LI = `the ${II}`;
+                               const GV = `the ${VV}`;
```
