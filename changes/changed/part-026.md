# Changed — Bundle Modifications Report (Part 026 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `26 / 172` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (1371 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 266. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2694` → after: `L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2694) · [Before (L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2694)

```diff
-       return aU.length <= 1 ? null !== (pU = aU[0]) && void 0 !== pU ? pU : "" : `${aU.slice(0,-1).join(", ")} and ${aU[aU.length-1]}`
+       return zC.length <= 1 ? null !== (FC = zC[0]) && void 0 !== FC ? FC : "" : `${zC.slice(0,-1).join(", ")} and ${zC[zC.length-1]}`
```

#### 267. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2699` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2699) · [Before (L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2699)

```diff
-       return null === pU ? null !== UU && void 0 !== UU ? UU : "a docs page" : (0, rU.d)(pU) ? "the list of docs pages" : `the docs page ${(0,rU.h)(pU)}`
+       return null === FC ? null !== CC && void 0 !== CC ? CC : "a docs page" : (0, UC.d)(FC) ? "the list of docs pages" : `the docs page ${(0,UC.i)(FC)}`
```

#### 268. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2713-L2714` → after: `L2713-L2714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2713-L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2713-L2714) · [Before (L2713-L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2713-L2714)

```diff
-         const UU = (0, TU.c)(WU.i, xU(null !== pU && void 0 !== pU ? pU : ZU));
-         return void 0 === UU ? `There is no list called ${pU}: ask for ${WU.h}.` : aU.index(UU)
+         const CC = (0, SC.b)(WC.l, ZC(null !== FC && void 0 !== FC ? FC : xC));
+         return void 0 === CC ? `There is no list called ${FC}: ask for ${WC.k}.` : zC.index(CC)
```

#### 269. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2719` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2719) · [Before (L2719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2719)

```diff
-       return `Nothing is called ${UU}.${""===cU?"":` The closest names are: ${cU}.`}`
+       return `Nothing is called ${CC}.${""===wC?"":` The closest names are: ${wC}.`}`
```

#### 270. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2733) · [Before (L2733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2733)

```diff
-           return cU((HU = UU.args.path, sU = pU.files, void 0 === HU ? "No path was given: give the path of a file from the list." : Object.hasOwn(sU, HU) ? "" === sU[HU] ? `${HU} is empty.` : sU[HU] : `There is no file called ${HU}. Their files are: ${Object.keys(sU).join(", ")} … [truncated]
+           return wC((yC = CC.args.path, kC = FC.files, void 0 === yC ? "No path was given: give the path of a file from the list." : Object.hasOwn(kC, yC) ? "" === kC[yC] ? `${yC} is empty.` : kC[yC] : `There is no file called ${yC}. Their files are: ${Object.keys(kC).join(", ")} … [truncated]
```

#### 271. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2738-L2740` → after: `L2738-L2740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2738-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2738-L2740) · [Before (L2738-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2738-L2740)

```diff
-             EU = Object.fromEntries(aU.map((pU => [`${CU.i}${pU}`, UU[pU]]))),
-             XU = aU.map((pU => `${CU.i}${pU}:\n${""===UU[pU]?"(empty)":UU[pU]}`)).join("\n\n"),
-             dU = aU.length > 1 ? `\n\n${(0,fU.t)(aU,CU.i)}` : "";
+             IC = Object.fromEntries(zC.map((FC => [`${fC.j}${FC}`, CC[FC]]))),
+             cC = zC.map((FC => `${fC.j}${FC}:\n${""===CC[FC]?"(empty)":CC[FC]}`)).join("\n\n"),
+             gC = zC.length > 1 ? `\n\n${(0,PC.s)(zC,fC.j)}` : "";
```

#### 272. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2742` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2742) · [Before (L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2742)

```diff
-             ...cU("" === XU ? `World Code has no code yet: ${CU.i}index.js is empty.` : `${XU}${dU}`),
+             ...wC("" === cC ? `World Code has no code yet: ${fC.j}index.js is empty.` : `${cC}${gC}`),
```

#### 273. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2753` → after: `L2753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2753) · [Before (L2753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2753)

```diff
-           return cU(await pU.fetchDocsPage(null !== (aU = UU.args.url) && void 0 !== aU ? aU : ""));
+           return wC(await FC.fetchDocsPage(null !== (zC = CC.args.url) && void 0 !== zC ? zC : ""));
```

#### 274. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2756-L2757` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2756-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2756-L2757) · [Before (L2756-L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2756-L2757)

```diff
-           const aU = pU.docs.searchNames(null !== (XU = UU.args.words) && void 0 !== XU ? XU : "", 20);
-           return cU(aU.length > 0 ? aU.join(", ") : `No block, item or mob name has any of the words "${null!==(dU=UU.args.words)&&void 0!==dU?dU:""}".`)
+           const zC = FC.docs.searchNames(null !== (cC = CC.args.words) && void 0 !== cC ? cC : "", 20);
+           return wC(zC.length > 0 ? zC.join(", ") : `No block, item or mob name has any of the words "${null!==(gC=CC.args.words)&&void 0!==gC?gC:""}".`)
```

#### 275. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2762) · [Before (L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2762)

```diff
-           return cU((0, lU.l)(UU.args.category));
+           return wC((0, aC.s)(CC.args.category));
```

#### 276. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2777) · [Before (L2777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2777)

```diff
-         } : UU.result), EU = null !== (cU = UU.worldCodeFiles) && void 0 !== cU ? cU : EU
+         } : CC.result), IC = null !== (wC = CC.worldCodeFiles) && void 0 !== wC ? wC : IC
```

#### 277. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2784-L2786` → after: `L2784-L2786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2784-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2784-L2786) · [Before (L2784-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2784-L2786)

```diff
-     var NU = aU(56038),
-       LU = aU(43528),
-       GU = aU(43563);
+     var qC = zC(55640),
+       dC = zC(43267),
+       hC = zC(43294);
```

#### 278. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2802` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2802) · [Before (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2802)

```diff
-       const aU = `\n[... ${UU.length-pU} more characters cut]`;
+       const zC = `\n[... ${CC.length-FC} more characters cut]`;
```

#### 279. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2813-L2814` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2813-L2814) · [Before (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2813-L2814)

```diff
-     var gU = aU(463),
-       mU = aU(7642);
+     var YC = zC(474),
+       rC = zC(7691);
```

#### 280. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2833` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2833) · [Before (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2833)

```diff
-         clientVersion: String(gU.b),
+         clientVersion: String(YC.e),
```

#### 281. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2837` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2837) · [Before (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2837)

```diff
-         safetyScores: null !== (cU = pU.safetyScores) && void 0 !== cU ? cU : []
+         safetyScores: null !== (wC = FC.safetyScores) && void 0 !== wC ? wC : []
```

#### 282. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2854` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2854) · [Before (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2854)

```diff
-         this.report = UU, this.chatId = (0, mU.c)(12), this.open = new Map
+         this.report = CC, this.chatId = (0, rC.b)(12), this.open = new Map
```

#### 283. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2915` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2915) · [Before (L2915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2915)

```diff
-       const pU = Promise.resolve().then((() => aU(56050)));
+       const FC = Promise.resolve().then((() => zC(55647)));
```

#### 284. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2925-L2928` → after: `L2925-L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2925-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2925-L2928) · [Before (L2925-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2925-L2928)

```diff
-     var Dp = aU(56061),
-       vp = aU(434),
-       Ap = aU(56050),
-       np = aU(56091);
+     var vF = zC(55658),
+       pF = zC(453),
+       nF = zC(55647),
+       MF = zC(55680);
```

#### 285. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2941` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2941) · [Before (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2941)

```diff
-       const EU = UU => new NU.e("unavailable", aU ? `${UU} ${aU}` : UU);
+       const IC = CC => new qC.d("unavailable", zC ? `${CC} ${zC}` : CC);
```

#### 286. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2944-L2945` → after: `L2944-L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2944-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2944-L2945) · [Before (L2944-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2944-L2945)

```diff
-           const UU = pU ? (0, np.k)(pU) : null;
-           return null === UU ? new NU.e("unavailable") : "noUsageLeft" === (null === pU || void 0 === pU ? void 0 : pU.availability) ? EU(UU) : new NU.e("unavailable", UU)
+           const CC = FC ? (0, MF.l)(FC) : null;
+           return null === CC ? new qC.d("unavailable") : "noUsageLeft" === (null === FC || void 0 === FC ? void 0 : FC.availability) ? IC(CC) : new qC.d("unavailable", CC)
```

#### 287. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2948` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2948) · [Before (L2948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2948)

```diff
-           return new NU.e("busy");
+           return new qC.d("busy");
```

#### 288. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2950` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2950) · [Before (L2950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2950)

```diff
-           return new NU.e("checkUnavailable");
+           return new qC.d("checkUnavailable");
```

#### 289. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2952) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2952)

```diff
-           return pU ? EU((0, np.h)(pU)) : new NU.e("tooLarge");
+           return FC ? IC((0, MF.i)(FC)) : new qC.d("tooLarge");
```

#### 290. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2954` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2954) · [Before (L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2954)

```diff
-           return new NU.e("tooLarge");
+           return new qC.d("tooLarge");
```

#### 291. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2956) · [Before (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2956)

```diff
-           return new NU.e("failed")
+           return new qC.d("failed")
```

#### 292. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2960` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2960) · [Before (L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2960)

```diff
-       if ((0, sU.n)(pU)) return {
+       if ((0, kC.q)(FC)) return {
```

#### 293. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2966` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2966) · [Before (L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2966)

```diff
-         if (EU instanceof vp.c && 413 === EU.httpCode) return {
+         if (IC instanceof pF.b && 413 === IC.httpCode) return {
```

#### 294. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2975` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2975) · [Before (L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2975)

```diff
-         jM: HU,
+         jN: yC,
```

#### 295. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2981` → after: `L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2981) · [Before (L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2981)

```diff
-       const AU = "superBotXd" === UU ? Dp.V : np.m,
+       const nC = "superBotXd" === CC ? vF.W : MF.n,
```

#### 296. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2983-L2984` → after: `L2983-L2984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2983-L2984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2983-L2984) · [Before (L2983-L2984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2983-L2984)

```diff
-           const pU = "superBotXd" === UU ? Dp.V.getState().status : np.m.getStatus();
-           return null !== pU && (0, np.q)(pU) ? pU : null
+           const FC = "superBotXd" === CC ? vF.W.getState().status : MF.n.getStatus();
+           return null !== FC && (0, MF.p)(FC) ? FC : null
```

#### 297. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2996` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2996) · [Before (L2996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2996)

```diff
-         VU = JSON.stringify((0, NU.x)(EU)),
+         tC = JSON.stringify((0, qC.q)(IC)),
```

#### 298. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2998` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L2998) · [Before (L2998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L2998)

```diff
-         CU = null !== HU && void 0 !== HU ? HU : aU[aU.length - 1],
+         fC = null !== yC && void 0 !== yC ? yC : zC[zC.length - 1],
```

#### 299. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3056` → after: `L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3056) · [Before (L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3056)

```diff
-       const WU = (0, NU.H)(pU, fU.answer, fU.reasoning, fU.toolCalls, fU.isCutShort);
+       const WC = (0, qC.x)(FC, PC.answer, PC.reasoning, PC.toolCalls, PC.isCutShort);
```

#### 300. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3086-L3089` → after: `L3086-L3089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3086-L3089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3086-L3089) · [Before (L3086-L3089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3086-L3089)

```diff
-     var Tp = aU(56099),
-       fp = aU(56106),
-       Wp = aU(8745),
-       qp = aU(55970);
+     var SF = zC(55684),
+       PF = zC(55688),
+       WF = zC(8795),
+       VF = zC(55577);
```

#### 301. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3160` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3160) · [Before (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3160)

```diff
-       return UU.length > 4 && UU.endsWith("ies") ? `${UU.slice(0,-3)}y` : UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU
+       return CC.length > 4 && CC.endsWith("ies") ? `${CC.slice(0,-3)}y` : CC.length > 3 && CC.endsWith("s") && !CC.endsWith("ss") ? CC.slice(0, -1) : CC
```

#### 302. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3176` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3176) · [Before (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3176)

```diff
-         cU = xp(pU ? UU : (0, Wp.x)(UU, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, Wp.n, (() => "projectRequire"))),
+         wC = ZF(FC ? CC : (0, WF.w)(CC, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, WF.m, (() => "projectRequire"))),
```

#### 303. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3179` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3179) · [Before (L3179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3179)

```diff
-         for (const cU of (0, Wp.e)(UU, /(global|window|document|process|require)\b\s*[.([]/g, Wp.n)) EU.has(cU[1]) || XU.has(cU[1]) || (EU.add(cU[1]), aU.push(`Line ${pU+1} uses "${cU[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
+         for (const wC of (0, WF.g)(CC, /(global|window|document|process|require)\b\s*[.([]/g, WF.m)) IC.has(wC[1]) || cC.has(wC[1]) || (IC.add(wC[1]), zC.push(`Line ${FC+1} uses "${wC[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
```

#### 304. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3194` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3194) · [Before (L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3194)

```diff
-         const nU = [null !== (XU = pU[EU - 2]) && void 0 !== XU ? XU : "", null !== (dU = pU[EU - 1]) && void 0 !== dU ? dU : "", UU.slice(0, hU)].join(" ");
+         const MC = [null !== (cC = FC[IC - 2]) && void 0 !== cC ? cC : "", null !== (gC = FC[IC - 1]) && void 0 !== gC ? gC : "", CC.slice(0, GC)].join(" ");
```

#### 305. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3196-L3197` → after: `L3196-L3197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3196-L3197) · [Before (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3196-L3197)

```diff
-         const MU = null !== (HU = null === (sU = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(vU)) || void 0 === sU ? void 0 : sU[1]) && void 0 !== HU ? HU : "coins";
-         aU.push(`Line ${EU+1} sets the saved "${MU}" back to ${AU} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${MU}") is null.`)
+         const NC = null !== (yC = null === (kC = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(pC)) || void 0 === kC ? void 0 : kC[1]) && void 0 !== yC ? yC : "coins";
+         zC.push(`Line ${IC+1} sets the saved "${NC}" back to ${nC} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${NC}") is null.`)
```

#### 306. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3206-L3207` → after: `L3206-L3207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3206-L3207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3206-L3207) · [Before (L3206-L3207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3206-L3207)

```diff
-           name: null !== (cU = aU[1]) && void 0 !== cU ? cU : aU[2],
-           body: UU.slice(aU.index, null !== (XU = null === (dU = pU[EU + 1]) || void 0 === dU ? void 0 : dU.index) && void 0 !== XU ? XU : UU.length)
+           name: null !== (wC = zC[1]) && void 0 !== wC ? wC : zC[2],
+           body: CC.slice(zC.index, null !== (cC = null === (gC = FC[IC + 1]) || void 0 === gC ? void 0 : gC.index) && void 0 !== cC ? cC : CC.length)
```

#### 307. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3217-L3218` → after: `L3217-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3217-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3217-L3218) · [Before (L3217-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3217-L3218)

```diff
-           aU = (-1 === UU ? EU : EU.slice(0, UU)).trim(),
-           cU = `## ${EU}`.replace(/\n\s*\n(\s*\n)+/g, "\n\n").trim();
+           zC = (-1 === CC ? IC : IC.slice(0, CC)).trim(),
+           wC = `## ${IC}`.replace(/\n\s*\n(\s*\n)+/g, "\n\n").trim();
```

#### 308. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3229` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3229) · [Before (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3229)

```diff
-       const EU = null !== (pU = null === (aU = UU.split("### Parameters:")[1]) || void 0 === aU ? void 0 : aU.split("###")[0]) && void 0 !== pU ? pU : "",
+       const IC = null !== (FC = null === (zC = CC.split("### Parameters:")[1]) || void 0 === zC ? void 0 : zC.split("###")[0]) && void 0 !== FC ? FC : "",
```

#### 309. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3277-L3279` → after: `L3277-L3279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3277-L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3277-L3279) · [Before (L3277-L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3277-L3279)

```diff
-         cU = `\\((?:[^()]*[\\s,])?${EU}(?![\\w$])[^()]*\\)`,
-         XU = new RegExp(`(?:const|let|var)\\s+${EU}(?![\\w$])|${EU}\\s*(?:\\+?=(?![=>])|=>)|${cU}\\s*=>|function\\s*[\\w$]*\\s*${cU}`, "g");
-       return 1 === (0, Wp.e)(UU, XU, Wp.n).length ? null === (aU = new RegExp(`\\b(?:const|let|var)\\s+${EU}\\s*=\\s*${Sp}\\s*(?:;|//|$)`, "m").exec(UU)) || void 0 === aU ? void 0 : aU[1] : void 0
+         wC = `\\((?:[^()]*[\\s,])?${IC}(?![\\w$])[^()]*\\)`,
+         cC = new RegExp(`(?:const|let|var)\\s+${IC}(?![\\w$])|${IC}\\s*(?:\\+?=(?![=>])|=>)|${wC}\\s*=>|function\\s*[\\w$]*\\s*${wC}`, "g");
+       return 1 === (0, WF.g)(CC, cC, WF.m).length ? null === (zC = new RegExp(`\\b(?:const|let|var)\\s+${IC}\\s*=\\s*${hF}\\s*(?:;|//|$)`, "m").exec(CC)) || void 0 === zC ? void 0 : zC[1] : void 0
```

#### 310. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3286-L3287` → after: `L3286-L3287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3286-L3287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3286-L3287) · [Before (L3286-L3287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3286-L3287)

```diff
-         EU = -1 === aU ? pU : pU.slice(0, aU + 1);
-       return EU.length > 110 ? `${EU.slice(0,107)}...` : EU
+         IC = -1 === zC ? FC : FC.slice(0, zC + 1);
+       return IC.length > 110 ? `${IC.slice(0,107)}...` : IC
```

#### 311. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3292) · [Before (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3292)

```diff
-       return null !== (pU = null === (aU = /\*\*Type:\*\*\s*`([^`]+)`/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : ""
+       return null !== (FC = null === (zC = /\*\*Type:\*\*\s*`([^`]+)`/.exec(CC)) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : ""
```

#### 312. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3298` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3298) · [Before (L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3298)

```diff
-       return EU = "api" === UU ? `api.${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "callback" === UU ? `${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "clientOption" === UU ? `${pU}: ${Qp(aU)}${cU?` \u2014 ${cU}`:""}` : pU, {
+       return IC = "api" === CC ? `api.${FC}(${dF(zC).join(", ")})${wC?` \u2014 ${wC}`:""}` : "callback" === CC ? `${FC}(${dF(zC).join(", ")})${wC?` \u2014 ${wC}`:""}` : "clientOption" === CC ? `${FC}: ${mF(zC)}${wC?` \u2014 ${wC}`:""}` : FC, {
```

#### 313. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3318` → after: `L3318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3318) · [Before (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3318)

```diff
-       return 0 === pU.length ? "" : 1 !== pU.length || aU ? ` Did you mean ${pU.map((UU=>`"${UU}"`)).join(" or ")}?` : ` The closest name is "${pU[0]}", which may be something else.`
+       return 0 === FC.length ? "" : 1 !== FC.length || zC ? ` Did you mean ${FC.map((CC=>`"${CC}"`)).join(" or ")}?` : ` The closest name is "${FC[0]}", which may be something else.`
```

#### 314. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3327` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3327) · [Before (L3327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3327)

```diff
-       const EU = null !== (pU = null === (aU = UU.split("## Mob Variations")[1]) || void 0 === aU ? void 0 : aU.split("```")[1]) && void 0 !== pU ? pU : "",
+       const IC = null !== (FC = null === (zC = CC.split("## Mob Variations")[1]) || void 0 === zC ? void 0 : zC.split("```")[1]) && void 0 !== FC ? FC : "",
```

#### 315. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3341` → after: `L3341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3341) · [Before (L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3341)

```diff
-             return null !== (aU = this.mobTypes.find((pU => pU.toLowerCase() === UU))) && void 0 !== aU ? aU : null
+             return null !== (zC = this.mobTypes.find((FC => FC.toLowerCase() === CC))) && void 0 !== zC ? zC : null
```

#### 316. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3356` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3356) · [Before (L3356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3356)

```diff
-         const EU = (0, lU.A)();
+         const IC = (0, aC.C)();
```

#### 317. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3362` → after: `L3362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3362) · [Before (L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3362)

```diff
-             this.wordCounts.set(UU, (null !== (cU = this.wordCounts.get(UU)) && void 0 !== cU ? cU : 0) + 1)
+             this.wordCounts.set(CC, (null !== (wC = this.wordCounts.get(CC)) && void 0 !== wC ? wC : 0) + 1)
```

#### 318. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3381` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3381) · [Before (L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3381)

```diff
-             return null !== (pU = UU[1]) && void 0 !== pU ? pU : UU[2]
+             return null !== (FC = CC[1]) && void 0 !== FC ? FC : CC[2]
```

#### 319. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3388` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3388) · [Before (L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3388)

```diff
-           for (const cU of (0, Wp.e)(UU, /([\w$]+)\s*\(/g, Wp.n)) {
+           for (const wC of (0, WF.g)(CC, /([\w$]+)\s*\(/g, WF.m)) {
```

#### 320. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3392` → after: `L3392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3392) · [Before (L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3392)

```diff
-             XU.has(dU) || EU.has(dU) || HU || "api" !== (null === (aU = this.byName.get(dU)) || void 0 === aU ? void 0 : aU.kind) || XU.set(dU, `Line ${pU+1} calls ${dU} without "api.", so it throws there. Did you mean api.${dU}?`)
+             cC.has(gC) || IC.has(gC) || yC || "api" !== (null === (zC = this.byName.get(gC)) || void 0 === zC ? void 0 : zC.kind) || cC.set(gC, `Line ${FC+1} calls ${gC} without "api.", so it throws there. Did you mean api.${gC}?`)
```

#### 321. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3401-L3402` → after: `L3401-L3402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3401-L3402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3401-L3402) · [Before (L3401-L3402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3401-L3402)

```diff
-           const pU = this.find(UU.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((UU => "api" === UU.kind)).slice(0, 2).map((UU => `api.${UU.name}`));
-           return `api.${UU} doesn't exist.${pU.length?` Did you mean ${pU.join(" or ")}?`:""}`
+           const FC = this.find(CC.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((CC => "api" === CC.kind)).slice(0, 2).map((CC => `api.${CC.name}`));
+           return `api.${CC} doesn't exist.${FC.length?` Did you mean ${FC.join(" or ")}?`:""}`
```

#### 322. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3422` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3422) · [Before (L3422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3422)

```diff
-               AU = vU ? null === (sU = new RegExp(`(?:^|[{,])\\s*${vU.replaceAll("$","\\$")}\\s*:\\s*${Sp}`, "m").exec(UU)) || void 0 === sU ? void 0 : sU[1] : void 0,
+               nC = pC ? null === (kC = new RegExp(`(?:^|[{,])\\s*${pC.replaceAll("$","\\$")}\\s*:\\s*${hF}`, "m").exec(CC)) || void 0 === kC ? void 0 : kC[1] : void 0,
```

#### 323. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3424-L3425` → after: `L3424-L3425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3424-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3424-L3425) · [Before (L3424-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3424-L3425)

```diff
-               MU = null !== (hU = null === (DU = new RegExp(`\\?\\s*${Sp}\\s*:\\s*${Sp}$`).exec(EU)) || void 0 === DU ? void 0 : DU.slice(1)) && void 0 !== hU ? hU : [];
-             for (const UU of [null !== (KU = null !== AU && void 0 !== AU ? AU : nU) && void 0 !== KU ? KU : EU, ...MU]) {
+               NC = null !== (GC = null === (vC = new RegExp(`\\?\\s*${hF}\\s*:\\s*${hF}$`).exec(IC)) || void 0 === vC ? void 0 : vC.slice(1)) && void 0 !== GC ? GC : [];
+             for (const CC of [null !== (iC = null !== nC && void 0 !== nC ? nC : MC) && void 0 !== iC ? iC : IC, ...NC]) {
```

#### 324. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3433` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3433) · [Before (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3433)

```diff
-         return [...aU].map((UU => `"${UU}" isn't an item or block name.${kp(this.suggestNames(UU))}`))
+         return [...zC].map((CC => `"${CC}" isn't an item or block name.${sF(this.suggestNames(CC))}`))
```

#### 325. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3446` → after: `L3446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3446) · [Before (L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3446)

```diff
-           return `"${pU}" isn't an item or block name, so giving or selling it fails. Did you mean "${aU}"?`
+           return `"${FC}" isn't an item or block name, so giving or selling it fails. Did you mean "${zC}"?`
```

#### 326. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3462` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3462) · [Before (L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3462)

```diff
-             return `"${pU}" isn't a block or item name, so comparing with it is never true. Did you mean "${aU}"?`
+             return `"${FC}" isn't a block or item name, so comparing with it is never true. Did you mean "${zC}"?`
```

#### 327. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3467-L3468` → after: `L3467-L3468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3467-L3468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3467-L3468) · [Before (L3467-L3468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3467-L3468)

```diff
-             aU = this.blockNames.has(pU) || !this.itemAndBlockNames.includes(pU) ? void 0 : [`Block of ${pU}`, `${pU} Block`].find((UU => this.blockNames.has(UU)));
-           !aU || UU.includes(`"${aU}"`) || UU.includes(`'${aU}'`) || dU.set(pU, aU)
+             zC = this.blockNames.has(FC) || !this.itemAndBlockNames.includes(FC) ? void 0 : [`Block of ${FC}`, `${FC} Block`].find((CC => this.blockNames.has(CC)));
+           !zC || CC.includes(`"${zC}"`) || CC.includes(`'${zC}'`) || gC.set(FC, zC)
```

#### 328. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3472` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3472) · [Before (L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3472)

```diff
-           return `"${pU}" is an item, not a block, so no block is ever called that. Did you mean "${aU}"?`
+           return `"${FC}" is an item, not a block, so no block is ever called that. Did you mean "${zC}"?`
```

#### 329. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3489-L3490` → after: `L3489-L3490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3489-L3490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3489-L3490) · [Before (L3489-L3490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3489-L3490)

```diff
-             } : EU.names.length > 0 || EU.isDecided ? EU : {
-               names: aU.length <= 2 ? aU : [],
+             } : IC.names.length > 0 || IC.isDecided ? IC : {
+               names: zC.length <= 2 ? zC : [],
```

#### 330. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3494` → after: `L3494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3494) · [Before (L3494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3494)

```diff
-           return `"${UU}" isn't a block or item name, so comparing a block with it is never true.${kp(cU)}`
+           return `"${CC}" isn't a block or item name, so comparing a block with it is never true.${sF(wC)}`
```

#### 331. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3508` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3508) · [Before (L3508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3508)

```diff
-               if (UU.text.includes(`"${EU}"`)) continue;
+               if (CC.text.includes(`"${IC}"`)) continue;
```

#### 332. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3510-L3511` → after: `L3510-L3511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3510-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3510-L3511) · [Before (L3510-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3510-L3511)

```diff
-                 dU = XU.length > 0 ? `Did you mean ${XU.map((UU=>`"${UU}"`)).join(" or ")}?` : /Return false/i.test(UU.text) ? `To stop it, return false instead of "${EU}".` : "Check the Docs for what it can return.";
-               pU.add(`${aU} can't use "${EU}" to stop anything. ${dU}`)
+                 gC = cC.length > 0 ? `Did you mean ${cC.map((CC=>`"${CC}"`)).join(" or ")}?` : /Return false/i.test(CC.text) ? `To stop it, return false instead of "${IC}".` : "Check the Docs for what it can return.";
+               FC.add(`${zC} can't use "${IC}" to stop anything. ${gC}`)
```

#### 333. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3521` → after: `L3521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3521) · [Before (L3521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3521)

```diff
-           return !aU.some((UU => UU.startsWith(`${pU} `)))
+           return !zC.some((CC => CC.startsWith(`${FC} `)))
```

#### 334. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3527` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3527) · [Before (L3527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3527)

```diff
-           EU = Object.hasOwn(qp.b, aU) ? qp.b[aU] : void 0;
+           IC = Object.hasOwn(VF.d, zC) ? VF.d[zC] : void 0;
```

#### 335. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3536-L3537` → after: `L3536-L3537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3536-L3537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3536-L3537) · [Before (L3536-L3537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3536-L3537)

```diff
-         const cU = UU.trim().replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).map((UU => Object.hasOwn(qp.c, UU) ? qp.c[UU] : UU)).filter(Boolean).join(" "),
-           XU = null !== (pU = this.namesByLowerCase.get(aU)) && void 0 !== pU ? pU : this.namesByLowerCase.get(cU);
+         const wC = CC.trim().replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).map((CC => Object.hasOwn(VF.g, CC) ? VF.g[CC] : CC)).filter(Boolean).join(" "),
+           cC = null !== (FC = this.namesByLowerCase.get(zC)) && void 0 !== FC ? FC : this.namesByLowerCase.get(wC);
```

#### 336. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3569) · [Before (L3569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3569)

```diff
-             UU && EU.set(UU, (null !== (aU = EU.get(UU)) && void 0 !== aU ? aU : 0) + pU)
+             CC && IC.set(CC, (null !== (zC = IC.get(CC)) && void 0 !== zC ? zC : 0) + FC)
```

#### 337. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3575` → after: `L3575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3575) · [Before (L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3575)

```diff
-         for (const vU of `${UU}\n${pU}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
+         for (const pC of `${CC}\n${FC}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
```

#### 338. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3577` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3577) · [Before (L3577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3577)

```diff
-           cU(this.byName.get(null !== (HU = null !== (sU = vU[1]) && void 0 !== sU ? sU : vU[2]) && void 0 !== HU ? HU : vU[3]), vU[1] || vU[2] ? 4 : 2)
+           wC(this.byName.get(null !== (yC = null !== (kC = pC[1]) && void 0 !== kC ? kC : pC[2]) && void 0 !== yC ? yC : pC[3]), pC[1] || pC[2] ? 4 : 2)
```

#### 339. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3579` → after: `L3579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3579) · [Before (L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3579)

```diff
-         for (const vU of (0, Wp.e)(pU, /([A-Za-z_$][\w$]*)\s*\(/g, Wp.n)) {
+         for (const pC of (0, WF.g)(FC, /([A-Za-z_$][\w$]*)\s*\(/g, WF.m)) {
```

#### 340. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3588-L3589` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3588-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3588-L3589) · [Before (L3588-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3588-L3589)

```diff
-             const aU = 1 / Math.log2(2 + (null !== (DU = this.wordCounts.get(pU)) && void 0 !== DU ? DU : 0));
-             vU.nameWords.has(pU) ? UU += 3 * aU : vU.textWords.has(pU) && (UU += aU)
+             const zC = 1 / Math.log2(2 + (null !== (vC = this.wordCounts.get(FC)) && void 0 !== vC ? vC : 0));
+             pC.nameWords.has(FC) ? CC += 3 * zC : pC.textWords.has(FC) && (CC += zC)
```

#### 341. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3605` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3605) · [Before (L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3605)

```diff
-         return null !== (pU = null !== (aU = this.byName.get(EU)) && void 0 !== aU ? aU : this.sections.find((UU => UU.name.toLowerCase() === cU))) && void 0 !== pU ? pU : null
+         return null !== (FC = null !== (zC = this.byName.get(IC)) && void 0 !== zC ? zC : this.sections.find((CC => CC.name.toLowerCase() === wC))) && void 0 !== FC ? FC : null
```

#### 342. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3635-L3638` → after: `L3635-L3638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3635-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3635-L3638) · [Before (L3635-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3635-L3638)

```diff
-     var wp = aU(55912),
-       Op = aU(43590),
-       Ua = aU(55983),
-       pa = aU(55879);
+     var rF = zC(55522),
+       AF = zC(43322),
+       oF = zC(55585),
+       Cz = zC(55498);
```

#### 343. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3698) · [Before (L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3698)

```diff
-           return cU ? `${EU} didn't accept your key: it may be wrong or deleted.` : `${EU} didn't accept your key: it may be wrong or deleted. Check it on ${EU}'s website.`;
+           return wC ? `${IC} didn't accept your key: it may be wrong or deleted.` : `${IC} didn't accept your key: it may be wrong or deleted. Check it on ${IC}'s website.`;
```

#### 344. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3700` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3700) · [Before (L3700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3700)

```diff
-           return cU ? `${EU} stopped your key for now: it has used all it can.` : `${EU} stopped your key for now: it has used all it can. Check it on ${EU}'s website.`;
+           return wC ? `${IC} stopped your key for now: it has used all it can.` : `${IC} stopped your key for now: it has used all it can. Check it on ${IC}'s website.`;
```

#### 345. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3702` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3702) · [Before (L3702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3702)

```diff
-           return `Too many requests to ${aU} right now. Wait a minute and try again.`;
+           return `Too many requests to ${zC} right now. Wait a minute and try again.`;
```

#### 346. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3704` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3704) · [Before (L3704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3704)

```diff
-           return `${EU} can't find ${aU}. Pick another model, or press Check for new models in AI settings.`;
+           return `${IC} can't find ${zC}. Pick another model, or press Check for new models in AI settings.`;
```

#### 347. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3706) · [Before (L3706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3706)

```diff
-           return `${aU} took too long to answer.`;
+           return `${zC} took too long to answer.`;
```

#### 348. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3708` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3708) · [Before (L3708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3708)

```diff
-           return cU ? `Couldn't reach ${EU}. Check the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama see its help.` : `Couldn't reach ${EU}. Check your internet and your key.`;
+           return wC ? `Couldn't reach ${IC}. Check the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama see its help.` : `Couldn't reach ${IC}. Check your internet and your key.`;
```

#### 349. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3710` → after: `L3710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3710) · [Before (L3710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3710)

```diff
-           return `${EU} doesn't work from where you are.`;
+           return `${IC} doesn't work from where you are.`;
```

#### 350. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3714) · [Before (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3714)

```diff
-           return `${aU} can't be used right now. Try again in a minute.`
+           return `${zC} can't be used right now. Try again in a minute.`
```

#### 351. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3726` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3726) · [Before (L3726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3726)

```diff
-           return `Not answered: ${EU} didn't accept your key.`;
+           return `Not answered: ${IC} didn't accept your key.`;
```

#### 352. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3728) · [Before (L3728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3728)

```diff
-           return `Not answered: ${EU} couldn't find ${aU}.`;
+           return `Not answered: ${IC} couldn't find ${zC}.`;
```

#### 353. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3730` → after: `L3730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3730) · [Before (L3730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3730)

```diff
-           return `Not answered: ${EU} stopped your key for now.`;
+           return `Not answered: ${IC} stopped your key for now.`;
```

#### 354. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3732` → after: `L3732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3732) · [Before (L3732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3732)

```diff
-           return `Not answered: too many requests to ${aU}.`;
+           return `Not answered: too many requests to ${zC}.`;
```

#### 355. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3734) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3734)

```diff
-           return `Not answered: ${aU} took too long.`;
+           return `Not answered: ${zC} took too long.`;
```

#### 356. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3736` → after: `L3736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3736) · [Before (L3736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3736)

```diff
-           return `Not answered: couldn't reach ${EU}.`;
+           return `Not answered: couldn't reach ${IC}.`;
```

#### 357. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3738` → after: `L3738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3738) · [Before (L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3738)

```diff
-           return `Not answered: ${EU} doesn't work from where you are.`;
+           return `Not answered: ${IC} doesn't work from where you are.`;
```

#### 358. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3742) · [Before (L3742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3742)

```diff
-           return `Not answered: ${aU} couldn't be used.`
+           return `Not answered: ${zC} couldn't be used.`
```

#### 359. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3760` → after: `L3760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3760) · [Before (L3760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3760)

```diff
-           ...pa.f,
+           ...Cz.e,
```

#### 360. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3793-L3795` → after: `L3793-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3793-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3793-L3795) · [Before (L3793-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3793-L3795)

```diff
-     var Da = aU(56077),
-       va = aU(56086),
-       Aa = aU(56068);
+     var Gz = zC(55669),
+       vz = zC(55675),
+       pz = zC(55661);
```

#### 361. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3811` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3811) · [Before (L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3811)

```diff
-         company: (0, va.j)(pU.provider, pU.baseUrl, !0),
+         company: (0, vz.m)(FC.provider, FC.baseUrl, !0),
```

#### 362. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3813` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3813) · [Before (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3813)

```diff
-         detail: UU.detail && (0, Da.z)(UU.detail, pU.key)
+         detail: CC.detail && (0, Gz.y)(CC.detail, FC.key)
```

#### 363. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3856-L3859` → after: `L3856-L3859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3856-L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3856-L3859) · [Before (L3856-L3859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3856-L3859)

```diff
-     var Va = aU(56111),
-       ba = aU(1609),
-       Ca = aU(43578),
-       ra = aU(43556);
+     var iz = zC(55694),
+       tz = zC(1598),
+       Jz = zC(43308),
+       fz = zC(43287);
```

#### 364. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3871` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3871) · [Before (L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3871)

```diff
-         children: [(0, dU.jsx)(nU.b, {
+         children: [(0, gC.jsx)(MC.c, {
```

#### 365. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3881` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3881) · [Before (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3881)

```diff
-             children: pU ? cU : XU
+             children: FC ? wC : cC
```

#### 366. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3894` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3894) · [Before (L3894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3894)

```diff
-       } = (0, ba.J)(), {
+       } = (0, tz.D)(), {
```

#### 367. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3897` → after: `L3897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3897) · [Before (L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3897)

```diff
-       } = (0, GU.c)(SU), {
+       } = (0, hC.e)(TC), {
```

#### 368. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3900-L3901` → after: `L3900-L3901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3900-L3901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3900-L3901) · [Before (L3900-L3901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3900-L3901)

```diff
-       } = (0, GU.c)(ra.i), [hU] = (0, bU.v)(bU.g);
-       return aU || XU || sU || bU.g.canChange ? (0, dU.jsxs)("div", {
+       } = (0, hC.e)(fz.j), [GC] = (0, JC.B)(JC.j);
+       return zC || cC || kC || JC.j.canChange ? (0, gC.jsxs)("div", {
```

#### 369. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3922` → after: `L3922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3922) · [Before (L3922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3922)

```diff
-           onChange: Ca.f,
+           onChange: Jz.h,
```

#### 370. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3926` → after: `L3926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3926) · [Before (L3926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3926)

```diff
-         }), bU.g.canChange && (0, dU.jsx)(Ta, {
+         }), JC.j.canChange && (0, gC.jsx)(Uz, {
```

#### 371. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3928) · [Before (L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3928)

```diff
-           onChange: Ca.d,
+           onChange: Jz.e,
```

#### 372. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3935` → after: `L3935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3935) · [Before (L3935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3935)

```diff
-     aU(56114);
+     zC(55699);
```

#### 373. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3980` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3980) · [Before (L3980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3980)

```diff
-           const pU = (0, va.j)(UU.provider, UU.baseUrl, !0);
+           const FC = (0, vz.m)(CC.provider, CC.baseUrl, !0);
```

#### 374. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3983` → after: `L3983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3983) · [Before (L3983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3983)

```diff
-             const aU = await (0, Aa.l)({
+             const zC = await (0, pz.i)({
```

#### 375. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3990-L3991` → after: `L3990-L3991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3990-L3991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3990-L3991) · [Before (L3990-L3991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3990-L3991)

```diff
-               text: `${pU} listed no models, so your models stay as they were.`
-             }) : Aa.p.refreshModels(UU.id, aU, {
+               text: `${FC} listed no models, so your models stay as they were.`
+             }) : pz.o.refreshModels(CC.id, zC, {
```

#### 376. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L3996` → after: `L3996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L3996) · [Before (L3996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L3996)

```diff
-               text: `${pU}'s models are up to date.`
+               text: `${FC}'s models are up to date.`
```

#### 377. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4001` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4001) · [Before (L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4001)

```diff
-               text: (0, Da.t)(aU instanceof Da.d ? aU.problem : "failed", UU.provider)
+               text: (0, Gz.t)(zC instanceof Gz.c ? zC.problem : "failed", CC.provider)
```

#### 378. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4039) · [Before (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4039)

```diff
-               children: [1 === HU.length ? "Forget your key" : `Forget all ${HU.length} keys`, " in this browser?", (0, dU.jsx)("button", {
+               children: [1 === yC.length ? "Forget your key" : `Forget all ${yC.length} keys`, " in this browser?", (0, gC.jsx)("button", {
```

#### 379. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4042` → after: `L4042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4042) · [Before (L4042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4042)

```diff
-                   Aa.p.removeAll(), AU(!1), DU(null), MU(!0)
+                   pz.o.removeAll(), nC(!1), vC(null), NC(!0)
```

#### 380. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4094` → after: `L4094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4094) · [Before (L4094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4094)

```diff
-             zI: UU => {
+             kE: CC => {
```

#### 381. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4096` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4096) · [Before (L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4096)

```diff
-               const aU = (null === (pU = Aa.p.activeKey()) || void 0 === pU ? void 0 : pU.id) === UU.id,
+               const zC = (null === (FC = pz.o.activeKey()) || void 0 === FC ? void 0 : FC.id) === CC.id,
```

#### 382. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4099-L4101` → after: `L4099-L4101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4099-L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4099-L4101) · [Before (L4099-L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4099-L4101)

```diff
-                 name: (0, Aa.k)(UU, !0),
-                 label: (0, va.j)(UU.provider, UU.baseUrl, !0),
-                 keyPage: va.w[UU.provider].keyPage,
+                 name: (0, pz.f)(CC, !0),
+                 label: (0, vz.m)(CC.provider, CC.baseUrl, !0),
+                 keyPage: vz.u[CC.provider].keyPage,
```

#### 383. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4115` → after: `L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4115) · [Before (L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4115)

```diff
-     var la = aU(56088);
+     var Vz = zC(55677);
```

#### 384. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4124` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4124) · [Before (L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4124)

```diff
-         href: va.w[pU].keyPage,
+         href: vz.u[FC].keyPage,
```

#### 385. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4138` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4138) · [Before (L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4138)

```diff
-               children: va.w[UU].shortName
+               children: vz.u[CC].shortName
```

#### 386. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4155` → after: `L4155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4155) · [Before (L4155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4155)

```diff
-             null === (aU = null !== EU && void 0 !== EU ? EU : HU.current) || void 0 === aU || aU.scrollIntoView({
+             null === (zC = null !== IC && void 0 !== IC ? IC : yC.current) || void 0 === zC || zC.scrollIntoView({
```

#### 387. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4167` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4167) · [Before (L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4167)

```diff
-       const sU = aU ? va.w[aU] : null;
+       const kC = zC ? vz.u[zC] : null;
```

#### 388. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4175` → after: `L4175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4175) · [Before (L4175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4175)

```diff
-             children: sU ? `An API key works like a password for ${sU.shortName}'s AI (it isn't your ${sU.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
+             children: kC ? `An API key works like a password for ${kC.shortName}'s AI (it isn't your ${kC.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
```

#### 389. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4177` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4177) · [Before (L4177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4177)

```diff
-             children: ["You make it on ", sU ? `${sU.shortName}'s website` : (0, dU.jsx)(Pa, {}), ", and see how much you've used or delete it there."]
+             children: ["You make it on ", kC ? `${kC.shortName}'s website` : (0, gC.jsx)(Rz, {}), ", and see how much you've used or delete it there."]
```

#### 390. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4179` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4179) · [Before (L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4179)

```diff
-             children: ["Your key stays in this browser and only goes to ", null !== (pU = null === sU || void 0 === sU ? void 0 : sU.shortName) && void 0 !== pU ? pU : "that company", ", never to Bloxd."]
+             children: ["Your key stays in this browser and only goes to ", null !== (FC = null === kC || void 0 === kC ? void 0 : kC.shortName) && void 0 !== FC ? FC : "that company", ", never to Bloxd."]
```

#### 391. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4238` → after: `L4238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4238) · [Before (L4238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4238)

```diff
-       } = (0, Aa.m)(), [AU, nU] = (0, EU.useState)(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.provider) && void 0 !== pU ? pU : null), [MU, KU] = (0, EU.useState)(!!sU), [VU, bU] = (0, EU.useState)(""), CU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU … [truncated]
+       } = (0, pz.m)(), [nC, MC] = (0, IC.useState)(null !== (FC = null === kC || void 0 === kC ? void 0 : kC.provider) && void 0 !== FC ? FC : null), [NC, iC] = (0, IC.useState)(!!kC), [tC, JC] = (0, IC.useState)(""), fC = null !== (zC = null === kC || void 0 === kC ? void 0 : kC … [truncated]
```

#### 392. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4240` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4240) · [Before (L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4240)

```diff
-         return UU === (null === sU || void 0 === sU ? void 0 : sU.provider) && ("custom" !== UU || (null !== (pU = (0, va.q)(fU)) && void 0 !== pU ? pU : "") === (null !== (aU = sU.baseUrl) && void 0 !== aU ? aU : ""))
+         return CC === (null === kC || void 0 === kC ? void 0 : kC.provider) && ("custom" !== CC || (null !== (FC = (0, vz.q)(PC)) && void 0 !== FC ? FC : "") === (null !== (zC = kC.baseUrl) && void 0 !== zC ? zC : ""))
```

#### 393. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4243-L4244` → after: `L4243-L4244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4243-L4244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4243-L4244) · [Before (L4243-L4244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4243-L4244)

```diff
-         return "" === pU && "" !== CU && qU(UU) ? CU : pU
-       }, [FU, PU] = (0, EU.useState)(""), [IU, ZU] = (0, EU.useState)(null !== (XU = null === sU || void 0 === sU ? void 0 : sU.name) && void 0 !== XU ? XU : ""), [xU, zU] = (0, EU.useState)(!1), [BU, uU] = (0, EU.useState)(null), [YU, NU] = (0, EU.useState)(""), [LU, GU] = (0, E … [truncated]
+         return "" === FC && "" !== fC && VC(CC) ? fC : FC
+       }, [RC, OC] = (0, IC.useState)(""), [bC, xC] = (0, IC.useState)(null !== (cC = null === kC || void 0 === kC ? void 0 : kC.name) && void 0 !== cC ? cC : ""), [ZC, EC] = (0, IC.useState)(!1), [QC, DC] = (0, IC.useState)(null), [uC, qC] = (0, IC.useState)(""), [dC, hC] = (0, I … [truncated]
```

#### 394. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4268` → after: `L4268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4268) · [Before (L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4268)

```diff
-           const pU = null !== AU && void 0 !== AU ? AU : (0, va.h)(UU),
+           const FC = null !== nC && void 0 !== nC ? nC : (0, vz.h)(CC),
```

#### 395. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4280` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4280) · [Before (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4280)

```diff
-             const UU = await (0, Aa.l)({
+             const CC = await (0, pz.i)({
```

#### 396. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4283-L4284` → after: `L4283-L4284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4283-L4284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4283-L4284) · [Before (L4283-L4284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4283-L4284)

```diff
-               baseUrl: null !== EU && void 0 !== EU ? EU : void 0,
-               modelName: xU ? FU : void 0
+               baseUrl: null !== IC && void 0 !== IC ? IC : void 0,
+               modelName: ZC ? RC : void 0
```

#### 397. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4288` → after: `L4288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4288) · [Before (L4288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4288)

```diff
-             const HU = Aa.p.getState().selected,
+             const yC = pz.o.getState().selected,
```

#### 398. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4290` → after: `L4290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4290) · [Before (L4290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4290)

```diff
-             NU(null !== (XU = null === (dU = null !== hU && void 0 !== hU ? hU : (0, la.c)(UU)) || void 0 === dU ? void 0 : dU.id) && void 0 !== XU ? XU : "")
+             qC(null !== (cC = null === (gC = null !== GC && void 0 !== GC ? GC : (0, Vz.b)(CC)) || void 0 === gC ? void 0 : gC.id) && void 0 !== cC ? cC : "")
```

#### 399. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4294-L4297` → after: `L4294-L4297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4294-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4294-L4297) · [Before (L4294-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4294-L4297)

```diff
-             const UU = HU instanceof Da.d ? HU.problem : "failed";
-             if (eU(HU instanceof Da.d && HU.detail ? (0, Da.z)(HU.detail, aU) : null), "badKey" === UU && "" === aU) return void iU("This address needs a key.");
-             const EU = "badKey" !== UU || MU ? "" : ` If it isn't from ${va.w[pU].shortName}, pick the company it's from.`;
-             iU(`${(0,Da.t)(UU,pU)}${EU}`)
+             const CC = yC instanceof Gz.c ? yC.problem : "failed";
+             if (mC(yC instanceof Gz.c && yC.detail ? (0, Gz.y)(yC.detail, zC) : null), "badKey" === CC && "" === zC) return void BC("This address needs a key.");
+             const IC = "badKey" !== CC || NC ? "" : ` If it isn't from ${vz.u[FC].shortName}, pick the company it's from.`;
+             BC(`${(0,Gz.t)(CC,FC)}${IC}`)
```

#### 400. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4302` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4302) · [Before (L4302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4302)

```diff
-           const pU = Aa.p.addKey({
+           const FC = pz.o.addKey({
```

#### 401. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4305` → after: `L4305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4305) · [Before (L4305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4305)

```diff
-             baseUrl: "custom" === AU && null !== (UU = (0, va.q)(fU)) && void 0 !== UU ? UU : void 0,
+             baseUrl: "custom" === nC && null !== (CC = (0, vz.q)(PC)) && void 0 !== CC ? CC : void 0,
```

#### 402. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4308` → after: `L4308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4308) · [Before (L4308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4308)

```diff
-           ("" !== IU.trim() || sU) && Aa.p.renameKey(pU, IU), hU()
+           ("" !== bC.trim() || kC) && pz.o.renameKey(FC, bC), GC()
```

#### 403. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4321` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4321) · [Before (L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4321)

```diff
-             value: null !== AU && void 0 !== AU ? AU : "",
+             value: null !== nC && void 0 !== nC ? nC : "",
```

#### 404. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4330) · [Before (L4330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4330)

```diff
-             }), va.s.map((UU => (0, dU.jsx)("option", {
+             }), vz.r.map((CC => (0, gC.jsx)("option", {
```

#### 405. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4332` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4332) · [Before (L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4332)

```diff
-               children: va.w[UU].name
+               children: vz.u[CC].name
```

#### 406. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4350` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4350) · [Before (L4350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4350)

```diff
-           }), (!sU || fU !== (null !== (HU = sU.baseUrl) && void 0 !== HU ? HU : "")) && (0, dU.jsx)(Za, {})]
+           }), (!kC || PC !== (null !== (yC = kC.baseUrl) && void 0 !== yC ? yC : "")) && (0, gC.jsx)(bz, {})]
```

#### 407. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4421` → after: `L4421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4421) · [Before (L4421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4421)

```diff
-             hint: UU.tier ? la.i[UU.tier] : "",
+             hint: CC.tier ? Vz.k[CC.tier] : "",
```

#### 408. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4423` → after: `L4423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4423) · [Before (L4423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4423)

```diff
-               keyId: null !== AU && void 0 !== AU ? AU : "",
+               keyId: null !== nC && void 0 !== nC ? nC : "",
```

#### 409. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4446-L4447` → after: `L4446-L4447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4446-L4447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4446-L4447) · [Before (L4446-L4447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4446-L4447)

```diff
-             maxLength: Aa.h,
-             placeholder: AU && "custom" !== AU ? `Like My ${va.w[AU].shortName}` : "Like Home server",
+             maxLength: pz.e,
+             placeholder: nC && "custom" !== nC ? `Like My ${vz.u[nC].shortName}` : "Like Home server",
```

#### 410. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4473` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4473) · [Before (L4473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4473)

```diff
-             children: LU ? QU ? "Testing the connection\u2026" : "Testing your key\u2026" : mU ? `Save and use ${mU.name}` : QU ? "Test connection" : "Test key"
+             children: dC ? LC ? "Testing the connection\u2026" : "Testing your key\u2026" : rC ? `Save and use ${rC.name}` : LC ? "Test connection" : "Test key"
```

#### 411. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4478-L4479` → after: `L4478-L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4478-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4478-L4479) · [Before (L4478-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4478-L4479)

```diff
-     var Ba = aU(40095),
-       ua = aU(40092);
+     var Ez = zC(39784),
+       Qz = zC(39776);
```

#### 412. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4490-L4491` → after: `L4490-L4491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4490-L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4490-L4491) · [Before (L4490-L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4490-L4491)

```diff
-       } = (0, ba.J)();
-       return (0, dU.jsx)(ua.g, {
+       } = (0, tz.D)();
+       return (0, gC.jsx)(Qz.h, {
```

#### 413. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4494` → after: `L4494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4494) · [Before (L4494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4494)

```diff
-         text: XU(`codeEditorAiTutorial:${pU}`),
+         text: cC(`codeEditorAiTutorial:${FC}`),
```

#### 414. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4508` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4508) · [Before (L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4508)

```diff
-         (0, Ba.G)("aiNotes", !pU)
+         (0, Ez.K)("aiNotes", !FC)
```

#### 415. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4510` → after: `L4510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4510) · [Before (L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4510)

```diff
-         (0, Ba.G)("aiGameSettings", aU)
+         (0, Ez.K)("aiGameSettings", zC)
```

#### 416. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4512-L4513` → after: `L4512-L4513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4512-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4512-L4513) · [Before (L4512-L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4512-L4513)

```diff
-         (0, Ba.G)("aiEdits", cU)
-       }), [cU]), (0, ua.j)("aiHelperOverview")
+         (0, Ez.K)("aiEdits", wC)
+       }), [wC]), (0, Qz.l)("aiHelperOverview")
```

#### 417. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4515` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4515) · [Before (L4515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4515)

```diff
-     var La = aU(1685);
+     var qz = zC(1670);
```

#### 418. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4558-L4559` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4558-L4559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4558-L4559) · [Before (L4558-L4559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4558-L4559)

```diff
-       const pU = (0, Aa.k)(UU, !0);
-       return UU.model.name.toLowerCase().startsWith(pU.toLowerCase()) ? UU.model.name : `${pU} \xb7 ${UU.model.name}`
+       const FC = (0, pz.f)(CC, !0);
+       return CC.model.name.toLowerCase().startsWith(FC.toLowerCase()) ? CC.model.name : `${FC} \xb7 ${CC.model.name}`
```

#### 419. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4573) · [Before (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4573)

```diff
-       } = (0, Aa.m)(), vU = (0, Dp.Z)(), AU = (0, Dp.r)(vU);
+       } = (0, pz.m)(), pC = (0, vF.Z)(), nC = (0, vF.t)(pC);
```

#### 420. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4575` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4575) · [Before (L4575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4575)

```diff
-         Dp.V.refresh(), np.m.refresh(), (0, Tp.i)()
+         vF.W.refresh(), MF.n.refresh(), (0, SF.f)()
```

#### 421. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4602` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4602) · [Before (L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4602)

```diff
-             "Escape" !== UU.key || (0, La.f)(UU) || (UU.stopPropagation(), UU.preventDefault(), (0, Va.dismissSuperBotXdNotice)() || (0, Tp.e)() || CU())
+             "Escape" !== CC.key || (0, qz.g)(CC) || (CC.stopPropagation(), CC.preventDefault(), (0, iz.dismissSuperBotXdNotice)() || (0, SF.c)() || fC())
```

#### 422. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4609` → after: `L4609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4609) · [Before (L4609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4609)

```diff
-         TU = rU ? "Bot.xd (free) \xb7 once" : hU ? ja(hU) : AU ? Dp.F : "Bot.xd (free)";
+         SC = UC ? "Bot.xd (free) \xb7 once" : GC ? Bz(GC) : nC ? vF.I : "Bot.xd (free)";
```

#### 423. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4621` → after: `L4621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4621) · [Before (L4621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4621)

```diff
-           "aria-label": `AI model: ${TU}`,
+           "aria-label": `AI model: ${SC}`,
```

#### 424. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4639` → after: `L4639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4639) · [Before (L4639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4639)

```diff
-             title: `Allow AI to make edits to my code is ${aU?"on":"off"}, in AI settings`,
+             title: `Allow AI to make edits to my code is ${zC?"on":"off"}, in AI settings`,
```

#### 425. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4730-L4731` → after: `L4730-L4731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4730-L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4730-L4731) · [Before (L4730-L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4730-L4731)

```diff
-     var ta = aU(5157),
-       Ja = aU(43);
+     var Lz = zC(5159),
+       lz = zC(53);
```

#### 426. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4740` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4740) · [Before (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4740)

```diff
-           aU(null !== (pU = UU.error) && void 0 !== pU ? pU : new Error("IndexedDB transaction failed"))
+           zC(null !== (FC = CC.error) && void 0 !== FC ? FC : new Error("IndexedDB transaction failed"))
```

#### 427. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4743` → after: `L4743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4743) · [Before (L4743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4743)

```diff
-           aU(null !== (pU = UU.error) && void 0 !== pU ? pU : new Error("IndexedDB transaction aborted"))
+           zC(null !== (FC = CC.error) && void 0 !== FC ? FC : new Error("IndexedDB transaction aborted"))
```

#### 428. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4747` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4747) · [Before (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4747)

```diff
-     var oa = aU(7292);
+     var jz = zC(7295);
```

#### 429. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4750` → after: `L4750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4750) · [Before (L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4750)

```diff
-       if (pU) return UU.includes(`"${pU}"`) ? `"${pU}"` : UU.includes(pU) ? pU : void 0
+       if (FC) return CC.includes(`"${FC}"`) ? `"${FC}"` : CC.includes(FC) ? FC : void 0
```

#### 430. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4784` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4784) · [Before (L4784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4784)

```diff
-             className: XU()("WorldCodeAiDiffLine", `WorldCodeAiDiff-${UU.kind}`, EU && "WorldCodeAiDiff-marked"),
+             className: cC()("WorldCodeAiDiffLine", `WorldCodeAiDiff-${CC.kind}`, IC && "WorldCodeAiDiff-marked"),
```

#### 431. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4854` → after: `L4854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4854) · [Before (L4854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4854)

```diff
-       return cU(UU) === cU(pU) ? EU : cU(UU) === cU(pU - 864e5) ? `yesterday ${EU}` : cE(UU, pU)
+       return wC(CC) === wC(FC) ? IC : wC(CC) === wC(FC - 864e5) ? `yesterday ${IC}` : II(CC, FC)
```

#### 432. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4860` → after: `L4860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4860) · [Before (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4860)

```diff
-       if (aU < 60) return `${aU} min ago`;
+       if (zC < 60) return `${zC} min ago`;
```

#### 433. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4862` → after: `L4862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4862) · [Before (L4862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4862)

```diff
-       if (EU < 24) return `${EU} h ago`;
+       if (IC < 24) return `${IC} h ago`;
```

#### 434. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4864` → after: `L4864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4864) · [Before (L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4864)

```diff
-       return 1 === cU ? "1 day ago" : `${cU} days ago`
+       return 1 === wC ? "1 day ago" : `${wC} days ago`
```

#### 435. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4870-L4871` → after: `L4870-L4871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4870-L4871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4870-L4871) · [Before (L4870-L4871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4870-L4871)

```diff
-         const XU = null !== (EU = UU.files[aU]) && void 0 !== EU ? EU : "";
-         return (null !== (cU = pU[aU]) && void 0 !== cU ? cU : "") === XU ? [] : [{
+         const cC = null !== (IC = CC.files[zC]) && void 0 !== IC ? IC : "";
+         return (null !== (wC = FC[zC]) && void 0 !== wC ? wC : "") === cC ? [] : [{
```

#### 436. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4883` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4883) · [Before (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4883)

```diff
-       return `${(EU>pU/2?aU.slice(0,EU):aU).replace(/[\s,;:.]+$/,"")}\u2026`
+       return `${(IC>FC/2?zC.slice(0,IC):zC).replace(/[\s,;:.]+$/,"")}\u2026`
```

#### 437. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4894` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4894) · [Before (L4894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4894)

```diff
-       const [hU, DU] = (0, EU.useState)(!1), [vU, AU] = (0, EU.useState)(!1), nU = pU.did ? `Before: ${pU.did}` : pU.label, MU = dE(nU), KU = pU.did && pU.label.startsWith('Before "') ? pU.label.slice(7) : null, VU = null === KU ? null : dE(KU, 50), bU = null !== VU && null !== K … [truncated]
+       const [GC, vC] = (0, IC.useState)(!1), [pC, nC] = (0, IC.useState)(!1), MC = FC.did ? `Before: ${FC.did}` : FC.label, NC = cI(MC), iC = FC.did && FC.label.startsWith('Before "') ? FC.label.slice(7) : null, tC = null === iC ? null : cI(iC, 50), JC = null !== tC && null !== i … [truncated]
```

#### 438. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4919-L4920` → after: `L4919-L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4919-L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4919-L4920) · [Before (L4919-L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4919-L4920)

```diff
-         const XU = null !== (EU = pU.files[UU]) && void 0 !== EU ? EU : "",
-           dU = null !== (cU = aU[UU]) && void 0 !== cU ? cU : "";
+         const cC = null !== (IC = FC.files[CC]) && void 0 !== IC ? IC : "",
+           gC = null !== (wC = zC[CC]) && void 0 !== wC ? wC : "";
```

#### 439. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4934` → after: `L4934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4934) · [Before (L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4934)

```diff
-             children: [vU || !MU ? nU : MU, (MU || bU) && (0, dU.jsx)("button", {
+             children: [pC || !NC ? MC : NC, (NC || JC) && (0, gC.jsx)("button", {
```

#### 440. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4946` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L4946) · [Before (L4946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L4946)

```diff
-               children: ["You asked: ", vU || !bU ? KU : bU]
+               children: ["You asked: ", pC || !JC ? iC : JC]
```

#### 441. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5022` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5022) · [Before (L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5022)

```diff
-     var hE = aU(55955);
+     var kI = zC(55562);
```

#### 442. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5028` → after: `L5028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5028) · [Before (L5028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5028)

```diff
-         uF: cU,
+         Kx: wC,
```

#### 443. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5031` → after: `L5031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5031) · [Before (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5031)

```diff
-       const [HU, sU] = (0, EU.useState)(""), [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), nU = pU.length >= hE.m, MU = aU.callbacks.length + aU.commands.length + aU.functions.length > 0;
+       const [yC, kC] = (0, IC.useState)(""), [GC, vC] = (0, IC.useState)(null), [pC, nC] = (0, IC.useState)(!1), MC = FC.length >= kI.p, NC = zC.callbacks.length + zC.commands.length + zC.functions.length > 0;
```

#### 444. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5052` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5052) · [Before (L5052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5052)

```diff
-               "aria-label": `Delete note: ${UU}`,
+               "aria-label": `Delete note: ${CC}`,
```

#### 445. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5073` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5073) · [Before (L5073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5073)

```diff
-             maxLength: hE.q,
+             maxLength: kI.s,
```

#### 446. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5090) · [Before (L5090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5090)

```diff
-           children: ["That's ", hE.m, " notes, the most it keeps: delete one to add another."]
+           children: ["That's ", kI.p, " notes, the most it keeps: delete one to add another."]
```

#### 447. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5100` → after: `L5100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5100) · [Before (L5100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5100)

```diff
-             children: [(0, hE.h)(UU), " ", (0, dU.jsx)("code", {
+             children: [(0, kI.j)(CC), " ", (0, gC.jsx)("code", {
```

#### 448. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5171) · [Before (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5171)

```diff
-     var nE = aU(55962);
+     var nI = zC(55567);
```

#### 449. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5196` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5196) · [Before (L5196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5196)

```diff
-           }, `${pU}:${UU}`)))
+           }, `${FC}:${CC}`)))
```

#### 450. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5199) · [Before (L5199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5199)

```diff
-           children: ["Apply ", aU - EU > 1 ? `steps ${EU+1} to ${aU}` : `step ${aU}`, " to your code and try it, then build step ", aU + 1, "."]
+           children: ["Apply ", zC - IC > 1 ? `steps ${IC+1} to ${zC}` : `step ${zC}`, " to your code and try it, then build step ", zC + 1, "."]
```

#### 451. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5201` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5201) · [Before (L5201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5201)

```diff
-           ...pa.f,
+           ...Cz.e,
```

#### 452. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5206` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5206) · [Before (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5206)

```diff
-           children: EU < aU ? `Build step ${aU+1} anyway` : `Build step ${aU+1}`
+           children: IC < zC ? `Build step ${zC+1} anyway` : `Build step ${zC+1}`
```

#### 453. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5218` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5218) · [Before (L5218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5218)

```diff
-       return `${UU}\n\nYou asked me: "${pU}" ${null===aU?"I don't mind: choose what works best.":`My answer: ${aU.replace(/\.$/,"")}.`} Build it now, without asking again.`
+       return `${CC}\n\nYou asked me: "${FC}" ${null===zC?"I don't mind: choose what works best.":`My answer: ${zC.replace(/\.$/,"")}.`} Build it now, without asking again.`
```

#### 454. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5237-L5238` → after: `L5237-L5238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5237-L5238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5237-L5238) · [Before (L5237-L5238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5237-L5238)

```diff
-               ...pa.f,
-               key: `${pU}:${UU}`,
+               ...Cz.e,
+               key: `${FC}:${CC}`,
```

#### 455. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5271) · [Before (L5271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5271)

```diff
-             ...pa.f,
+             ...Cz.e,
```

#### 456. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5448) · [Before (L5448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5448)

```diff
-           fU = null !== rU && void 0 !== rU ? rU : cU;
+           PC = null !== UC && void 0 !== UC ? UC : wC;
```

#### 457. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5452-L5454` → after: `L5452-L5454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5452-L5454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5452-L5454) · [Before (L5452-L5454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5452-L5454)

```diff
-           raw: null !== (sU = null === TU || void 0 === TU ? void 0 : TU.text) && void 0 !== sU ? sU : "",
-           start: null !== (hU = null === TU || void 0 === TU ? void 0 : TU.start) && void 0 !== hU ? hU : 0,
-           end: null !== (DU = null === TU || void 0 === TU ? void 0 : TU.end) && void 0 !== DU ? DU : 0,
+           raw: null !== (kC = null === SC || void 0 === SC ? void 0 : SC.text) && void 0 !== kC ? kC : "",
+           start: null !== (GC = null === SC || void 0 === SC ? void 0 : SC.start) && void 0 !== GC ? GC : 0,
+           end: null !== (vC = null === SC || void 0 === SC ? void 0 : SC.end) && void 0 !== vC ? vC : 0,
```

#### 458. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5497` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5497) · [Before (L5497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5497)

```diff
-         XU = aU, cU = `${dU=aU.includes(UU)&&!aU.includes(EU)?EU:UU}${XU.slice(0,200).replace(/\\/g,"\\\\").replace('"'===dU?/"/g:/'/g,`\\${dU}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0 … [truncated]
+         cC = zC, wC = `${gC=zC.includes(CC)&&!zC.includes(IC)?IC:CC}${cC.slice(0,200).replace(/\\/g,"\\\\").replace('"'===gC?/"/g:/'/g,`\\${gC}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0 … [truncated]
```

#### 459. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5509` → after: `L5509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5509) · [Before (L5509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5509)

```diff
-         const HU = new Map(WE(null !== (EU = UU[cU]) && void 0 !== EU ? EU : "").map((UU => [UU.key, UU.value]))),
+         const yC = new Map(PI(null !== (IC = CC[wC]) && void 0 !== IC ? IC : "").map((CC => [CC.key, CC.value]))),
```

#### 460. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5515) · [Before (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5515)

```diff
-           pU && pU.value !== aU && sU.get(UU) === pU.value && (hU = null !== (DU = qE(hU, pU, aU)) && void 0 !== DU ? DU : hU)
+           FC && FC.value !== zC && kC.get(CC) === FC.value && (GC = null !== (vC = WI(GC, FC, zC)) && void 0 !== vC ? vC : GC)
```

#### 461. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5527` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5527) · [Before (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5527)

```diff
-         const aU = Math.min(3, (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length);
+         const zC = Math.min(3, (null !== (FC = String(CC).split(".")[1]) && void 0 !== FC ? FC : "").length);
```

#### 462. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5539` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5539) · [Before (L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5539)

```diff
-       return "boolean" === typeof UU ? UU ? "on" : "off" : "number" === typeof UU ? String(UU) : UU.length > 20 ? `\u201c${UU.slice(0,19)}\u2026\u201d` : `\u201c${UU}\u201d`
+       return "boolean" === typeof CC ? CC ? "on" : "off" : "number" === typeof CC ? String(CC) : CC.length > 20 ? `\u201c${CC.slice(0,19)}\u2026\u201d` : `\u201c${CC}\u201d`
```

#### 463. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5544) · [Before (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5544)

```diff
-       if (0 === UU.length) return `Before ${pU} settings`;
+       if (0 === CC.length) return `Before ${FC} settings`;
```

#### 464. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5546-L5548` → after: `L5546-L5548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5546-L5548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5546-L5548) · [Before (L5546-L5548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5546-L5548)

```diff
-         EU = UU.slice(0, aU).map((UU => `${UU.name} ${UU.from} \u2192 ${UU.to}`)),
-         cU = UU.length > aU ? ` and ${UU.length-aU} more` : "";
-       return `Before ${pU} settings: ${EU.join(", ")}${cU}`
+         IC = CC.slice(0, zC).map((CC => `${CC.name} ${CC.from} \u2192 ${CC.to}`)),
+         wC = CC.length > zC ? ` and ${CC.length-zC} more` : "";
+       return `Before ${FC} settings: ${IC.join(", ")}${wC}`
```

#### 465. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5559) · [Before (L5559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5559)

```diff
-       return `Before undoing settings: ${(UU.length>3?[...UU.slice(0,3),UU.length-3+" more"]:UU).join(", ")}`
+       return `Before undoing settings: ${(CC.length>3?[...CC.slice(0,3),CC.length-3+" more"]:CC).join(", ")}`
```

#### 466. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5572` → after: `L5572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5572) · [Before (L5572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5572)

```diff
-         pU.add(null !== (aU = null !== (EU = cU[1]) && void 0 !== EU ? EU : cU[2]) && void 0 !== aU ? aU : cU[3])
+         FC.add(null !== (zC = null !== (IC = wC[1]) && void 0 !== IC ? IC : wC[2]) && void 0 !== zC ? zC : wC[3])
```

#### 467. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5622) · [Before (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5622)

```diff
-         const XU = null !== (cU = YE.get(pU)) && void 0 !== cU ? cU : [];
+         const cC = null !== (wC = DI.get(FC)) && void 0 !== wC ? wC : [];
```

#### 468. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5633` → after: `L5633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5633) · [Before (L5633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5633)

```diff
-           return EU[pU] && null !== (aU = UU.uses) && void 0 !== aU ? aU : []
+           return IC[FC] && null !== (zC = CC.uses) && void 0 !== zC ? zC : []
```

#### 469. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5637) · [Before (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5637)

```diff
-           return EU[pU] || (null !== (aU = UU.uses) && void 0 !== aU ? aU : []).some((UU => cU.has(UU)))
+           return IC[FC] || (null !== (zC = CC.uses) && void 0 !== zC ? zC : []).some((CC => wC.has(CC)))
```

#### 470. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5644` → after: `L5644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5644) · [Before (L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5644)

```diff
-           const EU = (null !== (HU = UU.takesOut) && void 0 !== HU ? HU : []).filter((UU => ("CONFIG" === UU || YE.has(UU)) && !dU.has(UU)));
+           const IC = (null !== (yC = CC.takesOut) && void 0 !== yC ? yC : []).filter((CC => ("CONFIG" === CC || DI.has(CC)) && !gC.has(CC)));
```

#### 471. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5648) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5648)

```diff
-           }, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)) || (null !== (sU = UU.removedUses) && void 0 !== sU ? sU : []).some((UU => cU.has(UU))) ? void 0 : "takesOut"
+           }, FC, zC) || void 0 !== CC.why && hI(zC, qI(CC.why)) || (null !== (kC = CC.removedUses) && void 0 !== kC ? kC : []).some((CC => wC.has(CC))) ? void 0 : "takesOut"
```

#### 472. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5701` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5701) · [Before (L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5701)

```diff
-       return null !== (pU = eE.get(UU)) && void 0 !== pU ? pU : "CONFIG" === UU ? "Settings" : void 0
+       return null !== (FC = XI.get(CC)) && void 0 !== FC ? FC : "CONFIG" === CC ? "Settings" : void 0
```

#### 473. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5727) · [Before (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5727)

```diff
-             name: void 0 === XU ? null : null !== (cU = mE(XU)) && void 0 !== cU ? cU : null,
+             name: void 0 === cC ? null : null !== (wC = YI(cC)) && void 0 !== wC ? wC : null,
```

#### 474. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5779` → after: `L5779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5779) · [Before (L5779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5779)

```diff
-       return HU.every((UU => yE(UU.removed) && yE(UU.added))) ? HU : [UU]
+       return yC.every((CC => eI(CC.removed) && eI(CC.added))) ? yC : [CC]
```

#### 475. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5831` → after: `L5831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5831) · [Before (L5831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5831)

```diff
-       return EU ? null !== (pU = null !== (aU = EU[1]) && void 0 !== aU ? aU : EU[2]) && void 0 !== pU ? pU : EU[3] : void 0
+       return IC ? null !== (FC = null !== (zC = IC[1]) && void 0 !== zC ? zC : IC[2]) && void 0 !== FC ? FC : IC[3] : void 0
```

#### 476. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5859` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5859) · [Before (L5859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5859)

```diff
-       return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
+       return CC.length <= 1 ? null !== (FC = CC[0]) && void 0 !== FC ? FC : "" : `${CC.slice(0,-1).join(", ")} and ${CC[CC.length-1]}`
```

#### 477. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5874` → after: `L5874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5874) · [Before (L5874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5874)

```diff
-         return (0, Wp.e)(pU, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, Wp.n).map((UU => UU[0])).filter((UU => !cc.has(UU)))
+         return (0, WF.g)(FC, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, WF.m).map((CC => CC[0])).filter((CC => !Iw.has(CC)))
```

#### 478. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5907` → after: `L5907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5907) · [Before (L5907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5907)

```diff
-           return aU ? [null !== (pU = aU[1]) && void 0 !== pU ? pU : aU[2]] : []
+           return zC ? [null !== (FC = zC[1]) && void 0 !== FC ? FC : zC[2]] : []
```

#### 479. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5911` → after: `L5911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5911) · [Before (L5911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5911)

```diff
-           return vU.has(UU) ? `"${pU}"` : pU
+           return pC.has(CC) ? `"${FC}"` : FC
```

#### 480. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5919` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5919) · [Before (L5919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5919)

```diff
-               return null !== (pU = sU.get(UU)) && void 0 !== pU ? pU : UU
+               return null !== (FC = kC.get(CC)) && void 0 !== FC ? FC : CC
```

#### 481. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5922` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5922) · [Before (L5922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5922)

```diff
-           pU = [XU.length > 0 ? `${UU(XU)} \u2014 changed` : "", dU.length > 0 ? `${UU(dU)} \u2014 added` : "", HU.length > 0 ? `${UU(HU)} \u2014 taken out` : ""].filter(Boolean),
+           FC = [cC.length > 0 ? `${CC(cC)} \u2014 changed` : "", gC.length > 0 ? `${CC(gC)} \u2014 added` : "", yC.length > 0 ? `${CC(yC)} \u2014 taken out` : ""].filter(Boolean),
```

#### 482. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5933` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5933) · [Before (L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5933)

```diff
-       const MU = [XU.length > 0 ? `changes ${pc(XU.map(AU))}` : "", dU.length > 0 ? `adds ${pc(dU.map(AU))}` : "", HU.length > 0 ? `takes out ${pc(HU.map(AU))}` : ""].filter(Boolean);
+       const NC = [cC.length > 0 ? `changes ${Cw(cC.map(nC))}` : "", gC.length > 0 ? `adds ${Cw(gC.map(nC))}` : "", yC.length > 0 ? `takes out ${Cw(yC.map(nC))}` : ""].filter(Boolean);
```

#### 483. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5949) · [Before (L5949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5949)

```diff
-             named: `${aU} \u2014 changed`,
+             named: `${zC} \u2014 changed`,
```

#### 484. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5956) · [Before (L5956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5956)

```diff
-             named: `Changes ${/\bfunction\b|=>/.test(UU)?`"${ac(pU)}"`:ac(pU)}`,
+             named: `Changes ${/\bfunction\b|=>/.test(CC)?`"${Fw(FC)}"`:Fw(FC)}`,
```

#### 485. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5965` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5965) · [Before (L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5965)

```diff
-         named: 0 === UU.added.length ? `Takes out lines from line ${aU}` : `Changes line ${aU}`,
+         named: 0 === CC.added.length ? `Takes out lines from line ${zC}` : `Changes line ${zC}`,
```

#### 486. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L5975) · [Before (L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L5975)

```diff
-       const EU = (null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => {
+       const IC = (null !== (zC = CC.parts) && void 0 !== zC ? zC : []).map((CC => {
```

#### 487. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6022` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6022) · [Before (L6022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6022)

```diff
-             DU = !cU && hU ? hU : aU,
+             vC = !wC && GC ? GC : zC,
```

#### 488. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6039` → after: `L6039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6039) · [Before (L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6039)

```diff
-           return `${null!==(pU=UU.also)&&void 0!==pU?pU:""}|${UU.label}|${null!==(aU=UU.detail)&&void 0!==aU?aU:""}`
+           return `${null!==(FC=CC.also)&&void 0!==FC?FC:""}|${CC.label}|${null!==(zC=CC.detail)&&void 0!==zC?zC:""}`
```

#### 489. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6048) · [Before (L6048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6048)

```diff
-           label: `${aU.label} (line ${pU})`
+           label: `${zC.label} (line ${FC})`
```

#### 490. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6058` → after: `L6058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6058) · [Before (L6058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6058)

```diff
-       return `${EU.join("\n")}${cU}`
+       return `${IC.join("\n")}${wC}`
```

#### 491. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6082) · [Before (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6082)

```diff
-       return (0, Wp.e)(UU, nc, Mc).map((UU => [UU.index, UU.index + UU[0].length]))
+       return (0, WF.g)(CC, Mw, Nw).map((CC => [CC.index, CC.index + CC[0].length]))
```

#### 492. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6093` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6093) · [Before (L6093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6093)

```diff
-       for (const XU of UU.matchAll(new RegExp(`(^|[.!?]\\s+|\\n\\s*)I(?:'ve|\u2019ve| have)?( also)? (${Dc})\\b`, "g"))) {
+       for (const cC of CC.matchAll(new RegExp(`(^|[.!?]\\s+|\\n\\s*)I(?:'ve|\u2019ve| have)?( also)? (${vw})\\b`, "g"))) {
```

#### 493. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6103` → after: `L6103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6103) · [Before (L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6103)

```diff
-             words: `${XU[2]?"It also":"This"} ${hc[XU[3]]}`
+             words: `${cC[2]?"It also":"This"} ${Gw[cC[3]]}`
```

#### 494. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6105` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6105) · [Before (L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6105)

```diff
-           for (const UU of sU.matchAll(new RegExp(`\\b(and|then|also) (${Dc})\\b(?!\\s+(?:of|by|from|with|when|if|in|on|at|to|for|so|as|after|before|into)\\b)`, "g"))) aU(cU + UU.index) || EU.push({
+           for (const CC of kC.matchAll(new RegExp(`\\b(and|then|also) (${vw})\\b(?!\\s+(?:of|by|from|with|when|if|in|on|at|to|for|so|as|after|before|into)\\b)`, "g"))) zC(wC + CC.index) || IC.push({
```

#### 495. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6108) · [Before (L6108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6108)

```diff
-             words: `${UU[1]} ${hc[UU[2]]}`
+             words: `${CC[1]} ${Gw[CC[2]]}`
```

#### 496. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6121) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6121)

```diff
-           words: `will ${cU=XU[1],"has"===cU?"have":cU.endsWith("ies")?`${cU.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(cU)?cU.slice(0,-2):cU.slice(0,-1)}`
+           words: `will ${wC=cC[1],"has"===wC?"have":wC.endsWith("ies")?`${wC.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(wC)?wC.slice(0,-2):wC.slice(0,-1)}`
```

#### 497. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6131` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6131) · [Before (L6131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6131)

```diff
-     var rc = aU(56043);
+     var Uw = zC(55643);
```

#### 498. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6160` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6160) · [Before (L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6160)

```diff
-       }, CU = `WorldCodeAiSetting-${pU}-${aU.key}`;
+       }, fC = `WorldCodeAiSetting-${FC}-${zC.key}`;
```

#### 499. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6172) · [Before (L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6172)

```diff
-           children: [(0, dU.jsx)(nU.b, {
+           children: [(0, gC.jsx)(MC.c, {
```

#### 500. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6186` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6186) · [Before (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6186)

```diff
-             "aria-label": `Less ${vU}`,
+             "aria-label": `Less ${pC}`,
```

#### 501. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6198` → after: `L6198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6198) · [Before (L6198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6198)

```diff
-             value: null !== HU && void 0 !== HU ? HU : String(aU.value),
+             value: null !== yC && void 0 !== yC ? yC : String(zC.value),
```

#### 502. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6205` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6205) · [Before (L6205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6205)

```diff
-               UU.stopPropagation(), (0, La.f)(UU.nativeEvent) || ("Enter" === UU.key ? bU() : "Escape" === UU.key && sU(null))
+               CC.stopPropagation(), (0, qz.g)(CC.nativeEvent) || ("Enter" === CC.key ? JC() : "Escape" === CC.key && kC(null))
```

#### 503. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6209` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6209) · [Before (L6209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6209)

```diff
-             "aria-label": `More ${vU}`,
+             "aria-label": `More ${pC}`,
```

#### 504. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6332) · [Before (L6332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6332)

```diff
-         const aU = (0, TU.c)(Pc, pU);
+         const zC = (0, SC.b)(Ow, FC);
```

#### 505. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6367-L6369` → after: `L6367-L6369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6367-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6367-L6369) · [Before (L6367-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6367-L6369)

```diff
-     var Yc = aU(3995),
-       Nc = aU(2376),
-       Lc = aU(11128);
+     var uw = zC(4006),
+       qw = zC(2362),
+       dw = zC(11255);
```

#### 506. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6374` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6374) · [Before (L6374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6374)

```diff
-       } = (0, ba.J)(), [pU, aU] = (0, Nc.d)(UU, "aiHelperRefusal:helpline", "site");
+       } = (0, tz.D)(), [FC, zC] = (0, qw.d)(CC, "aiHelperRefusal:helpline", "site");
```

#### 507. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6376-L6378` → after: `L6376-L6378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6376-L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6376-L6378) · [Before (L6376-L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6376-L6378)

```diff
-         children: [pU, (0, dU.jsx)(Lc.e, {
-           href: `https://${Yc.h}`,
-           children: Yc.h
+         children: [FC, (0, gC.jsx)(dw.c, {
+           href: `https://${uw.d}`,
+           children: uw.d
```

#### 508. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6448` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6448) · [Before (L6448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6448)

```diff
-         aU.set(cU, (null !== (EU = aU.get(cU)) && void 0 !== EU ? EU : 0) + 1)
+         zC.set(wC, (null !== (IC = zC.get(wC)) && void 0 !== IC ? IC : 0) + 1)
```

#### 509. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6452` → after: `L6452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6452) · [Before (L6452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6452)

```diff
-         const EU = null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : 0;
+         const IC = null !== (FC = zC.get(CC)) && void 0 !== FC ? FC : 0;
```

#### 510. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6460` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6460) · [Before (L6460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6460)

```diff
-         return [...null !== (pU = UU.why) && void 0 !== pU ? pU : [], ...(null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => UU.why)), ...tc(UU.before, UU.after)]
+         return [...null !== (FC = CC.why) && void 0 !== FC ? FC : [], ...(null !== (zC = CC.parts) && void 0 !== zC ? zC : []).map((CC => CC.why)), ...lw(CC.before, CC.after)]
```

#### 511. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6473` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6473) · [Before (L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6473)

```diff
-       if ((null !== (aU = null === (EU = UU.request) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0) > sU.f || (null !== (cU = null === (XU = UU.code) || void 0 === XU ? void 0 : XU.length) && void 0 !== cU ? cU : 0) > sU.f) throw new NU.e("tooLarge", "This file … [truncated]
+       if ((null !== (zC = null === (IC = CC.request) || void 0 === IC ? void 0 : IC.length) && void 0 !== zC ? zC : 0) > kC.i || (null !== (wC = null === (cC = CC.code) || void 0 === cC ? void 0 : cC.length) && void 0 !== wC ? wC : 0) > kC.i) throw new qC.d("tooLarge", "This file … [truncated]
```

#### 512. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6494` → after: `L6494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6494) · [Before (L6494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6494)

```diff
-       return !Number.isFinite(aU) || aU <= 0 ? UU : {
+       return !Number.isFinite(zC) || zC <= 0 ? CC : {
```

#### 513. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6496` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6496) · [Before (L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6496)

```diff
-         [pU]: [...null !== (EU = UU[pU]) && void 0 !== EU ? EU : [], aU].slice(-10)
+         [FC]: [...null !== (IC = CC[FC]) && void 0 !== IC ? IC : [], zC].slice(-10)
```

#### 514. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6508` → after: `L6508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6508) · [Before (L6508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6508)

```diff
-       if (pU < 60) return `about ${pU} seconds`;
+       if (FC < 60) return `about ${FC} seconds`;
```

#### 515. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6512-L6513` → after: `L6512-L6513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6512-L6513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6512-L6513) · [Before (L6512-L6513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6512-L6513)

```diff
-         XU = `${EU} ${1===EU?"minute":"minutes"}`;
-       return 0 === cU ? `about ${XU}` : `about ${XU} ${cU} seconds`
+         cC = `${IC} ${1===IC?"minute":"minutes"}`;
+       return 0 === wC ? `about ${cC}` : `about ${cC} ${wC} seconds`
```

#### 516. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6518-L6520` → after: `L6518-L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6518-L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6518-L6520) · [Before (L6518-L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6518-L6520)

```diff
-       const EU = pU && null !== (aU = UU[pU]) && void 0 !== aU ? aU : [],
-         cU = EU.length >= 2 ? EU : Object.values(UU).flat();
-       return cU.length < 2 ? "Usually under a minute." : `Usually ${Oc(wc(cU))}.`
+       const IC = FC && null !== (zC = CC[FC]) && void 0 !== zC ? zC : [],
+         wC = IC.length >= 2 ? IC : Object.values(CC).flat();
+       return wC.length < 2 ? "Usually under a minute." : `Usually ${ow(Aw(wC))}.`
```

#### 517. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6526` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6526) · [Before (L6526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6526)

```diff
-         const pU = JSON.parse(null !== (UU = localStorage.getItem(gc)) && void 0 !== UU ? UU : "{}");
+         const FC = JSON.parse(null !== (CC = localStorage.getItem(Yw)) && void 0 !== CC ? CC : "{}");
```

#### 518. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6541-L6545` → after: `L6541-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6541-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6541-L6545) · [Before (L6541-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6541-L6545)

```diff
-     var EX = aU(2038),
-       cX = aU(8691),
-       XX = aU(56005),
-       dX = aU(55928),
-       HX = aU(56029);
+     var Ic = zC(2028),
+       wc = zC(8737),
+       cc = zC(55609),
+       gc = zC(55534),
+       yc = zC(55633);
```

#### 519. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6552` → after: `L6552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6552) · [Before (L6552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6552)

```diff
-           return !(0, CU.g)(pU)
+           return !(0, fC.e)(FC)
```

#### 520. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6556-L6557` → after: `L6556-L6557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6556-L6557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6556-L6557) · [Before (L6556-L6557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6556-L6557)

```diff
-         dU = (0, fU.u)(cU),
-         HU = XU && cU.includes(dU) && (0, fU.A)(EU, UU.activePath, !1) !== dU,
+         gC = (0, PC.v)(wC),
+         yC = cC && wC.includes(gC) && (0, PC.B)(IC, CC.activePath, !1) !== gC,
```

#### 521. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6566` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6566) · [Before (L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6566)

```diff
-             ...HX.c,
+             ...yc.d,
```

#### 522. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6571` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6571) · [Before (L6571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6571)

```diff
-         hU = (0, fU.j)(sU),
+         GC = (0, PC.i)(kC),
```

#### 523. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6582-L6586` → after: `L6582-L6586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6582-L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6582-L6586) · [Before (L6582-L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6582-L6586)

```diff
-         vU = aU ? `It is a code block: a block in the world holding JavaScript that runs on the game server when a player clicks it. ${fU.q}` : "It is World Code: JavaScript that runs on the game server for one world.",
-         AU = [...new Set((0, dX.i)(null !== (pU = EU[dU]) && void 0 !== pU ? pU : "").map((UU => UU.name)))],
-         nU = HU ? `, except to add a new callback or function to ${dU} by its name with replace_function${AU.length>0?` (not ${AU.join(", ")}, which it has already)`:""}` : "",
-         MU = XU ? `\nYou can see only the open file's code: change only that file${nU}, and never write the other files listed.\n` : "";
-       return `Help me with the code of my game in Bloxd, a voxel game. ${vU}\n\n${cX.m} Before you answer, read it and, wherever you can, the pages it links to that your answer needs, and use only the api methods, callbacks and client options they give, with their exact names.\n\ … [truncated]
+         pC = zC ? `It is a code block: a block in the world holding JavaScript that runs on the game server when a player clicks it. ${PC.p}` : "It is World Code: JavaScript that runs on the game server for one world.",
+         nC = [...new Set((0, gc.i)(null !== (FC = IC[gC]) && void 0 !== FC ? FC : "").map((CC => CC.name)))],
+         MC = yC ? `, except to add a new callback or function to ${gC} by its name with replace_function${nC.length>0?` (not ${nC.join(", ")}, which it has already)`:""}` : "",
+         NC = cC ? `\nYou can see only the open file's code: change only that file${MC}, and never write the other files listed.\n` : "";
+       return `Help me with the code of my game in Bloxd, a voxel game. ${pC}\n\n${wc.k} Before you answer, read it and, wherever you can, the pages it links to that your answer needs, and use only the api methods, callbacks and client options they give, with their exact names.\n\ … [truncated]
```

#### 524. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6588` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6588) · [Before (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6588)

```diff
-     var hX = aU(43568);
+     var Gc = zC(43297);
```

#### 525. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6590-L6591` → after: `L6590-L6591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6590-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6590-L6591) · [Before (L6590-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6590-L6591)

```diff
-       vX = new hX.b((() => {
-         Ja.g.setItem(DX, !0)
+       pc = new Gc.c((() => {
+         lz.k.setItem(vc, !0)
```

#### 526. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6598` → after: `L6598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6598) · [Before (L6598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6598)

```diff
-           } = await aU.e(195).then((() => aU(11125)));
+           } = await zC.e(195).then((() => zC(11247)));
```

#### 527. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6624` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6624) · [Before (L6624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6624)

```diff
-           } = (0, cX.i)(EU),
+           } = (0, wc.j)(IC),
```

#### 528. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6634` → after: `L6634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6634) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6634)

```diff
-         (0, ta.h)(EU).then((() => {
+         (0, Lz.k)(IC).then((() => {
```

#### 529. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6640` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6640) · [Before (L6640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6640)

```diff
-       !0 !== Ja.g.getItem(DX) ? vX.ask().then((UU => {
+       !0 !== lz.k.getItem(vc) ? pc.ask().then((CC => {
```

#### 530. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6674` → after: `L6674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6674) · [Before (L6674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6674)

```diff
-             children: [AX[XU.how].hint, " ", (0, dU.jsx)(Lc.e, {
+             children: [nc[cC.how].hint, " ", (0, gC.jsx)(dw.c, {
```

#### 531. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6678) · [Before (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6678)

```diff
-           }), (0, dU.jsxs)(vU.e, {
+           }), (0, gC.jsxs)(pC.d, {
```

#### 532. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6698) · [Before (L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6698)

```diff
-             }), (0, dU.jsx)(AU.j, {
+             }), (0, gC.jsx)(nC.q, {
```

#### 533. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6716-L6717` → after: `L6716-L6717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6716-L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6716-L6717) · [Before (L6716-L6717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6716-L6717)

```diff
-     var KX = aU(56119),
-       VX = aU(43621);
+     var ic = zC(55703),
+       tc = zC(43367);
```

#### 534. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6734` → after: `L6734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6734) · [Before (L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6734)

```diff
-       return `Moving to ${UU} code\u2026`
+       return `Moving to ${CC} code\u2026`
```

#### 535. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6738` → after: `L6738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6738) · [Before (L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6738)

```diff
-       return UU.fromLine === UU.toLine ? `line ${UU.fromLine}` : `lines ${UU.fromLine}-${UU.toLine}`
+       return CC.fromLine === CC.toLine ? `line ${CC.fromLine}` : `lines ${CC.fromLine}-${CC.toLine}`
```

#### 536. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6742-L6743` → after: `L6742-L6743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6742-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6742-L6743) · [Before (L6742-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6742-L6743)

```diff
-       const pU = UU.text.length > 4e3 ? `${UU.text.slice(0,4e3)}\n...` : UU.text;
-       return `The part I picked (${UU.path}, ${TX(UU)}):\n\`\`\`\n${pU}\n\`\`\``
+       const FC = CC.text.length > 4e3 ? `${CC.text.slice(0,4e3)}\n...` : CC.text;
+       return `The part I picked (${CC.path}, ${Sc(CC)}):\n\`\`\`\n${FC}\n\`\`\``
```

#### 537. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6750` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6750) · [Before (L6750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6750)

```diff
-           return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${fX(UU)}`;
+           return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${Pc(CC)}`;
```

#### 538. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6752` → after: `L6752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6752) · [Before (L6752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6752)

```diff
-           return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${fX(UU)}`;
+           return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${Pc(CC)}`;
```

#### 539. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6754` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6754) · [Before (L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6754)

```diff
-           return `${pU.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${fX(UU)}`
+           return `${FC.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${Pc(CC)}`
```

#### 540. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6763` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6763) · [Before (L6763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6763)

```diff
-           return `Explain ${aU}`;
+           return `Explain ${zC}`;
```

#### 541. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6765` → after: `L6765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6765) · [Before (L6765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6765)

```diff
-           return `Fix ${aU}`;
+           return `Fix ${zC}`;
```

#### 542. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6767) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6767)

```diff
-           return `${pU.trim()} (${aU})`
+           return `${FC.trim()} (${zC})`
```

#### 543. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6770-L6771` → after: `L6770-L6771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6770-L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6770-L6771) · [Before (L6770-L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6770-L6771)

```diff
-     var lX = aU(56026),
-       RX = aU(55967);
+     var ac = zC(55625),
+       Hc = zC(55569);
```

#### 544. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6790) · [Before (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6790)

```diff
-         } = (0, Op.b)(UU, XU);
+         } = (0, AF.c)(CC, cC);
```

#### 545. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6792` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6792) · [Before (L6792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6792)

```diff
-           if (EU) return (0, Op.b)(UU);
+           if (IC) return (0, AF.c)(CC);
```

#### 546. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6800` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6800) · [Before (L6800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6800)

```diff
-       return null !== (aU = EU) && void 0 !== aU ? aU : (0, Op.b)(UU)
+       return null !== (zC = IC) && void 0 !== zC ? zC : (0, AF.c)(CC)
```

#### 547. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6830` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6830) · [Before (L6830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6830)

```diff
-               aU(null !== (UU = cU.error) && void 0 !== UU ? UU : new Error("IndexedDB didn't open"))
+               zC(null !== (CC = wC.error) && void 0 !== CC ? CC : new Error("IndexedDB didn't open"))
```

#### 548. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6879` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6879) · [Before (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6879)

```diff
-               sU = aU(void 0 === hU.result ? EU : hU.result), HU.put(sU, pU)
+               kC = zC(void 0 === GC.result ? IC : GC.result), yC.put(kC, FC)
```

#### 549. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6883` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6883) · [Before (L6883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6883)

```diff
-       }(Ja.f),
+       }(lz.h),
```

#### 550. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6886` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6886) · [Before (L6886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6886)

```diff
-           this.store = UU, this.signal = pU, this.pA = new Map
+           this.store = CC, this.signal = FC, this.Kp = new Map
```

#### 551. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6893-L6894` → after: `L6893-L6894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6893-L6894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6893-L6894) · [Before (L6893-L6894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6893-L6894)

```diff
-             this.pA.set(UU, EU), EU.then(pU)
-           }))) && void 0 !== aU ? aU : () => {}
+             this.Kp.set(CC, IC), IC.then(FC)
+           }))) && void 0 !== zC ? zC : () => {}
```

#### 552. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6920) · [Before (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6920)

```diff
-           this.pA.set(UU, dU.then((UU => {
+           this.Kp.set(CC, gC.then((CC => {
```

#### 553. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6939` → after: `L6939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6939) · [Before (L6939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6939)

```diff
-           this.pA.set(UU, EU.then((UU => {
+           this.Kp.set(CC, IC.then((CC => {
```

#### 554. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6956` → after: `L6956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6956) · [Before (L6956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6956)

```diff
-               snapshots: await this.store.update(this.storeKey(UU), (UU => pU(Oa(UU) ? UU : null))),
+               snapshots: await this.store.update(this.storeKey(CC), (CC => FC(Az(CC) ? CC : null))),
```

#### 555. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6967` → after: `L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6967) · [Before (L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6967)

```diff
-           return this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : null)).catch((() => null))
+           return this.store.getItem(this.storeKey(CC)).then((CC => Az(CC) ? CC : null)).catch((() => null))
```

#### 556. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6970-L6971` → after: `L6970-L6971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6970-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6970-L6971) · [Before (L6970-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6970-L6971)

```diff
-           let pU = this.pA.get(UU);
-           return pU || (pU = this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : [])).catch((() => [])), this.pA.set(UU, pU)), pU
+           let FC = this.Kp.get(CC);
+           return FC || (FC = this.store.getItem(this.storeKey(CC)).then((CC => Az(CC) ? CC : [])).catch((() => [])), this.Kp.set(CC, FC)), FC
```

#### 557. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6974) · [Before (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6974)

```diff
-           return `worldCodeAiHistory:${UU}`
+           return `worldCodeAiHistory:${CC}`
```

#### 558. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6977) · [Before (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6977)

```diff
-       YX = new hE.b(BX, wa("bloxd-worldCodeAiNotes"));
+       uc = new kI.e(Qc, rz("bloxd-worldCodeAiNotes"));
```

#### 559. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6982` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6982) · [Before (L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6982)

```diff
-         return null !== (pU = UU.why) && void 0 !== pU ? pU : []
+         return null !== (FC = CC.why) && void 0 !== FC ? FC : []
```

#### 560. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6986` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6986) · [Before (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6986)

```diff
-       return aU.length > 400 ? `${aU.slice(0,400).trimEnd()}\u2026` : aU
+       return zC.length > 400 ? `${zC.slice(0,400).trimEnd()}\u2026` : zC
```

#### 561. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6991` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L6991) · [Before (L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L6991)

```diff
-       return `Before "${pU.length>200?`${pU.slice(0,200).trimEnd()}\u2026`:pU}"`
+       return `Before "${FC.length>200?`${FC.slice(0,200).trimEnd()}\u2026`:FC}"`
```

#### 562. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7002` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7002) · [Before (L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7002)

```diff
-         store: Dp.V,
+         store: vF.W,
```

#### 563. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7006` → after: `L7006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7006) · [Before (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7006)

```diff
-         store: np.m,
+         store: MF.n,
```

#### 564. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7015) · [Before (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7015)

```diff
-         const cU = UU => VU.d.find((pU => pU.id === UU)),
+         const wC = CC => tC.e.find((FC => FC.id === CC)),
```

#### 565. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7018` → after: `L7018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7018) · [Before (L7018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7018)

```diff
-             return null !== (pU = null === (aU = cU(UU)) || void 0 === aU ? void 0 : aU.content) && void 0 !== pU ? pU : ""
+             return null !== (FC = null === (zC = wC(CC)) || void 0 === zC ? void 0 : zC.content) && void 0 !== FC ? FC : ""
```

#### 566. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7026-L7027` → after: `L7026-L7027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7026-L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7026-L7027) · [Before (L7026-L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7026-L7027)

```diff
-           itemNames: null !== (UU = null === (pU = cU("itemNames")) || void 0 === pU ? void 0 : pU.raw) && void 0 !== UU ? UU : "",
-           blockNames: null !== (aU = null === (EU = cU("blockNames")) || void 0 === EU ? void 0 : EU.raw) && void 0 !== aU ? aU : "",
+           itemNames: null !== (CC = null === (FC = wC("itemNames")) || void 0 === FC ? void 0 : FC.raw) && void 0 !== CC ? CC : "",
+           blockNames: null !== (zC = null === (IC = wC("blockNames")) || void 0 === IC ? void 0 : IC.raw) && void 0 !== zC ? zC : "",
```

#### 567. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7075` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7075) · [Before (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7075)

```diff
-           ...pa.f,
+           ...Cz.e,
```

#### 568. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7096` → after: `L7096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7096) · [Before (L7096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7096)

```diff
-       return `They asked: "${UU}"\nYour last answer wrote this for ${pU}, but you hadn't seen that file, so it didn't go in. ${pU} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${aU.repla … [truncated]
+       return `They asked: "${CC}"\nYour last answer wrote this for ${FC}, but you hadn't seen that file, so it didn't go in. ${FC} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${zC.repla … [truncated]
```

#### 569. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7100) · [Before (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7100)

```diff
-       return `In a code block, they asked: "${UU}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never defined twic … [truncated]
+       return `In a code block, they asked: "${CC}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never defined twic … [truncated]
```

#### 570. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7104` → after: `L7104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7104) · [Before (L7104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7104)

```diff
-       return `In a code block, they asked for this in World Code, which is open now: ${UU}`
+       return `In a code block, they asked for this in World Code, which is open now: ${CC}`
```

#### 571. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7124` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7124) · [Before (L7124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7124)

```diff
-       return Object.entries(null !== (aU = UU.leftFiles) && void 0 !== aU ? aU : {}).every((UU => {
+       return Object.entries(null !== (zC = CC.leftFiles) && void 0 !== zC ? zC : {}).every((CC => {
```

#### 572. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7127` → after: `L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7127) · [Before (L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7127)

```diff
-         return (null !== (aU = pU[EU]) && void 0 !== aU ? aU : "") === cU
+         return (null !== (zC = FC[IC]) && void 0 !== zC ? zC : "") === wC
```

#### 573. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7144` → after: `L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7144) · [Before (L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7144)

```diff
-       return pU.length > 0 ? `${Ad} These names were checked against the game and are right, so keep them: ${pU.map((UU=>`"${UU}"`)).join(", ")}.` : Ad
+       return FC.length > 0 ? `${pg} These names were checked against the game and are right, so keep them: ${FC.map((CC=>`"${CC}"`)).join(", ")}.` : pg
```

#### 574. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7149` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7149) · [Before (L7149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7149)

```diff
-       return (0, Ua.r)(null !== (pU = UU.warnings) && void 0 !== pU ? pU : [], UU.changes.map((UU => UU.after)))
+       return (0, oF.s)(null !== (FC = CC.warnings) && void 0 !== FC ? FC : [], CC.changes.map((CC => CC.after)))
```

#### 575. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7175` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7175) · [Before (L7175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7175)

```diff
-         YU = null !== (pU = AU.warnings) && void 0 !== pU ? pU : [],
+         uC = null !== (FC = nC.warnings) && void 0 !== FC ? FC : [],
```

#### 576. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7178` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7178) · [Before (L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7178)

```diff
-         GU = null !== (aU = null === (cU = AU.swappedTo) || void 0 === cU ? void 0 : cU[0]) && void 0 !== aU ? aU : NU ? null !== (sU = null === (hU = /"([^"]+)"/.exec(YU[0])) || void 0 === hU ? void 0 : hU[1]) && void 0 !== sU ? sU : null === (DU = /^api\.[\w$]+/.exec(YU[0])) || … [truncated]
+         hC = null !== (zC = null === (wC = nC.swappedTo) || void 0 === wC ? void 0 : wC[0]) && void 0 !== zC ? zC : qC ? null !== (kC = null === (GC = /"([^"]+)"/.exec(uC[0])) || void 0 === GC ? void 0 : GC[1]) && void 0 !== kC ? kC : null === (vC = /^api\.[\w$]+/.exec(uC[0])) || … [truncated]
```

#### 577. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7183` → after: `L7183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7183) · [Before (L7183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7183)

```diff
-           return new Map((null !== (UU = AU.warnings) && void 0 !== UU ? UU : []).map((UU => [UU, 1 === AU.changes.length && pU ? (0, RX.D)(UU, pU) : void 0])))
+           return new Map((null !== (CC = nC.warnings) && void 0 !== CC ? CC : []).map((CC => [CC, 1 === nC.changes.length && FC ? (0, Hc.B)(CC, FC) : void 0])))
```

#### 578. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7187` → after: `L7187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7187) · [Before (L7187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7187)

```diff
-           return null !== (pU = null === (aU = iU.get(UU)) || void 0 === aU ? void 0 : aU.line) && void 0 !== pU ? pU : UU
+           return null !== (FC = null === (zC = BC.get(CC)) || void 0 === zC ? void 0 : zC.line) && void 0 !== FC ? FC : CC
```

#### 579. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7196` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7196) · [Before (L7196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7196)

```diff
-         JU((UU => 0 === UU.size ? UU : new Set))
+         eC((CC => 0 === CC.size ? CC : new Set))
```

#### 580. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7208` → after: `L7208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7208) · [Before (L7208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7208)

```diff
-             const aU = new Set((null !== (pU = oU.get(UU.path)) && void 0 !== pU ? pU : []).filter((pU => !tU.has(`${UU.path}:${pU.index}`))).map((UU => UU.index))),
+             const zC = new Set((null !== (FC = KC.get(CC.path)) && void 0 !== FC ? FC : []).filter((FC => !lC.has(`${CC.path}:${FC.index}`))).map((CC => CC.index))),
```

#### 581. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7230` → after: `L7230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7230) · [Before (L7230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7230)

```diff
-           title: cp ? `Editing code: ${Xp}` : `Code change: ${Xp}`,
+           title: wF ? `Editing code: ${cF}` : `Code change: ${cF}`,
```

#### 582. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7242) · [Before (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7242)

```diff
-               } = vd(ap ? null !== (pU = ap.find((pU => pU.path === UU.path))) && void 0 !== pU ? pU : {
+               } = vg(zF ? null !== (FC = zF.find((FC => FC.path === CC.path))) && void 0 !== FC ? FC : {
```

#### 583. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7245) · [Before (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7245)

```diff
-               } : UU), XU = null !== (aU = oU.get(UU.path)) && void 0 !== aU ? aU : [], HU = "offered" !== ZU && "applied" !== ZU || "" === UU.before ? [] : uE(UU.before, UU.after);
+               } : CC), cC = null !== (zC = KC.get(CC.path)) && void 0 !== zC ? zC : [], yC = "offered" !== xC && "applied" !== xC || "" === CC.before ? [] : QI(CC.before, CC.after);
```

#### 584. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7255` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7255) · [Before (L7255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7255)

```diff
-                     children: 1 === EU ? "1 line added" : `${EU} lines added`
+                     children: 1 === IC ? "1 line added" : `${IC} lines added`
```

#### 585. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7263-L7265` → after: `L7263-L7265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7263-L7265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7263-L7265) · [Before (L7263-L7265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7263-L7265)

```diff
-                     const aU = `${UU.path}:${pU.index}`,
-                       EU = [pU.added.length > 0 ? `+${pU.added.length}` : "", pU.removed.length > 0 ? `\u2212${pU.removed.length}` : ""].filter(Boolean).join(" "),
-                       cU = [pU.added.length > 0 ? `${pU.added.length} ${1===pU.added.length?"line":"lines"} added` : "", pU.removed.length > 0 ? `${pU.removed.length} taken out` : ""].filter(Boolean).join(", ");
+                     const zC = `${CC.path}:${FC.index}`,
+                       IC = [FC.added.length > 0 ? `+${FC.added.length}` : "", FC.removed.length > 0 ? `\u2212${FC.removed.length}` : ""].filter(Boolean).join(" "),
+                       wC = [FC.added.length > 0 ? `${FC.added.length} ${1===FC.added.length?"line":"lines"} added` : "", FC.removed.length > 0 ? `${FC.removed.length} taken out` : ""].filter(Boolean).join(", ");
```

#### 586. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7268` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7268) · [Before (L7268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7268)

```diff
-                         children: [(0, dU.jsx)(nU.b, {
+                         children: [(0, gC.jsx)(MC.c, {
```

#### 587. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7290` → after: `L7290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7290) · [Before (L7290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7290)

```diff
-                           children: `${EU} ${pU.added.length+pU.removed.length===1?"line":"lines"}`
+                           children: `${IC} ${FC.added.length+FC.removed.length===1?"line":"lines"}`
```

#### 588. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7306) · [Before (L7306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7306)

```diff
-                   children: wU ? `Hide the ${XU.length} parts` : `Show the ${XU.length} parts that went in`
+                   children: AC ? `Hide the ${cC.length} parts` : `Show the ${cC.length} parts that went in`
```

#### 589. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7319` → after: `L7319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7319) · [Before (L7319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7319)

```diff
-                   }, `${UU.path}:${pU.index}`)))
+                   }, `${CC.path}:${FC.index}`)))
```

#### 590. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7329` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7329) · [Before (L7329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7329)

```diff
-                     const aU = null !== (pU = QE(UU)) && void 0 !== pU ? pU : ac(UU);
+                     const zC = null !== (FC = mI(CC)) && void 0 !== FC ? FC : Fw(CC);
```

#### 591. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7331) · [Before (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7331)

```diff
-                   })).join(", "), HU.length > 6 ? ` and ${HU.length-6} more` : "", ".", " ", (0, dU.jsx)("code", {
+                   })).join(", "), yC.length > 6 ? ` and ${yC.length-6} more` : "", ".", " ", (0, gC.jsx)("code", {
```

#### 592. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7356-L7357` → after: `L7356-L7357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7356-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7356-L7357) · [Before (L7356-L7357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7356-L7357)

```diff
-               children: SU ? 1 === jU ? `${eU?`Line ${eU.line}`:"This line"} ${LU?"will":"would"} never work:` : `${jU} lines ${LU?"will":"would"} never work:` : 1 === jU ? `${eU?`Line ${eU.line}`:"This line"} ${LU?"will":"would"} break:` : `${jU} lines ${LU?"will":"would"} break … [truncated]
-             }), (BU ? YU : YU.slice(0, 1)).map(((UU, pU, aU) => {
+               children: TC ? 1 === XC ? `${mC?`Line ${mC.line}`:"This line"} ${dC?"will":"would"} never work:` : `${XC} lines ${dC?"will":"would"} never work:` : 1 === XC ? `${mC?`Line ${mC.line}`:"This line"} ${dC?"will":"would"} break:` : `${XC} lines ${dC?"will":"would"} break … [truncated]
+             }), (QC ? uC : uC.slice(0, 1)).map(((CC, FC, zC) => {
```

#### 593. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7362` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7362) · [Before (L7362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7362)

```diff
-                 children: [XU && !(0, RX.G)(UU) && !HU && (0, dU.jsxs)("p", {
+                 children: [cC && !(0, Hc.F)(CC) && !yC && (0, gC.jsxs)("p", {
```

#### 594. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7364` → after: `L7364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7364) · [Before (L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7364)

```diff
-                   children: [jU > 1 && `Line ${XU.line}: `, (0, dU.jsx)("code", {
+                   children: [XC > 1 && `Line ${cC.line}: `, (0, gC.jsx)("code", {
```

#### 595. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7368` → after: `L7368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7368) · [Before (L7368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7368)

```diff
-                   children: !XU || 1 !== jU && (0, RX.G)(UU) ? UU : (0, RX.J)(UU)
+                   children: !cC || 1 !== XC && (0, Hc.F)(CC) ? CC : (0, Hc.I)(CC)
```

#### 596. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7379` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7379) · [Before (L7379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7379)

```diff
-             ...QU ? {} : pa.f,
+             ...LC ? {} : Cz.e,
```

#### 597. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7391` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7391) · [Before (L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7391)

```diff
-             children: PU ? PU.codeBlock ? "Apply in that code block" : "Apply in World Code" : mU && pp < gU ? `Apply ${pp} of ${gU} changes` : NU ? "Apply anyway" : "Apply to my code"
+             children: OC ? OC.codeBlock ? "Apply in that code block" : "Apply in World Code" : rC && FF < YC ? `Apply ${FF} of ${YC} changes` : qC ? "Apply anyway" : "Apply to my code"
```

#### 598. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7405` → after: `L7405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7405) · [Before (L7405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7405)

```diff
-               ...pa.f,
+               ...Cz.e,
```

#### 599. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7483` → after: `L7483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7483) · [Before (L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7483)

```diff
-               (0, ta.h)(pU).then((() => {
+               (0, Lz.k)(FC).then((() => {
```

#### 600. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7506` → after: `L7506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7506) · [Before (L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7506)

```diff
-           title: EU ? "That change didn't work, so your code is the same." : 1 === aU.length ? "One part didn't work, so it's left out." : `${aU.length} parts didn't work, so they're left out.`,
+           title: IC ? "That change didn't work, so your code is the same." : 1 === zC.length ? "One part didn't work, so it's left out." : `${zC.length} parts didn't work, so they're left out.`,
```

#### 601. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7514` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7514) · [Before (L7514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7514)

```diff
-               children: hU.text.split("\n").length > 4 ? `${hU.text.split("\n").slice(0,4).join("\n")}\n\u2026` : hU.text
+               children: GC.text.split("\n").length > 4 ? `${GC.text.split("\n").slice(0,4).join("\n")}\n\u2026` : GC.text
```

#### 602. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7522` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7522) · [Before (L7522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7522)

```diff
-             ...pa.f,
+             ...Cz.e,
```

#### 603. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7570` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7570) · [Before (L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7570)

```diff
-       return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
+       return `Add this to my World Code:\n\`\`\`js\n${CC.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 604. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7575) · [Before (L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7575)

```diff
-       return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
+       return `${Math.floor(FC/60)}:${String(FC%60).padStart(2,"0")}`
```

#### 605. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7583` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7583) · [Before (L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7583)

```diff
-       return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${Dp.F} is answering from your usage.` : pU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : UX(aU, UU.model)
+       return CC.keyModel ? `${CC.keyModel} is answering with your key.` : CC.isSuperBot ? `${vF.I} is answering from your usage.` : FC - CC.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : Cc(zC, CC.model)
```

#### 606. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7594` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7594) · [Before (L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7594)

```diff
-         children: (cU = !pU.skipsSafetyCheck, cU ? Fc : Fc.filter((UU => "Safety check" !== UU))).map(((UU, pU) => (0, dU.jsx)("li", {
+         children: (wC = !FC.skipsSafetyCheck, wC ? Rw : Rw.filter((CC => "Safety check" !== CC))).map(((CC, FC) => (0, gC.jsx)("li", {
```

#### 607. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7596` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7596) · [Before (L7596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7596)

```diff
-           children: pU < aU ? `\u2713 ${UU}` : UU
+           children: FC < zC ? `\u2713 ${CC}` : CC
```

#### 608. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7630-L7631` → after: `L7630-L7631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7630-L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7630-L7631) · [Before (L7630-L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7630-L7631)

```diff
-         } = (0, ba.J)(), bp = gU.codeBlock, rp = gU.key, Wp = zX(mU), [qp, lp] = (0, EU.useState)((() => Wp.entries)), Rp = (0, EU.useRef)(!0), Fp = (0, EU.useCallback)((UU => {
-           const pU = "function" === typeof UU ? UU : () => UU;
+         } = (0, tz.D)(), JF = YC.codeBlock, UF = YC.key, WF = Ec(rC), [VF, aF] = (0, IC.useState)((() => WF.entries)), HF = (0, IC.useRef)(!0), RF = (0, IC.useCallback)((CC => {
+           const FC = "function" === typeof CC ? CC : () => CC;
```

#### 609. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7637` → after: `L7637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7637) · [Before (L7637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7637)

```diff
-         const [Pp, Ip] = (0, EU.useState)(null), [Zp, xp] = (0, EU.useState)([]), [zp, Bp] = (0, EU.useState)(!1), [Yp, Np] = (0, EU.useState)([]), [Lp, Gp] = (0, EU.useState)(!1), [Sp, ip] = (0, EU.useState)(!1), [jp, ep] = (0, EU.useState)(null), [Qp, tp] = (0, EU.useState)(!1) … [truncated]
+         const [OF, bF] = (0, IC.useState)(null), [xF, ZF] = (0, IC.useState)([]), [EF, QF] = (0, IC.useState)(!1), [DF, uF] = (0, IC.useState)([]), [qF, dF] = (0, IC.useState)(!1), [hF, TF] = (0, IC.useState)(!1), [BF, XF] = (0, IC.useState)(null), [mF, LF] = (0, IC.useState)(!1) … [truncated]
```

#### 610. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7646` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7646) · [Before (L7646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7646)

```diff
-           [xa, Ba] = (0, EU.useState)(null !== (pU = Wp.dismissedErrorCounts.get(gU.key)) && void 0 !== pU ? pU : 0),
+           [xz, Ez] = (0, IC.useState)(null !== (FC = WF.dismissedErrorCounts.get(YC.key)) && void 0 !== FC ? FC : 0),
```

#### 611. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7654-L7655` → after: `L7654-L7655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7654-L7655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7654-L7655) · [Before (L7654-L7655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7654-L7655)

```diff
-           Oa = (0, oa.p)(mU),
-           UE = null !== ma && void 0 !== ma ? ma : null === Oa || void 0 === Oa ? void 0 : Oa.entryId,
+           Az = (0, jz.s)(rC),
+           oz = null !== Yz && void 0 !== Yz ? Yz : null === Az || void 0 === Az ? void 0 : Az.entryId,
```

#### 612. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7707` → after: `L7707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7707) · [Before (L7707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7707)

```diff
-               cU = Math.max(cU, Math.min(dU, pU ? EU(pU) - aU : EU(sU)))
+               wC = Math.max(wC, Math.min(gC, FC ? IC(FC) - zC : IC(kC)))
```

#### 613. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7728` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7728) · [Before (L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7728)

```diff
-           null === (UU = ta.current) || void 0 === UU || UU.abort(), cE(), eU(), ra.f.close(), vX.close()
+           null === (CC = Lz.current) || void 0 === CC || CC.abort(), II(), mC(), fz.g.close(), pc.close()
```

#### 614. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7735` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7735) · [Before (L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7735)

```diff
-         }), [sp, hp, Hp]), (0, EU.useEffect)((() => (0, RX.t)(bp)), [bp]), (0, EU.useEffect)((() => {
+         }), [kF, GF, yF]), (0, IC.useEffect)((() => (0, Hc.s)(JF)), [JF]), (0, IC.useEffect)((() => {
```

#### 615. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7758` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7758) · [Before (L7758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7758)

```diff
-         const xE = null !== (cU = null === (nU = qp.findLast((UU => UU.target.key === gU.key))) || void 0 === nU ? void 0 : nU.retryAt) && void 0 !== cU ? cU : 0,
+         const xI = null !== (wC = null === (MC = VF.findLast((CC => CC.target.key === YC.key))) || void 0 === MC ? void 0 : MC.retryAt) && void 0 !== wC ? wC : 0,
```

#### 616. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7807` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7807) · [Before (L7807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7807)

```diff
-           return !!(0, Dp.u)(Dp.V.getState()) && ((0, Tp.l)({
+           return !!(0, vF.x)(vF.W.getState()) && ((0, SF.i)({
```

#### 617. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7835` → after: `L7835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7835) · [Before (L7835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7835)

```diff
-               about: dU = (null !== pU && void 0 !== pU ? pU : UU.trim()),
+               about: gC = (null !== FC && void 0 !== FC ? FC : CC.trim()),
```

#### 618. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7856-L7857` → after: `L7856-L7857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7856-L7857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7856-L7857) · [Before (L7856-L7857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7856-L7857)

```diff
-             const YU = null !== MU && void 0 !== MU ? MU : Qp && !AU && void 0 === KU && void 0 === VU,
-               eU = Aa.p.activeKey(),
+             const uC = null !== NC && void 0 !== NC ? NC : mF && !nC && void 0 === iC && void 0 === tC,
+               mC = pz.o.activeKey(),
```

#### 619. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7860` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7860) · [Before (L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7860)

```diff
-               JU = tU && !bU.g.get(),
+               eC = lC && !JC.j.get(),
```

#### 620. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7863-L7864` → after: `L7863-L7864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7863-L7864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7863-L7864) · [Before (L7863-L7864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7863-L7864)

```diff
-               gU = !!kU || ra.i.get();
-             if (null === gU) return void(0, ra.d)().then((aU => {
+               YC = !!jC || fz.j.get();
+             if (null === YC) return void(0, fz.c)().then((zC => {
```

#### 621. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7873) · [Before (L7873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7873)

```diff
-                 } = await Promise.resolve().then((() => aU(1897)));
+                 } = await Promise.resolve().then((() => zC(1874)));
```

#### 622. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7879` → after: `L7879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7879) · [Before (L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7879)

```diff
-                   middleScreenPopupContainerClassName: LU.d
+                   middleScreenPopupContainerClassName: dC.c
```

#### 623. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7903` → after: `L7903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7903) · [Before (L7903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7903)

```diff
-             const ap = null !== (EU = null !== RU && void 0 !== RU ? RU : null === FU || void 0 === FU ? void 0 : FU.openPath) && void 0 !== EU ? EU : BU;
+             const zF = null !== (IC = null !== HC && void 0 !== HC ? HC : null === RC || void 0 === RC ? void 0 : RC.openPath) && void 0 !== IC ? IC : QC;
```

#### 624. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7909` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7909) · [Before (L7909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7909)

```diff
-               sp = !QU && !YU && Dp.V.isAnswering(),
+               kF = !LC && !uC && vF.W.isAnswering(),
```

#### 625. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7911` → after: `L7911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7911) · [Before (L7911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7911)

```diff
-               vp = (hp < 0 ? qp : qp.slice(0, hp)).filter((UU => {
+               pF = (GF < 0 ? VF : VF.slice(0, GF)).filter((CC => {
```

#### 626. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7915` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7915) · [Before (L7915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7915)

```diff
-                 const pU = UU.owesChange ? UU.text.replace(`\n\n${yX}`, "") : UU.text;
+                 const FC = CC.owesChange ? CC.text.replace(`\n\n${sc}`, "") : CC.text;
```

#### 627. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7918` → after: `L7918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7918) · [Before (L7918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7918)

```diff
-                   text: UU.question ? `${pU}\n${UU.question.question}` : pU
+                   text: CC.question ? `${FC}\n${CC.question.question}` : FC
```

#### 628. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7922` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7922) · [Before (L7922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7922)

```diff
-               np = void 0 === DU ? void 0 === pU ? xU : void 0 : null !== DU && void 0 !== DU ? DU : void 0,
+               MF = void 0 === vC ? void 0 === FC ? ZC : void 0 : null !== vC && void 0 !== vC ? vC : void 0,
```

#### 629. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7925` → after: `L7925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7925) · [Before (L7925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7925)

```diff
-               lp = rp ? fp : void 0;
+               aF = UF ? PF : void 0;
```

#### 630. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7938` → after: `L7938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7938) · [Before (L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7938)

```diff
-                 text: UU ? xU : null !== pU && void 0 !== pU ? pU : xU,
+                 text: CC ? ZC : null !== FC && void 0 !== FC ? FC : ZC,
```

#### 631. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7979` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7979) · [Before (L7979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7979)

```diff
-                 return null !== (pU = xp.chatGpt) && void 0 !== pU ? pU : UU ? {
+                 return null !== (FC = ZF.chatGpt) && void 0 !== FC ? FC : CC ? {
```

#### 632. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7996` → after: `L7996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L7996) · [Before (L7996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L7996)

```diff
-                 chatGpt: null !== (Bp = xp.chatGpt) && void 0 !== Bp ? Bp : {
+                 chatGpt: null !== (QF = ZF.chatGpt) && void 0 !== QF ? QF : {
```

#### 633. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8018` → after: `L8018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8018) · [Before (L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8018)

```diff
-               text: `${QU?ja(QU):sp?Dp.F:"Bot.xd"} can't be used without the safety check.`,
+               text: `${LC?Bz(LC):kF?vF.I:"Bot.xd"} can't be used without the safety check.`,
```

#### 634. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8069` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8069) · [Before (L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8069)

```diff
-                 nU = null !== (Sp = null === FU || void 0 === FU ? void 0 : FU.files) && void 0 !== Sp ? Sp : CE.current,
+                 MC = null !== (hF = null === RC || void 0 === RC ? void 0 : RC.files) && void 0 !== hF ? hF : JI.current,
```

#### 635. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8089-L8090` → after: `L8089-L8090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8089-L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8089-L8090) · [Before (L8089-L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8089-L8090)

```diff
-                     outline: (0, hE.k)((0, hE.s)(MU, new Set(eX().callbackNames()))),
-                     canRemember: Yp.length < hE.m
+                     outline: (0, kI.n)((0, kI.w)(NC, new Set(mc().callbackNames()))),
+                     canRemember: DF.length < kI.p
```

#### 636. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8106` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8106) · [Before (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8106)

```diff
-                   code: (0, fU.h)(bU, (0, NU.r)(QU.model.callFormat)),
+                   code: (0, PC.g)(JC, (0, qC.m)(LC.model.callFormat)),
```

#### 637. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8119) · [Before (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8119)

```diff
-                     company: (0, va.j)(QU.provider, QU.baseUrl, !0)
+                     company: (0, vz.m)(LC.provider, LC.baseUrl, !0)
```

#### 638. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8133-L8134` → after: `L8133-L8134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8133-L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8133-L8134) · [Before (L8133-L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8133-L8134)

```diff
-                   const aU = `${UU.format} ${UU.nativeTools}`,
-                     EU = null !== (pU = ZU.get(aU)) && void 0 !== pU ? pU : (0, fU.d)(eX(), bU, UU);
+                   const zC = `${CC.format} ${CC.nativeTools}`,
+                     IC = null !== (FC = xC.get(zC)) && void 0 !== FC ? FC : (0, PC.c)(mc(), JC, CC);
```

#### 639. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8137-L8138` → after: `L8137-L8138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8137-L8138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8137-L8138) · [Before (L8137-L8138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8137-L8138)

```diff
-                 LU = (0, fU.j)(bU),
-                 SU = (0, Dp.B)(null === (ip = Dp.V.getState().status) || void 0 === ip ? void 0 : ip.provider),
+                 dC = (0, PC.i)(JC),
+                 TC = (0, vF.F)(null === (TF = vF.W.getState().status) || void 0 === TF ? void 0 : TF.provider),
```

#### 640. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8153` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8153) · [Before (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8153)

```diff
-                   const EU = "superBotXd" === UU ? SU : Kp,
+                   const IC = "superBotXd" === CC ? TC : iF,
```

#### 641. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8162` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8162) · [Before (L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8162)

```diff
-                   const XU = hp < 0 ? qp : qp.slice(0, hp),
+                   const cC = GF < 0 ? VF : VF.slice(0, GF),
```

#### 642. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8168-L8169` → after: `L8168-L8169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8168-L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8168-L8169) · [Before (L8168-L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8168-L8169)

```diff
-                     VU = (0, NU.E)(EU),
-                     CU = (0, fU.d)(eX(), bU, VU, {
+                     tC = (0, qC.v)(IC),
+                     fC = (0, PC.c)(mc(), JC, tC, {
```

#### 643. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8172` → after: `L8172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8172) · [Before (L8172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8172)

```diff
-                     rU = (0, fU.j)(bU, VU.format),
+                     UC = (0, PC.i)(JC, tC.format),
```

#### 644. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8174` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8174) · [Before (L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8174)

```diff
-                       jM: (0, fU.d)(eX(), bU, VU, {
+                       jN: (0, PC.c)(mc(), JC, tC, {
```

#### 645. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8176` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8176) · [Before (L8176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8176)

```diff
-                         jM: !0
+                         jN: !0
```

#### 646. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8178` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8178) · [Before (L8178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8178)

```diff
-                       toolResults: [...(null !== vU && void 0 !== vU ? vU : []).flatMap((UU => UU.call ? [{
+                       toolResults: [...(null !== pC && void 0 !== pC ? pC : []).flatMap((CC => CC.call ? [{
```

#### 647. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8180-L8181` → after: `L8180-L8181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8180-L8181) · [Before (L8180-L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8180-L8181)

```diff
-                         text: (0, lX.h)(UU)
-                       }] : [])), ...(null !== (pU = bU.lookups) && void 0 !== pU ? pU : []).flatMap((UU => UU.call ? [{
+                         text: (0, ac.i)(CC)
+                       }] : [])), ...(null !== (FC = JC.lookups) && void 0 !== FC ? FC : []).flatMap((CC => CC.call ? [{
```

#### 648. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8183-L8184` → after: `L8183-L8184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8183-L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8183-L8184) · [Before (L8183-L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8183-L8184)

```diff
-                         text: `${UU.about}:\n${UU.text}`
-                       }] : []))].slice(-sU.i)
+                         text: `${CC.about}:\n${CC.text}`
+                       }] : []))].slice(-kC.j)
```

#### 649. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8193` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8193) · [Before (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8193)

```diff
-                       code: (0, fU.h)(bU, VU.format),
+                       code: (0, PC.g)(JC, tC.format),
```

#### 650. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8198` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8198) · [Before (L8198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8198)

```diff
-                     console.warn(`AI Helper: ${EU.name} couldn't be reached`, qU), WU = {
+                     console.warn(`AI Helper: ${IC.name} couldn't be reached`, VC), WC = {
```

#### 651. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8227` → after: `L8227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8227) · [Before (L8227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8227)

```diff
-               let gU, mU, cp, np, fp = YU || Aa.p.getState().keys.length > 0 ? "free" : void 0,
+               let YC, rC, wF, MF, PF = uC || pz.o.getState().keys.length > 0 ? "free" : void 0,
```

#### 652. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8231` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8231) · [Before (L8231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8231)

```diff
-               }, mU = "simple", fp = "pastedFromChatGpt", (0, rc.d)();
+               }, rC = "simple", PF = "pastedFromChatGpt", (0, Uw.b)();
```

#### 653. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8234` → after: `L8234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8234) · [Before (L8234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8234)

```diff
-                   format: (0, NU.r)(QU.model.callFormat),
+                   format: (0, qC.m)(LC.model.callFormat),
```

#### 654. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8251` → after: `L8251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8251) · [Before (L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8251)

```diff
-                   content: (0, Da.e)(null === lp || void 0 === lp || null === (jp = lp.cutShort) || void 0 === jp ? void 0 : jp.cutCall)
+                   content: (0, Gz.g)(null === aF || void 0 === aF || null === (BF = aF.cutShort) || void 0 === BF ? void 0 : BF.cutCall)
```

#### 655. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8270) · [Before (L8270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8270)

```diff
-                   const UU = await (0, Aa.e)(QU, cU, {
+                   const CC = await (0, pz.d)(LC, wC, {
```

#### 656. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8277` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8277) · [Before (L8277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8277)

```diff
-                     model: QU.name ? `${QU.name} \xb7 ${QU.model.name}` : QU.model.name
+                     model: LC.name ? `${LC.name} \xb7 ${LC.model.name}` : LC.model.name
```

#### 657. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8280` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8280) · [Before (L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8280)

```diff
-                   if (!(op instanceof Da.d) || Np.signal.aborted) throw op;
+                   if (!(jF instanceof Gz.c) || uF.signal.aborted) throw jF;
```

#### 658. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8288-L8289` → after: `L8288-L8289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8288-L8289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8288-L8289) · [Before (L8288-L8289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8288-L8289)

```diff
-                   gU = UU, np = UU.sent, mU = null !== (ep = SU.callFormat) && void 0 !== ep ? ep : "simple", fp = {
-                     model: Dp.F,
+                   YC = CC, MF = CC.sent, rC = null !== (XF = TC.callFormat) && void 0 !== XF ? XF : "simple", PF = {
+                     model: vF.I,
```

#### 659. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8298` → after: `L8298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8298) · [Before (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8298)

```diff
-                       text: (0, Dp.J)(UU.failure),
+                       text: (0, vF.L)(CC.failure),
```

#### 660. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8304` → after: `L8304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8304) · [Before (L8304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8304)

```diff
-                       chatGpt: zp(OU && KX.h[UU.failure]),
+                       chatGpt: EF(oC && ic.m[CC.failure]),
```

#### 661. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8308-L8310` → after: `L8308-L8310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8308-L8310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8308-L8310) · [Before (L8308-L8310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8308-L8310)

```diff
-                     const pU = Dp.V.getState(),
-                       aU = "unavailable" === UU.failure && (0, Dp.u)(pU);
-                     aU && (0, Tp.l)(), cU = YE({
+                     const FC = vF.W.getState(),
+                       zC = "unavailable" === CC.failure && (0, vF.x)(FC);
+                     zC && (0, SF.i)(), wC = DI({
```

#### 662. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8312` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8312) · [Before (L8312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8312)

```diff
-                       text: aU ? "You don't have any Super Bot.xd usage left, so Bot.xd is answering this one." : (0, Dp.l)(UU.failure, pU.status),
+                       text: zC ? "You don't have any Super Bot.xd usage left, so Bot.xd is answering this one." : (0, vF.n)(CC.failure, FC.status),
```

#### 663. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8320-L8321` → after: `L8320-L8321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8320-L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8320-L8321) · [Before (L8320-L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8320-L8321)

```diff
-                   if ("failure" in pU) throw XU(), Vp(pU.failure, pU.status, null === eU ? (0, Dp.G)(Dp.V.getState()) : null);
-                   gp.current = mc(gp.current, Kp.name, pU.ms), aX(gp.current), gU = pU, mU = null !== (Jp = Kp.callFormat) && void 0 !== Jp ? Jp : "simple", np = pU.sent
+                   if ("failure" in FC) throw cC(), tF(FC.failure, FC.status, null === mC ? (0, vF.J)(vF.W.getState()) : null);
+                   KF.current = rw(KF.current, iF.name, FC.ms), zc(KF.current), YC = FC, rC = null !== (lF = iF.callFormat) && void 0 !== lF ? lF : "simple", MF = FC.sent
```

#### 664. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8326` → after: `L8326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8326) · [Before (L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8326)

```diff
-                 Bp = (0, wp.j)(gU.answer, mU, MU, ap, Pp.callbackNames(), bp ? CU.d : void 0, Gp, new Set([(0, fU.A)(MU, ap, bp), ap, ...qU, ...Object.keys(null !== WU && void 0 !== WU ? WU : {})].filter((UU => null !== UU))), Pp.realName),
+                 QF = (0, rF.g)(YC.answer, rC, NC, zF, OF.callbackNames(), JF ? fC.b : void 0, dF, new Set([(0, PC.B)(NC, zF, JF), zF, ...VC, ...Object.keys(null !== WC && void 0 !== WC ? WC : {})].filter((CC => null !== CC))), OF.realName),
```

#### 665. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8353` → after: `L8353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8353) · [Before (L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8353)

```diff
-                   return UU.flatMap((UU => (0, RX.z)(Pp, UU, pU && !(0, CU.g)(UU.path))))
+                   return CC.flatMap((CC => (0, Hc.x)(OF, CC, FC && !(0, fC.e)(CC.path))))
```

#### 666. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8361` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8361) · [Before (L8361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8361)

```diff
-                     after: (0, Ua.m)(UU.after, Op)
+                     after: (0, oF.n)(CC.after, AF)
```

#### 667. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8364` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8364) · [Before (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8364)

```diff
-                 aa = pa.changes.filter((UU => bp && (0, CU.g)(UU.path))).map((UU => ({
+                 Fz = Cz.changes.filter((CC => JF && (0, fC.e)(CC.path))).map((CC => ({
```

#### 668. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8366` → after: `L8366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8366) · [Before (L8366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8366)

```diff
-                   path: (0, CU.h)(UU.path)
+                   path: (0, fC.f)(CC.path)
```

#### 669. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8368` → after: `L8368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8368) · [Before (L8368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8368)

```diff
-                 Ea = pa.changes.filter((UU => !bp || !(0, CU.g)(UU.path))),
+                 zz = Cz.changes.filter((CC => !JF || !(0, fC.e)(CC.path))),
```

#### 670. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8403` → after: `L8403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8403) · [Before (L8403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8403)

```diff
-                     failedEdits: [...(null !== vU && void 0 !== vU ? vU : []).map(PX), ...Ca],
+                     failedEdits: [...(null !== pC && void 0 !== pC ? pC : []).map(Oc), ...Jz],
```

#### 671. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8420` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8420) · [Before (L8420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8420)

```diff
-                 Na = () => ca.changes.length > 0 ? "Here's a change for your code." : aa.length > 0 ? "This changes your World Code." : ca.worldCode.length > 0 ? "This needs World Code." : Ka.length > 0 ? `I'll put it into ${Ka.map((UU=>UU.path)).join(" and ")}.` : xa ? "Quick qu … [truncated]
+                 uz = () => Iz.changes.length > 0 ? "Here's a change for your code." : Fz.length > 0 ? "This changes your World Code." : Iz.worldCode.length > 0 ? "This needs World Code." : Nz.length > 0 ? `I'll put it into ${Nz.map((CC=>CC.path)).join(" and ")}.` : xz ? "Quick qu … [truncated]
```

#### 672. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8422` → after: `L8422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8422) · [Before (L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8422)

```diff
-                 Ga = "botXd" === SX(fp) && !hU && La && (0, NU.m)({
+                 dz = "botXd" === Tc(PF) && !GC && qz && (0, qC.j)({
```

#### 673. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8435` → after: `L8435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8435) · [Before (L8435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8435)

```diff
-                   failedEdits: ba.length > 0 ? ba : void 0,
+                   failedEdits: tz.length > 0 ? tz : void 0,
```

#### 674. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8437-L8438` → after: `L8437-L8438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8437-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8437-L8438) · [Before (L8437-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8437-L8438)

```diff
-                   question: null !== xa && void 0 !== xa ? xa : void 0,
-                   askedFor: xa ? xU : void 0,
+                   question: null !== xz && void 0 !== xz ? xz : void 0,
+                   askedFor: xz ? ZC : void 0,
```

#### 675. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8440` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8440) · [Before (L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8440)

```diff
-                   plan: Ia.length > 0 ? Ia : void 0,
+                   plan: Oz.length > 0 ? Oz : void 0,
```

#### 676. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8492` → after: `L8492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/130.js#L8492) · [Before (L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/130.js#L8492)

```diff
-                 text: (0, oa.u)(da),
+                 text: (0, jz.A)(cz),
```
