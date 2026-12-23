# Changed — Bundle Modifications Report (Part 019 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `19 / 199` (**362** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (1265 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1016. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15251` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15295) · [Before (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15251)

```diff
-       about: "true: a player can type /fly to switch their own flying on or off (flying is creative mode, so they can build freely too)"
+       about: "true: a player can type /fly to switch their own flying on or off"
```

#### 1017. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15253` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15297) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15253)

```diff
-     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
+     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
```

#### 1018. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15258` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15302) · [Before (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15258)

```diff
-     setup: "Flying uses creative mode, so a player who is flying can also place blocks freely: turn off block changes in the world if they shouldn't build."
+     setup: "Nothing to build."
```

#### 1019. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15343-L15345` → after: `L15387-L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15387-L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15387-L15389) · [Before (L15343-L15345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15343-L15345)

```diff
-   var XI = eI(54953),
-     aI = eI(54888),
-     KI = eI(54767),
+   var iV = FV(54713),
+     lV = FV(54657),
+     fV = FV(54545),
```

#### 1020. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15352` → after: `L15396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15396) · [Before (L15352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15352)

```diff
-     } = (0, aI.k)(`(${II})`), AI = LI.statements[0];
+     } = (0, lV.q)(`(${VV})`), kV = GV.statements[0];
```

#### 1021. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15390` → after: `L15434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15434) · [Before (L15390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15390)

```diff
-     }(LI.startsWith("{") ? LI : `{${LI}}`);
+     }(GV.startsWith("{") ? GV : `{${GV}}`);
```

#### 1022. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15401` → after: `L15445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15445) · [Before (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15401)

```diff
-       if (XI && aI > 0) XI[1] += `\n${LI}`;
+       if (iV && lV > 0) iV[1] += `\n${GV}`;
```

#### 1023. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15408` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15452) · [Before (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15408)

```diff
-       aI = Math.max(0, aI + (null !== (GI = null === (uI = eI.match(/[[{(]/g)) || void 0 === uI ? void 0 : uI.length) && void 0 !== GI ? GI : 0) - (null !== (yI = null === (HI = eI.match(/[\]})]/g)) || void 0 === HI ? void 0 : HI.length) && void 0 !== yI ? yI : 0))
+       lV = Math.max(0, lV + (null !== (IV = null === (dV = FV.match(/[[{(]/g)) || void 0 === dV ? void 0 : dV.length) && void 0 !== IV ? IV : 0) - (null !== (XV = null === (LV = FV.match(/[\]})]/g)) || void 0 === LV ? void 0 : LV.length) && void 0 !== XV ? XV : 0))
```

#### 1024. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15422` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15466) · [Before (L15422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15422)

```diff
-       problem: `${II.key} must be a plain value like ${II.value}, not ${LI}`
+       problem: `${VV.key} must be a plain value like ${VV.value}, not ${GV}`
```

#### 1025. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15425` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15469) · [Before (L15425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15425)

```diff
-       problem: `${II.key} must be a number, like ${II.value}`
+       problem: `${VV.key} must be a number, like ${VV.value}`
```

#### 1026. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15428` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15472) · [Before (L15428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15428)

```diff
-       problem: `${II.key} must be true or false`
+       problem: `${VV.key} must be true or false`
```

#### 1027. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15433` → after: `L15477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15477) · [Before (L15433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15433)

```diff
-       problem: `${II.key} must be a position [x, y, z], like ${"null"===II.value?"[0, 10, 0]":II.value}`
+       problem: `${VV.key} must be a position [x, y, z], like ${"null"===VV.value?"[0, 10, 0]":VV.value}`
```

#### 1028. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15436` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15480) · [Before (L15436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15436)

```diff
-       problem: `${II.key} must be a list in [ ], like ${II.value}`
+       problem: `${VV.key} must be a list in [ ], like ${VV.value}`
```

#### 1029. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15464` → after: `L15508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15508) · [Before (L15464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15464)

```diff
-             KI = aI ? HI.get(null !== (LI = yI(aI.initializer)) && void 0 !== LI ? LI : "") : void 0;
+             fV = lV ? LV.get(null !== (GV = XV(lV.initializer)) && void 0 !== GV ? GV : "") : void 0;
```

#### 1030. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15473` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15517) · [Before (L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15473)

```diff
-         const II = null !== (cI = yI(SI)) && void 0 !== cI ? cI : "",
+         const VV = null !== (RV = XV(KV)) && void 0 !== RV ? RV : "",
```

#### 1031. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15477-L15479` → after: `L15521-L15523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15521-L15523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15521-L15523) · [Before (L15477-L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15477-L15479)

```diff
-           const LI = XI.named ? `item: ${JSON.stringify(XI.item)}` : `item: ${JSON.stringify(XI.item)}, name: ${JSON.stringify(II)}`;
-           uI.unshift(`"${II}" isn't an item, so it is a ${XI.item}${XI.named?"":` named "${II}"`}`), GI = `${GI.slice(0,XI.property.getStart()-fI)}${LI}${GI.slice(XI.property.getEnd()-fI)}`
-         } else null === LI ? TI.unshift(`"${II}"`) : LI !== II && (uI.unshift(`"${II}" is "${LI}"`), GI = `${GI.slice(0,SI.getStart()-fI)}${JSON.stringify(LI)}${GI.slice(SI.getEnd()-fI)}`)
+           const GV = iV.named ? `item: ${JSON.stringify(iV.item)}` : `item: ${JSON.stringify(iV.item)}, name: ${JSON.stringify(VV)}`;
+           dV.unshift(`"${VV}" isn't an item, so it is a ${iV.item}${iV.named?"":` named "${VV}"`}`), IV = `${IV.slice(0,iV.property.getStart()-yV)}${GV}${IV.slice(iV.property.getEnd()-yV)}`
+         } else null === GV ? MV.unshift(`"${VV}"`) : GV !== VV && (dV.unshift(`"${VV}" is "${GV}"`), IV = `${IV.slice(0,KV.getStart()-yV)}${JSON.stringify(GV)}${IV.slice(KV.getEnd()-yV)}`)
```

#### 1032. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15482` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15526) · [Before (L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15482)

```diff
-         problem: `${TI.join(", ")} ${1===TI.length?"item"===eI?"isn't an":"isn't a":"aren't"} ${eI} name${1===TI.length?"":"s"}, so ${II.key} kept ${II.value}`
+         problem: `${MV.join(", ")} ${1===MV.length?"item"===FV?"isn't an":"isn't a":"aren't"} ${FV} name${1===MV.length?"":"s"}, so ${VV.key} kept ${VV.value}`
```

#### 1033. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15494` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15538) · [Before (L15494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15494)

```diff
-         problem: `${II.key} must be text in quotes, like ${II.value}`
+         problem: `${VV.key} must be text in quotes, like ${VV.value}`
```

#### 1034. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15499` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15543) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15499)

```diff
-           problem: `"${LI}" isn't ${"item"===II.kind?"an":"a"} ${II.kind} name, so ${II.key} kept ${II.value}`
+           problem: `"${GV}" isn't ${"item"===VV.kind?"an":"a"} ${VV.kind} name, so ${VV.key} kept ${VV.value}`
```

#### 1035. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15503` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15547) · [Before (L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15503)

```diff
-           fixed: `"${LI}" is "${AI}"`
+           fixed: `"${GV}" is "${kV}"`
```

#### 1036. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15533` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15577) · [Before (L15533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15533)

```diff
-     return null !== (LI = cI.find((II => BI(II.name) === eI || BI(II.title) === eI))) && void 0 !== LI ? LI : null
+     return null !== (GV = RV.find((VV => gV(VV.name) === FV || gV(VV.title) === FV))) && void 0 !== GV ? GV : null
```

#### 1037. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15538` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15582) · [Before (L15538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15538)

```diff
-     return null !== (LI = XI.e.find((LI => LI.name === II))) && void 0 !== LI ? LI : null
+     return null !== (GV = iV.d.find((GV => GV.name === VV))) && void 0 !== GV ? GV : null
```

#### 1038. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15545` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15589) · [Before (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15545)

```diff
-       return 0 === II.length ? "" : `const CONFIG = {\n${II.map((II=>{var eI;return`\t${II.key}: ${null!==(eI=LI.get(II.key))&&void 0!==eI?eI:II.value}, // ${II.about}`})).join("\n")}\n}`
+       return 0 === VV.length ? "" : `const CONFIG = {\n${VV.map((VV=>{var FV;return`\t${VV.key}: ${null!==(FV=GV.get(VV.key))&&void 0!==FV?FV:VV.value}, // ${VV.about}`})).join("\n")}\n}`
```

#### 1039. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15547` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15591) · [Before (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15547)

```diff
-     return `${""===eI?"":`${eI}\n\n`}${II.code.trim()}\n`
+     return `${""===FV?"":`${FV}\n\n`}${VV.code.trim()}\n`
```

#### 1040. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15557` → after: `L15601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15601) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15557)

```diff
-           for (const II of null !== (aI = XI.uses) && void 0 !== aI ? aI : []) {
+           for (const VV of null !== (lV = iV.uses) && void 0 !== lV ? lV : []) {
```

#### 1041. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15573` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15617) · [Before (L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15573)

```diff
-       AI = new RegExp(`function ${LI.name}\\s*\\([^)]*\\)\\s*\\{`).exec(II);
+       kV = new RegExp(`function ${GV.name}\\s*\\([^)]*\\)\\s*\\{`).exec(VV);
```

#### 1042. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15579` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15623) · [Before (L15579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15579)

```diff
-     if (!(0, aI.q)(II)) return {
+     if (!(0, lV.x)(VV)) return {
```

#### 1043. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15586-L15587` → after: `L15630-L15631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15630-L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15630-L15631) · [Before (L15586-L15587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15586-L15587)

```diff
-       const II = (0, aI.s)(eI),
-         KI = [...(0, aI.m)(eI)].filter((AI => {
+       const VV = (0, lV.A)(FV),
+         fV = [...(0, lV.u)(FV)].filter((kV => {
```

#### 1044. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15593` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15637) · [Before (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15593)

```diff
-         const fI = (0, aI.h)(eI, LI.code, {
+         const yV = (0, lV.m)(FV, GV.code, {
```

#### 1045. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15597` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15641) · [Before (L15597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15597)

```diff
-         fI && fI.text !== eI && (eI = fI.text, SI = !0, II.has(LI.name) || AI.push(...XI.e.filter((II => II.group === LI.group && KI.includes(II.name))).map((II => II.name))))
+         yV && yV.text !== FV && (FV = yV.text, KV = !0, VV.has(GV.name) || kV.push(...iV.d.filter((VV => VV.group === GV.group && fV.includes(VV.name))).map((VV => VV.name))))
```

#### 1046. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15610` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15654) · [Before (L15610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15610)

```diff
-       error: `There is no prefab called ${LI}. The prefabs are: ${cI.map((II=>II.name)).join(", ")}.`
+       error: `There is no prefab called ${GV}. The prefabs are: ${RV.map((VV=>VV.name)).join(", ")}.`
```

#### 1047. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15615` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15659) · [Before (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15615)

```diff
-     const eI = [...(0, aI.s)(LI.code)].filter((II => "CONFIG" !== II && !(0, aI.e)(II)));
+     const FV = [...(0, lV.A)(GV.code)].filter((VV => "CONFIG" !== VV && !(0, lV.i)(VV)));
```

#### 1048. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15617` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15661) · [Before (L15617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15617)

```diff
-     const AI = (0, aI.q)(II) ? (0, aI.s)(II) : new Set;
+     const kV = (0, lV.x)(VV) ? (0, lV.A)(VV) : new Set;
```

#### 1049. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15639` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15683) · [Before (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15639)

```diff
-     for (const AI of dI((0, aI.m)(II.code)))
+     for (const kV of OV((0, lV.u)(VV.code)))
```

#### 1050. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15654` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15698) · [Before (L15654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15654)

```diff
-             XI.push(`${II.name} has no setting ${SI}`);
+             iV.push(`${VV.name} has no setting ${KV}`);
```

#### 1051. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15671` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15715) · [Before (L15671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15671)

```diff
-       fI = (0, aI.h)(II, zI({
+       yV = (0, lV.m)(VV, oV({
```

#### 1052. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15677` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15721) · [Before (L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15677)

```diff
-         heading: "" === II.trim() ? void 0 : `// ---- ${LI.title} (ready-made) ----`
+         heading: "" === VV.trim() ? void 0 : `// ---- ${GV.title} (ready-made) ----`
```

#### 1053. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15680` → after: `L15724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15724) · [Before (L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15680)

```diff
-       error: (0, aI.q)(II) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
+       error: (0, lV.x)(VV) ? "The prefab couldn't be fitted into the code around it without breaking it. Put it into an empty file instead." : "The code around it doesn't parse (a bracket is likely missing), so the prefab couldn't be fitted in. Fix the code first."
```

#### 1054. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15694` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15738) · [Before (L15694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15694)

```diff
-     return `- ${II.name}: ${II.summary}. Settings: ${II.settings.map((II=>II.key)).join(", ")}`
+     return `- ${VV.name}: ${VV.summary}. Settings: ${VV.settings.map((VV=>VV.key)).join(", ")}`
```

#### 1055. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15699` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15743) · [Before (L15699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15699)

```diff
-     const eI = null !== (LI = null === II || void 0 === II ? void 0 : II.trim().toLowerCase()) && void 0 !== LI ? LI : "",
+     const FV = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.trim().toLowerCase()) && void 0 !== GV ? GV : "",
```

#### 1056. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15702-L15703` → after: `L15746-L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15746-L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15746-L15747) · [Before (L15702-L15703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15702-L15703)

```diff
-       KI = AI ? XI.e.filter((II => II.category === AI)) : [];
-     return `${AI?`Prefabs for ${JI.get(AI)}:`:""===eI||"all"===eI?"Every prefab:":`There is no category ${II}. Every prefab:`}\n${aI.length>0?aI.map(OI).join("\n"):"(none yet)"}${KI.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${KI.map((II= … [truncated]
+       fV = kV ? iV.d.filter((VV => VV.category === kV)) : [];
+     return `${kV?`Prefabs for ${eV.get(kV)}:`:""===FV||"all"===FV?"Every prefab:":`There is no category ${VV}. Every prefab:`}\n${lV.length>0?lV.map(CV).join("\n"):"(none yet)"}${fV.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${fV.map((VV= … [truncated]
```

#### 1057. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15708-L15711` → after: `L15752-L15755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15752-L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15752-L15755) · [Before (L15708-L15711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15708-L15711)

```diff
-     const AI = [...II.settings, ...nI(II)].map((II => `- ${II.key} (${II.kind}, default ${II.value}): ${II.about}`)).join("\n"),
-       XI = null !== (eI = II.changeable) && void 0 !== eI && eI.length ? `\nFunctions to replace by name for a game of their own:\n${II.changeable.map((II=>`- ${II.name}: ${II.about}`)).join("\n")}` : "",
-       aI = LI ? `\nIts code, as it goes in with the default settings:\n${zI(II)}` : "";
-     return `${II.name} (${II.title}): ${II.summary}.\nHow it plays: ${II.howItPlays}\nSettings:\n${AI}${XI}${II.setup?`\nThe creator sets up: ${II.setup}`:""}${aI}`
+     const kV = [...VV.settings, ...mV(VV)].map((VV => `- ${VV.key} (${VV.kind}, default ${VV.value}): ${VV.about}`)).join("\n"),
+       iV = null !== (FV = VV.changeable) && void 0 !== FV && FV.length ? `\nFunctions to replace by name for a game of their own:\n${VV.changeable.map((VV=>`- ${VV.name}: ${VV.about}`)).join("\n")}` : "",
+       lV = GV ? `\nIts code, as it goes in with the default settings:\n${oV(VV)}` : "";
+     return `${VV.name} (${VV.title}): ${VV.summary}.\nHow it plays: ${VV.howItPlays}\nSettings:\n${kV}${iV}${VV.setup?`\nThe creator sets up: ${VV.setup}`:""}${lV}`
```

#### 1058. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15719` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15763) · [Before (L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15719)

```diff
-       AI = ` ${II.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
+       kV = ` ${VV.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
```

#### 1059. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15721-L15722` → after: `L15765-L15766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15765-L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15765-L15766) · [Before (L15721-L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15721-L15722)

```diff
-       const LI = II.keywords.map((II => II.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((II => II.includes(" ") ? AI.includes(` ${II} `) : eI.has(II))),
-         XI = Math.min(...LI.map((II => AI.indexOf(` ${II} `))));
+       const GV = VV.keywords.map((VV => VV.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((VV => VV.includes(" ") ? kV.includes(` ${VV} `) : FV.has(VV))),
+         iV = Math.min(...GV.map((VV => kV.indexOf(` ${VV} `))));
```

#### 1060. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15732-L15733` → after: `L15776-L15777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15776-L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15776-L15777) · [Before (L15732-L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15732-L15733)

```diff
-     const II = XI.e.map((II => `## ${II.name}\nReady-made function (${II.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${II.about}\n\nUsage: \`${II.signature}\`\n\n\`\`\`js\n${II.example}\n\`\`\``)),
-       LI = cI.map((II => `## ${II.name}\nPrefab (${II.kind}, ${II.category}): put in with use_prefab. ${NI(II,!1)}`));
+     const VV = iV.d.map((VV => `## ${VV.name}\nReady-made function (${VV.category}): call it as it is, without api. and without writing it; its code is added to the file by itself.\n${VV.about}\n\nUsage: \`${VV.signature}\`\n\n\`\`\`js\n${VV.example}\n\`\`\``)),
+       GV = RV.map((VV => `## ${VV.name}\nPrefab (${VV.kind}, ${VV.category}): put in with use_prefab. ${JV(VV,!1)}`));
```

#### 1061. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15735-L15736` → after: `L15779-L15780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15779-L15780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15779-L15780) · [Before (L15735-L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15735-L15736)

```diff
-       helpers: `# Ready-made functions\n\n${II.join("\n\n")}\n`,
-       prefabs: `# Prefabs\n\n${LI.join("\n\n")}\n`
+       helpers: `# Ready-made functions\n\n${VV.join("\n\n")}\n`,
+       prefabs: `# Prefabs\n\n${GV.join("\n\n")}\n`
```

#### 1062. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15739` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15783) · [Before (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15739)

```diff
- }, 54897: (II, LI, eI) => {
+ }, 54669: (VV, GV, FV) => {
```

#### 1063. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15741` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15785) · [Before (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15741)

```diff
-     b: () => JI,
+     e: () => eV,
```

#### 1064. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15743` → after: `L15787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15787) · [Before (L15743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15743)

```diff
-     i: () => HI,
+     g: () => LV,
```

#### 1065. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15745` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15789) · [Before (L15745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15745)

```diff
-     n: () => XI,
+     l: () => iV,
```

#### 1066. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15747` → after: `L15791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15791) · [Before (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15747)

```diff
-     t: () => yI
+     r: () => XV
```

#### 1067. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15749` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15793) · [Before (L15749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15749)

```diff
-   var AI = eI(54876);
+   var kV = FV(54644);
```

#### 1068. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15760` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15804) · [Before (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15760)

```diff
-       LI = `${II.slice(0,Math.max(II.lastIndexOf(" "),aI/2)).trimEnd()}\u2026`
+       GV = `${VV.slice(0,Math.max(VV.lastIndexOf(" "),lV/2)).trimEnd()}\u2026`
```

#### 1069. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15777` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15821) · [Before (L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15777)

```diff
-         const LI = (0, AI.h)(II),
+         const GV = (0, kV.g)(VV),
```

#### 1070. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15797` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15841) · [Before (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15797)

```diff
-       for (const aI of (0, AI.y)(KI)) LI.has(aI) ? eI.add(aI) : XI.add(aI);
+       for (const lV of (0, kV.t)(fV)) GV.has(lV) ? FV.add(lV) : iV.add(lV);
```

#### 1071. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15799` → after: `L15843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15843) · [Before (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15799)

```diff
-         SI = II.length > 0 || !/\bplayerCommand\b/.test(KI) ? II : [KI];
+         KV = VV.length > 0 || !/\bplayerCommand\b/.test(fV) ? VV : [fV];
```

#### 1072. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15801` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15845) · [Before (L15801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15801)

```diff
-         for (const II of LI.matchAll(GI)) aI.add(`/${II[1].split(/\s/)[0]}`)
+         for (const VV of GV.matchAll(IV)) lV.add(`/${VV[1].split(/\s/)[0]}`)
```

#### 1073. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15844` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15888) · [Before (L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15844)

```diff
-     return `When: ${II.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
+     return `When: ${VV.replace(/^on/,"").replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase()}`
```

#### 1074. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15848` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15892) · [Before (L15848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15848)

```diff
-     return [II.callbacks.length > 0 ? `Callbacks: ${II.callbacks.join(", ")}` : "", II.commands.length > 0 ? `Commands: ${II.commands.join(", ")}` : "", II.functions.length > 0 ? `Functions: ${II.functions.join(", ")}` : ""].filter((II => "" !== II)).join("\n")
+     return [VV.callbacks.length > 0 ? `Callbacks: ${VV.callbacks.join(", ")}` : "", VV.commands.length > 0 ? `Commands: ${VV.commands.join(", ")}` : "", VV.functions.length > 0 ? `Functions: ${VV.functions.join(", ")}` : ""].filter((VV => "" !== VV)).join("\n")
```

#### 1075. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15856` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15900) · [Before (L15856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15856)

```diff
-       this.store = II, this.signal = LI, this.my = new Map
+       this.store = VV, this.signal = GV, this.tX = new Map
```

#### 1076. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15864` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15908) · [Before (L15864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15864)

```diff
-           return null !== (eI = await this.read(II)) && void 0 !== eI ? eI : LI
+           return null !== (FV = await this.read(VV)) && void 0 !== FV ? FV : GV
```

#### 1077. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15866-L15867` → after: `L15910-L15911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15910-L15911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15910-L15911) · [Before (L15866-L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15866-L15867)

```diff
-         this.my.set(II, AI), AI.then(LI)
-       }))) && void 0 !== eI ? eI : () => {}
+         this.tX.set(VV, kV), kV.then(GV)
+       }))) && void 0 !== FV ? FV : () => {}
```

#### 1078. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15873` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15917) · [Before (L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15873)

```diff
-       return this.update(II, (II => II.includes(LI) || II.length >= XI ? II : [...II, LI]))
+       return this.update(VV, (VV => VV.includes(GV) || VV.length >= iV ? VV : [...VV, GV]))
```

#### 1079. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15885` → after: `L15929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15929) · [Before (L15885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15885)

```diff
-         const aI = LI(null !== (AI = await this.read(II)) && void 0 !== AI ? AI : eI);
+         const lV = GV(null !== (kV = await this.read(VV)) && void 0 !== kV ? kV : FV);
```

#### 1080. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15888` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15932) · [Before (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15888)

```diff
-       this.my.set(II, AI);
+       this.tX.set(VV, kV);
```

#### 1081. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15896-L15897` → after: `L15940-L15941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15940-L15941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15940-L15941) · [Before (L15896-L15897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15896-L15897)

```diff
-       let LI = this.my.get(II);
-       return LI || (LI = this.read(II).then((II => null !== II && void 0 !== II ? II : [])), this.my.set(II, LI)), LI
+       let GV = this.tX.get(VV);
+       return GV || (GV = this.read(VV).then((VV => null !== VV && void 0 !== VV ? VV : [])), this.tX.set(VV, GV)), GV
```

#### 1082. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15900` → after: `L15944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15944) · [Before (L15900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15900)

```diff
-       return `worldCodeAiNotes:${II}`
+       return `worldCodeAiNotes:${VV}`
```

#### 1083. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15903` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15947) · [Before (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15903)

```diff
- }, 54902: (II, LI, eI) => {
+ }, 54671: (VV, GV, FV) => {
```

#### 1084. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15907` → after: `L15950-L15951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15950-L15951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15950-L15951) · [Before (L15907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15907)

```diff
-     h: () => GI
+     f: () => yV,
+     g: () => IV
```

#### 1085. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15917-L15918` → after: `L15961-L15962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15961-L15962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15961-L15962) · [Before (L15917-L15918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15917-L15918)

```diff
-       XI = new Set((null !== (LI = II.match(aI)) && void 0 !== LI ? LI : []).map((II => II.toLowerCase().replace(/s$/, "")))).size,
-       SI = (null !== (eI = II.match(KI)) && void 0 !== eI ? eI : []).length;
+       iV = new Set((null !== (GV = VV.match(lV)) && void 0 !== GV ? GV : []).map((VV => VV.toLowerCase().replace(/s$/, "")))).size,
+       KV = (null !== (FV = VV.match(fV)) && void 0 !== FV ? FV : []).length;
```

#### 1086. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15923-L15924` → after: `L15967-L15968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15967-L15968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15967-L15968) · [Before (L15923-L15924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15923-L15924)

```diff
-     const LI = II.split(/\n|\|/).map((II => II.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((II => "" !== II)).slice(0, AI).map((II => II.length > XI ? `${II.slice(0,XI-1).trimEnd()}\u2026` : II));
-     return LI.length >= 2 ? LI : []
+     const GV = VV.split(/\n|\|/).map((VV => VV.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((VV => "" !== VV)).slice(0, kV).map((VV => VV.length > iV ? `${VV.slice(0,iV-1).trimEnd()}\u2026` : VV));
+     return GV.length >= 2 ? GV : []
```

#### 1087. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15928-L15929` → after: `L15972-L15973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15972-L15973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15972-L15973) · [Before (L15928-L15929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15928-L15929)

```diff
-     const eI = II.map(((II, eI) => `${eI+1}. ${II}${eI<LI?" (built)":""}`)).join("\n");
-     return `Build step ${LI+1} of our plan now: ${II[LI]}\nThe whole plan:\n${eI}\nBuild only step ${LI+1}, keeping what earlier steps built, so I can try it before the next.`
+     const FV = VV.map(((VV, FV) => `${FV+1}. ${VV}${FV<GV?" (built)":""}`)).join("\n");
+     return `Build step ${GV+1} of our plan now: ${VV[GV]}\nThe whole plan:\n${FV}\nBuild only step ${GV+1}, keeping what earlier steps built, so I can try it before the next.`
```

#### 1088. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15931` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15975) · [Before (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15931)

```diff
- }, 54862: (II, LI, eI) => {
+ }, 54622: (VV, GV, FV) => {
```

#### 1089. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15933-L15937` → after: `L15977-L15980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15977-L15980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15977-L15980) · [Before (L15933-L15937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15933-L15937)

```diff
-     B: () => wI,
-     e: () => DI,
-     f: () => sI,
-     i: () => lI,
-     k: () => dI,
+     d: () => DV,
+     g: () => cV,
+     j: () => BV,
+     l: () => OV,
```

#### 1090. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15941` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15985) · [Before (L15941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15941)

```diff
-     y: () => pI
+     x: () => qV
```

#### 1091. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15943-L15950` → after: `L15987-L15994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR15987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L15987-L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L15987-L15994) · [Before (L15943-L15950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15943-L15950)

```diff
-   var AI = eI(2017),
-     XI = eI(54868),
-     aI = eI(42623),
-     KI = eI(54902),
-     SI = eI(54955),
-     fI = eI(54909),
-     GI = eI(54960),
-     uI = eI(54946);
+   var kV = FV(2128),
+     iV = FV(54630),
+     lV = FV(42615),
+     fV = FV(54671),
+     KV = FV(54718),
+     yV = FV(54676),
+     IV = FV(54727),
+     dV = FV(54707);
```

#### 1092. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15958` → after: `L16002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16002) · [Before (L15958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15958)

```diff
-     cI = II => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
+     RV = VV => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engine  … [truncated]
```

#### 1093. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15960` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16004) · [Before (L15960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15960)

```diff
-     BI = II => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
+     gV = VV => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to coding … [truncated]
```

#### 1094. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15970` → after: `L16014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16014) · [Before (L15970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15970)

```diff
-   const zI = `You looked at World Code: its files are below, their paths starting ${aI.k}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${aI. … [truncated]
+   const oV = `You looked at World Code: its files are below, their paths starting ${lV.j}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${lV. … [truncated]
```

#### 1095. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15980` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16024) · [Before (L15980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15980)

```diff
-       callStyle: CI = (0, SI.y)(eI),
+       callStyle: tV = (0, KV.z)(FV),
```

#### 1096. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15984-L15985` → after: `L16028-L16029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16028-L16029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16028-L16029) · [Before (L15984-L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15984-L15985)

```diff
-     const UI = LI ? aI.b : mI,
-       sI = LI ? `${aI.k}index.js` : UI,
+     const TV = GV ? lV.e : AV,
+       cV = GV ? `${lV.j}index.js` : TV,
```

#### 1097. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L15989-L16004` → after: `L16033-L16048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16033-L16048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16033-L16048) · [Before (L15989-L16004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L15989-L16004)

```diff
-       nI = FI("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${WI("edit_c … [truncated]
-       DI = FI("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
-       OI = FI("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
-       MI = FI("edit_file") ? `\nFor a file longer than ${vI} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${WI("edit_file … [truncated]
-       NI = LI ? `2. Then give the whole new code with a write_file call, exactly like this:\n${WI("write_file",{path:UI,why:"what the change does",content:hI.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${WI("write_file … [truncated]
-       ZI = LI ? "" : ` If there is no code yet, write it in ${UI}.`,
-       jI = WI("switch_to_world_code", {}),
-       QI = LI ? cI ? `\n${zI}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
-       iI = dI && FI("use_prefab") && pI.length >= 2,
-       VI = iI ? pI.slice(0, 3).map((II => II.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
-       EI = iI ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
-       xI = FI("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
-       YI = FI("plan") ? `\n${"deepseek"===eI?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
-       rI = null !== (GI = pI[0]) && void 0 !== GI ? GI : (0, uI.n)("parkour"),
-       RI = (null !== (yI = null === rI || void 0 === rI ? void 0 : rI.settings) && void 0 !== yI ? yI : []).slice(0, 2).map((II => `${II.key}: ${II.value}`)).join("\n");
-     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
+       mV = aV("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${pV("edit_c … [truncated]
+       DV = aV("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world a … [truncated]
+       CV = aV("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a na … [truncated]
+       UV = aV("edit_file") ? `\nFor a file longer than ${jV} characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${pV("edit_file … [truncated]
+       JV = GV ? `2. Then give the whole new code with a write_file call, exactly like this:\n${pV("write_file",{path:TV,why:"what the change does",content:YV.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${pV("write_file … [truncated]
+       EV = GV ? "" : ` If there is no code yet, write it in ${TV}.`,
+       uV = pV("switch_to_world_code", {}),
+       rV = GV ? RV ? `\n${oV}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is n … [truncated]
+       ZV = OV && aV("use_prefab") && wV.length >= 2,
+       WV = ZV ? wV.slice(0, 3).map((VV => VV.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
+       vV = ZV ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
+       SV = aV("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or asking  … [truncated]
+       PV = aV("plan") ? `\n${"deepseek"===FV?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, the  … [truncated]
+       HV = null !== (IV = wV[0]) && void 0 !== IV ? IV : (0, dV.l)("parkour"),
+       nV = (null !== (XV = null === HV || void 0 === HV ? void 0 : HV.settings) && void 0 !== XV ? XV : []).slice(0, 2).map((VV => `${VV.key}: ${VV.value}`)).join("\n");
+     return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from w … [truncated]
```

#### 1098. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16006` → after: `L16050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16050) · [Before (L16006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16006)

```diff
-       aI ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${XI.g}.` : "Most requests need no look-up: only look  … [truncated]
+       lV ? `The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to ${iV.g}.` : "Most requests need no look-up: only look  … [truncated]
```

#### 1099. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16009` → after: `L16053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16053) · [Before (L16009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16009)

```diff
-       SI.join("\n")
+       KV.join("\n")
```

#### 1100. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16011` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16055) · [Before (L16011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16011)

```diff
-     `}(II,WI,JI)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
+     `}(VV,pV,eV)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't a … [truncated]
```

#### 1101. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16014-L16015` → after: `L16058-L16059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16058-L16059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16058-L16059) · [Before (L16014-L16015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16014-L16015)

```diff
-   function CI(II, LI, eI) {
-     return Object.keys(II).filter((II => !eI || !(0, aI.d)(II))).sort(((II, eI) => (eI === LI ? 1 : 0) - (II === LI ? 1 : 0) || II.localeCompare(eI)))
+   function tV(VV, GV, FV) {
+     return Object.keys(VV).filter((VV => !FV || !(0, lV.h)(VV))).sort(((VV, FV) => (FV === GV ? 1 : 0) - (VV === GV ? 1 : 0) || VV.localeCompare(FV)))
```

#### 1102. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16018-L16021` → after: `L16062-L16065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16062-L16065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16062-L16065) · [Before (L16018-L16021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16018-L16021)

```diff
-   function wI(II, LI, eI) {
-     var AI;
-     const XI = CI(II, LI, eI);
-     return null !== LI && XI.includes(LI) ? LI : null !== (AI = XI[0]) && void 0 !== AI ? AI : null
+   function qV(VV, GV, FV) {
+     var kV;
+     const iV = tV(VV, GV, FV);
+     return null !== GV && iV.includes(GV) ? GV : null !== (kV = iV[0]) && void 0 !== kV ? kV : null
```

#### 1103. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16024-L16025` → after: `L16068-L16069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16068-L16069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16068-L16069) · [Before (L16024-L16025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16024-L16025)

```diff
-   function mI(II) {
-     return II.includes("index.ts") ? "index.ts" : "index.js"
+   function AV(VV) {
+     return VV.includes("index.ts") ? "index.ts" : "index.js"
```

#### 1104. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16028-L16030` → after: `L16072-L16074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16072-L16074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16072-L16074) · [Before (L16028-L16030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16028-L16030)

```diff
-   function UI(II) {
-     const LI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${mI(II)}`;
-     return `Only ${LI} runs by itself: another file runs when ${LI} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${LI}.\n`
+   function TV(VV) {
+     const GV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${AV(VV)}`;
+     return `Only ${GV} runs by itself: another file runs when ${GV} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${GV}.\n`
```

#### 1105. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16033-L16034` → after: `L16077-L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16077-L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16077-L16078) · [Before (L16033-L16034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16033-L16034)

```diff
-   function sI(II, LI) {
-     var eI;
+   function cV(VV, GV) {
+     var FV;
```

#### 1106. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16036-L16041` → after: `L16080-L16085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16080-L16085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16080-L16085) · [Before (L16036-L16041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16036-L16041)

```diff
-       files: AI,
-       activePath: XI
-     } = II, aI = !0 === II.codeBlock, KI = CI(AI, XI, aI);
-     if (0 === KI.length || KI.every((II => "" === AI[II].trim()))) return aI ? "There is no code yet: the code block is empty." : KI.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-     const fI = null !== (eI = wI(AI, XI, aI)) && void 0 !== eI ? eI : KI[0];
-     return `${KI.length>1?`Their files:\n${KI.map((II=>{const LI=""===(eI=AI[II])?0:eI.replace(/\n$/,"").split("\n").length;var eI;return`- ${II}: ${1===LI?"1 line":`${LI} lines`}${II===fI?" (open in the editor, its code below)":""}`})).join("\n")}\n${aI?"":UI(KI)}\n`:""}${(0,SI. … [truncated]
+       files: kV,
+       activePath: iV
+     } = VV, lV = !0 === VV.codeBlock, fV = tV(kV, iV, lV);
+     if (0 === fV.length || fV.every((VV => "" === kV[VV].trim()))) return lV ? "There is no code yet: the code block is empty." : fV.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
+     const yV = null !== (FV = qV(kV, iV, lV)) && void 0 !== FV ? FV : fV[0];
+     return `${fV.length>1?`Their files:\n${fV.map((VV=>{const GV=""===(FV=kV[VV])?0:FV.replace(/\n$/,"").split("\n").length;var FV;return`- ${VV}: ${1===GV?"1 line":`${GV} lines`}${VV===yV?" (open in the editor, its code below)":""}`})).join("\n")}\n${lV?"":TV(fV)}\n`:""}${(0,KV. … [truncated]
```

#### 1107. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16044-L16045` → after: `L16088-L16089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16088-L16089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16088-L16089) · [Before (L16044-L16045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16044-L16045)

```diff
-   function WI(II) {
-     var LI, eI, AI;
+   function pV(VV) {
+     var GV, FV, kV;
```

#### 1108. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16047-L16087` → after: `L16091-L16131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16091-L16131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16091-L16131) · [Before (L16047-L16087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16047-L16087)

```diff
-       codeBlock: !0 === II.codeBlock,
-       hasCode: "" !== (null !== (LI = II.files[null !== (eI = II.activePath) && void 0 !== eI ? eI : ""]) && void 0 !== LI ? LI : "").trim(),
-       hasBigFile: Object.values(II.files).some((II => II.length > vI)),
-       wantsExport: (0, SI.x)(II.request),
-       canAsk: !0 === II.canAsk,
-       canRemember: !0 === (null === (AI = II.about) || void 0 === AI ? void 0 : AI.canRemember),
-       isBigRequest: (0, KI.c)(II.request),
-       canLookUp: !0 === II.canLookUp,
-       hasOtherFiles: Object.keys(II.files).length > 1,
-       hasErrors: II.errors.length > 0,
-       canChangeWorldCode: !0 === II.canChangeWorldCode,
-       hasWorldCodeFiles: Object.keys(II.files).some(aI.d),
-       addsToEntryFile: !0 === II.addsToEntryFile,
-       offersPrefabs: (0, GI.f)(II.request, II.files, FI(II)),
-       listsPrefabs: FI(II).categories,
-       looksUpDocs: !0 === II.looksUpDocs
- ... (25 more removed lines; see GitHub link above)
+       codeBlock: !0 === VV.codeBlock,
+       hasCode: "" !== (null !== (GV = VV.files[null !== (FV = VV.activePath) && void 0 !== FV ? FV : ""]) && void 0 !== GV ? GV : "").trim(),
+       hasBigFile: Object.values(VV.files).some((VV => VV.length > jV)),
+       wantsExport: (0, KV.y)(VV.request),
+       canAsk: !0 === VV.canAsk,
+       canRemember: !0 === (null === (kV = VV.about) || void 0 === kV ? void 0 : kV.canRemember),
+       isBigRequest: (0, fV.d)(VV.request),
+       canLookUp: !0 === VV.canLookUp,
+       hasOtherFiles: Object.keys(VV.files).length > 1,
+       hasErrors: VV.errors.length > 0,
+       canChangeWorldCode: !0 === VV.canChangeWorldCode,
+       hasWorldCodeFiles: Object.keys(VV.files).some(lV.h),
+       addsToEntryFile: !0 === VV.addsToEntryFile,
+       offersPrefabs: (0, IV.f)(VV.request, VV.files, aV(VV)),
+       listsPrefabs: aV(VV).categories,
+       looksUpDocs: !0 === VV.looksUpDocs
+ ... (25 more added lines; see GitHub link above)
```

#### 1109. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16089-L16090` → after: `L16133-L16134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16133-L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16133-L16134) · [Before (L16089-L16090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16089-L16090)

```diff
-         docsInTurn: JI = !1,
-         gH: hI = !1
+         docsInTurn: eV = !1,
+         Kj: YV = !1
```

#### 1110. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16092-L16107` → after: `L16136-L16151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16136-L16151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16136-L16151) · [Before (L16092-L16107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16092-L16107)

```diff
-     const pI = "deepseek" === vI.format,
-       zI = Object.values(LI.files).join("\n"),
-       CI = LI.history.slice(-2).map((II => II.text)).join("\n"),
-       wI = `${LI.request}\n${CI}\n${LI.errors.join("\n")}`,
-       mI = !0 === LI.looksUpDocs,
-       UI = mI && !0 === LI.canLookUp ? [] : II.find(wI, zI, TI),
-       DI = II.matchItemAndBlockNames(wI, HI),
-       OI = !0 === LI.codeBlock,
-       MI = OI ? "myId" : "playerId",
-       NI = lI(LI, vI.format),
-       ZI = NI.some((II => "use_prefab" === II.name)),
-       jI = !ZI || pI && !0 !== WI(LI).offersPrefabs ? [] : (0, GI.n)(LI.request, LI.files, FI(LI)),
-       QI = ZI ? (0, GI.j)(jI, FI(LI).categories, (0, uI.w)(LI.request, 1)[0]) : "",
-       iI = OI || !0 !== FI(LI).inlineCode ? "" : (0, GI.i)(LI.request),
-       VI = [UI.length > 0 ? `## Docs for this request\n${UI.map((II=>II.text)).join("\n\n")}` : "", DI.length > 0 ? `## Exact item and block names that match the request\n${DI.join(", ")}` : ""].filter((II => "" !== II)),
-       EI = [OI ? BI(mI) : cI(mI), ...mI ? [] : [OI ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${II.index("callback")}` : `## Callbacks (all of them)\n${II.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${II. … [truncated]
+     const wV = "deepseek" === jV.format,
+       oV = Object.values(GV.files).join("\n"),
+       tV = GV.history.slice(-2).map((VV => VV.text)).join("\n"),
+       qV = `${GV.request}\n${tV}\n${GV.errors.join("\n")}`,
+       AV = !0 === GV.looksUpDocs,
+       TV = AV && !0 === GV.canLookUp ? [] : VV.find(qV, oV, MV),
+       DV = VV.matchItemAndBlockNames(qV, LV),
+       CV = !0 === GV.codeBlock,
+       UV = CV ? "myId" : "playerId",
+       JV = BV(GV, jV.format),
+       EV = JV.some((VV => "use_prefab" === VV.name)),
+       uV = !EV || wV && !0 !== pV(GV).offersPrefabs ? [] : (0, IV.n)(GV.request, GV.files, aV(GV)),
+       rV = EV ? (0, IV.l)(uV, aV(GV).categories, (0, dV.u)(GV.request, 1)[0]) : "",
+       ZV = CV || !0 !== aV(GV).inlineCode ? "" : (0, IV.i)(GV.request),
+       WV = [TV.length > 0 ? `## Docs for this request\n${TV.map((VV=>VV.text)).join("\n\n")}` : "", DV.length > 0 ? `## Exact item and block names that match the request\n${DV.join(", ")}` : ""].filter((VV => "" !== VV)),
+       vV = [CV ? gV(AV) : RV(AV), ...AV ? [] : [CV ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${VV.index("callback")}` : `## Callbacks (all of them)\n${VV.index("callback")}`, `## API methods (all of them, call as api.name(...))\n${VV. … [truncated]
```

#### 1111. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16114-L16120` → after: `L16158-L16164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16158-L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16158-L16164) · [Before (L16114-L16120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16114-L16120)

```diff
-         hasWorldCodeFiles: !0 === WI(LI).hasWorldCodeFiles,
-         hasLookedUp: (null !== (eI = null === (AI = LI.lookups) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) > 0,
-         movesToWorldCode: !0 === LI.canChangeWorldCode,
-         listedPrefabs: jI,
-         guidesToPrefabs: !0 === FI(LI).guide
-       })].filter((II => "" !== II)).join("\n\n"),
-       xI = [{
+         hasWorldCodeFiles: !0 === pV(GV).hasWorldCodeFiles,
+         hasLookedUp: (null !== (FV = null === (kV = GV.lookups) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) > 0,
+         movesToWorldCode: !0 === GV.canChangeWorldCode,
+         listedPrefabs: uV,
+         guidesToPrefabs: !0 === aV(GV).guide
+       })].filter((VV => "" !== VV)).join("\n\n"),
+       SV = [{
```

#### 1112. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16122` → after: `L16166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16166) · [Before (L16122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16122)

```diff
-         content: (0, SI.e)(EI, NI, vI.format, vI.nativeTools)
+         content: (0, KV.c)(vV, JV, jV.format, jV.nativeTools)
```

#### 1113. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16124-L16127` → after: `L16168-L16171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16168-L16171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16168-L16171) · [Before (L16124-L16127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16124-L16127)

```diff
-     if (!pI)
-       for (const SI of LI.history) xI.push({
-         role: SI.role,
-         content: SI.text
+     if (!wV)
+       for (const KV of GV.history) SV.push({
+         role: KV.role,
+         content: KV.text
```

#### 1114. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16129-L16136` → after: `L16173-L16180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16173-L16180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16173-L16180) · [Before (L16129-L16136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16129-L16136)

```diff
-     const YI = pI && !hI && LI.history.length > 0 ? `Earlier in this chat:\n${LI.history.map((II=>`${"user"===II.role?"They asked":"You answered"}: ${II.text}`)).join("\n")}\n\n` : "",
-       rI = null !== (XI = LI.about) && void 0 !== XI && XI.notes.length ? `AI notes (notes they kept):\n${LI.about.notes.map((II=>`- ${II}`)).join("\n")}\n\n` : "",
-       RI = null !== (aI = LI.about) && void 0 !== aI && aI.outline ? `Outline of their code:\n${LI.about.outline}\n\n` : "",
-       qI = LI.errors.length > 0 ? `\n\nErrors their world showed recently:\n${LI.errors.slice(-5).join("\n")}` : "",
-       tI = null === (KI = LI.failedEdits) || void 0 === KI || !KI.length || pI && hI ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,SI.n)(LI.failedEdits,vI.format)}`,
-       gI = [...JI ? VI : [], ...pI ? [QI, iI] : []].filter((II => "" !== II)).map((II => `${II}\n\n`)).join(""),
-       PI = null === (fI = LI.lookups) || void 0 === fI || !fI.length || pI && hI ? "" : `\n\nWhat you looked up for this request:\n${(0,SI.t)(LI.lookups,vI.format)}`;
-     return xI.push({
+     const PV = wV && !YV && GV.history.length > 0 ? `Earlier in this chat:\n${GV.history.map((VV=>`${"user"===VV.role?"They asked":"You answered"}: ${VV.text}`)).join("\n")}\n\n` : "",
+       HV = null !== (iV = GV.about) && void 0 !== iV && iV.notes.length ? `AI notes (notes they kept):\n${GV.about.notes.map((VV=>`- ${VV}`)).join("\n")}\n\n` : "",
+       nV = null !== (lV = GV.about) && void 0 !== lV && lV.outline ? `Outline of their code:\n${GV.about.outline}\n\n` : "",
+       xV = GV.errors.length > 0 ? `\n\nErrors their world showed recently:\n${GV.errors.slice(-5).join("\n")}` : "",
+       sV = null === (fV = GV.failedEdits) || void 0 === fV || !fV.length || wV && YV ? "" : `\n\nWhat happened to your last answer's changes:\n${(0,KV.o)(GV.failedEdits,jV.format)}`,
+       NV = [...eV ? WV : [], ...wV ? [rV, ZV] : []].filter((VV => "" !== VV)).map((VV => `${VV}\n\n`)).join(""),
+       zV = null === (yV = GV.lookups) || void 0 === yV || !yV.length || wV && YV ? "" : `\n\nWhat you looked up for this request:\n${(0,KV.t)(GV.lookups,jV.format)}`;
+     return SV.push({
```

#### 1115. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16139-L16152` → after: `L16183-L16196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16183-L16196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16183-L16196) · [Before (L16139-L16152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16139-L16152)

```diff
-     }), xI
-   }
- }, 54955: (II, LI, eI) => {
-   eI.d(LI, {
-     e: () => HI,
-     f: () => yI,
-     i: () => BI,
-     m: () => TI,
-     n: () => hI,
-     r: () => JI,
-     t: () => cI,
-     v: () => GI,
-     x: () => fI,
-     y: () => vI
+     }), SV
+   }
+ }, 54718: (VV, GV, FV) => {
+   FV.d(GV, {
+     c: () => LV,
+     g: () => XV,
+     k: () => gV,
+     m: () => MV,
+     o: () => YV,
+     p: () => eV,
+     t: () => RV,
+     w: () => IV,
+     y: () => yV,
+     z: () => jV
```

#### 1116. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16154-L16158` → after: `L16198-L16202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16198-L16202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16198-L16202) · [Before (L16154-L16158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16154-L16158)

```diff
-   var AI = eI(54934),
-     XI = eI(42623),
-     aI = eI(54909);
-   const KI = 7,
-     SI = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
+   var kV = FV(54691),
+     iV = FV(42615),
+     lV = FV(54676);
+   const fV = 7,
+     KV = /\b(?:publish|export)\b|\bsave\b.{0,20}\b(?:game|world|map|it|this|work)\b/i;
```

#### 1117. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16160-L16161` → after: `L16204-L16205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16204-L16205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16204-L16205) · [Before (L16160-L16161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16160-L16161)

```diff
-   function fI(II) {
-     return SI.test(II)
+   function yV(VV) {
+     return KV.test(VV)
```

#### 1118. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16164-L16168` → after: `L16208-L16212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16208-L16212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16208-L16212) · [Before (L16164-L16168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16164-L16168)

```diff
-   function GI(II) {
-     const LI = (II.hasCode || II.hasBigFile) && !II.codeBlock || !0 === II.hasWorldCodeFiles || !0 === II.addsToEntryFile,
-       eI = !0 === II.canLookUp,
-       AI = II.codeBlock && !0 === II.canChangeWorldCode && !0 !== II.hasWorldCodeFiles && eI,
-       XI = {
+   function IV(VV) {
+     const GV = (VV.hasCode || VV.hasBigFile) && !VV.codeBlock || !0 === VV.hasWorldCodeFiles || !0 === VV.addsToEntryFile,
+       FV = !0 === VV.canLookUp,
+       kV = VV.codeBlock && !0 === VV.canChangeWorldCode && !0 !== VV.hasWorldCodeFiles && FV,
+       iV = {
```

#### 1119. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16170-L16171` → after: `L16214-L16215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16214-L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16214-L16215) · [Before (L16170-L16171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16170-L16171)

```diff
-         edit_file: II.hasBigFile,
-         replace_function: LI,
+         edit_file: VV.hasBigFile,
+         replace_function: GV,
```

#### 1120. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16173-L16190` → after: `L16217-L16234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16217-L16234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16217-L16234) · [Before (L16173-L16190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16173-L16190)

```diff
-         add_world_code: II.codeBlock && !0 !== II.hasWorldCodeFiles,
-         edit_code_in_place: II.hasCode,
-         export_game: II.wantsExport,
-         switch_to_world_code: II.codeBlock,
-         ask_creator: II.canAsk,
-         remember: !0 === II.canRemember && !II.codeBlock,
-         plan: !0 === II.isBigRequest && II.canAsk && !II.codeBlock,
-         view_file: eI && !0 === II.hasOtherFiles && !II.codeBlock,
-         view_world_code: AI,
-         view_chunk: eI,
-         view_game_state: eI,
-         get_docs: eI,
-         fetch_url: eI && !0 === II.looksUpDocs,
-         find_names: eI,
-         view_errors: eI && !0 === II.hasErrors,
-         use_prefab: !0 === II.offersPrefabs && !II.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+         add_world_code: VV.codeBlock && !0 !== VV.hasWorldCodeFiles,
+         edit_code_in_place: VV.hasCode,
+         export_game: VV.wantsExport,
+         switch_to_world_code: VV.codeBlock,
+         ask_creator: VV.canAsk,
+         remember: !0 === VV.canRemember && !VV.codeBlock,
+         plan: !0 === VV.isBigRequest && VV.canAsk && !VV.codeBlock,
+         view_file: FV && !0 === VV.hasOtherFiles && !VV.codeBlock,
+         view_world_code: kV,
+         view_chunk: FV,
+         view_game_state: FV,
+         get_docs: FV,
+         fetch_url: FV && !0 === VV.looksUpDocs,
+         find_names: FV,
+         view_errors: FV && !0 === VV.hasErrors,
+         use_prefab: !0 === VV.offersPrefabs && !VV.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 1121. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16192-L16194` → after: `L16236-L16238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16236-L16238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16236-L16238) · [Before (L16192-L16194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16192-L16194)

```diff
-     let SI = aI.n.filter((II => XI[II.name]));
-     for (const fI of ["remember", "plan"]) SI.filter((II => !(0, aI.h)(II.name))).length > KI && (SI = SI.filter((II => II.name !== fI)));
-     return SI
+     let KV = lV.q.filter((VV => iV[VV.name]));
+     for (const yV of ["remember", "plan"]) KV.filter((VV => !(0, lV.f)(VV.name))).length > fV && (KV = KV.filter((VV => VV.name !== yV)));
+     return KV
```

#### 1122. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16196` → after: `L16240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16240) · [Before (L16196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16196)

```diff
-   const uI = {
+   const dV = {
```

#### 1123. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16201-L16203` → after: `L16245-L16247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16245-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16245-L16247) · [Before (L16201-L16203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16201-L16203)

```diff
-   function yI(II) {
-     const LI = uI[II ? "codeBlock" : "worldCode"];
-     return aI.n.filter((II => LI.has(II.name)))
+   function XV(VV) {
+     const GV = dV[VV ? "codeBlock" : "worldCode"];
+     return lV.q.filter((VV => GV.has(VV.name)))
```

#### 1124. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16206-L16207` → after: `L16250-L16251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16250-L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16250-L16251) · [Before (L16206-L16207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16206-L16207)

```diff
-   function TI(II, LI, eI) {
-     return AI.g[II].formatCall(LI, eI)
+   function MV(VV, GV, FV) {
+     return kV.h[VV].formatCall(GV, FV)
```

#### 1125. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16210-L16211` → after: `L16254-L16255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16254-L16255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16254-L16255) · [Before (L16210-L16211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16210-L16211)

```diff
-   function HI(II, LI, eI, XI) {
-     return AI.g[eI].declareTools(II, LI, XI)
+   function LV(VV, GV, FV, iV) {
+     return kV.h[FV].declareTools(VV, GV, iV)
```

#### 1126. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16214-L16215` → after: `L16258-L16259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16258-L16259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16258-L16259) · [Before (L16214-L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16214-L16215)

```diff
-   function vI(II) {
-     return AI.g[II].callStyle
+   function jV(VV) {
+     return kV.h[VV].callStyle
```

#### 1127. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16218-L16219` → after: `L16262-L16263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16262-L16263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16262-L16263) · [Before (L16218-L16219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16218-L16219)

```diff
-   function cI(II, LI) {
-     return II.map((II => AI.g[LI].lookupResult(II.tool, II.about, II.text))).join("\n\n")
+   function RV(VV, GV) {
+     return VV.map((VV => kV.h[GV].lookupResult(VV.tool, VV.about, VV.text))).join("\n\n")
```

#### 1128. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16222-L16223` → after: `L16266-L16267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16266-L16267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16266-L16267) · [Before (L16222-L16223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16222-L16223)

```diff
-   function JI(II, LI, eI, XI) {
-     return LI.map((LI => AI.g[XI].fileResult(LI, II[LI], LI === eI))).join("\n\n")
+   function eV(VV, GV, FV, iV) {
+     return GV.map((GV => kV.h[iV].fileResult(GV, VV[GV], GV === FV))).join("\n\n")
```

#### 1129. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16226-L16234` → after: `L16270-L16278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16270-L16278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16270-L16278) · [Before (L16226-L16234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16226-L16234)

```diff
-   function BI(II) {
-     const LI = null === II.path ? II.tool : `${II.tool} ${II.path}`;
-     var eI;
-     if ("prefab" === II.reason) return `${LI}: ${null!==(eI=II.detail)&&void 0!==eI?eI:"the prefab couldn't go in."} Nothing changed.`;
-     if ("missingArgs" === II.reason) return `${LI}: the call was missing an argument it needs, so nothing changed.`;
-     if ("placeholder" === II.reason) return "write_file" === II.tool ? `${LI}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${LI}: the code had a line standing in for code left out ("// ... exist … [truncated]
-     if ("unread" === II.reason) return `${LI}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==II.path&&(0,XI.d)(II.path)?"view_world_code":"view_file"} shows.`;
-     if ("brokenCode" === II.reason) return `${LI}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-     return `${LI}: search matched nothing in the file, so nothing changed. ${II.closest?`The closest lines (${II.closest.line}-${II.closest.lastLine}) are:\n${II.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${II.functions.length>0?`, or use replace_f … [truncated]
+   function gV(VV) {
+     const GV = null === VV.path ? VV.tool : `${VV.tool} ${VV.path}`;
+     var FV;
+     if ("prefab" === VV.reason) return `${GV}: ${null!==(FV=VV.detail)&&void 0!==FV?FV:"the prefab couldn't go in."} Nothing changed.`;
+     if ("missingArgs" === VV.reason) return `${GV}: the call was missing an argument it needs, so nothing changed.`;
+     if ("placeholder" === VV.reason) return "write_file" === VV.tool ? `${GV}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${GV}: the code had a line standing in for code left out ("// ... exist … [truncated]
+     if ("unread" === VV.reason) return `${GV}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==VV.path&&(0,iV.h)(VV.path)?"view_world_code":"view_file"} shows.`;
+     if ("brokenCode" === VV.reason) return `${GV}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+     return `${GV}: search matched nothing in the file, so nothing changed. ${VV.closest?`The closest lines (${VV.closest.line}-${VV.closest.lastLine}) are:\n${VV.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${VV.functions.length>0?`, or use replace_f … [truncated]
```

#### 1130. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16237-L16238` → after: `L16281-L16282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16281-L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16281-L16282) · [Before (L16237-L16238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16237-L16238)

```diff
-   function hI(II, LI) {
-     return II.map((II => AI.g[LI].editFailure(II.tool, BI(II)))).join("\n\n")
+   function YV(VV, GV) {
+     return VV.map((VV => kV.h[GV].editFailure(VV.tool, gV(VV)))).join("\n\n")
```

#### 1131. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16240-L16247` → after: `L16284-L16291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16284-L16291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16284-L16291) · [Before (L16240-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16240-L16247)

```diff
- }, 54909: (II, LI, eI) => {
-   eI.d(LI, {
-     d: () => yI,
-     h: () => uI,
-     i: () => GI,
-     k: () => aI,
-     l: () => XI,
-     n: () => fI
+ }, 54676: (VV, GV, FV) => {
+   FV.d(GV, {
+     c: () => XV,
+     f: () => dV,
+     i: () => IV,
+     k: () => lV,
+     m: () => iV,
+     q: () => yV
```

#### 1132. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16249-L16250` → after: `L16293-L16294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16293-L16294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16293-L16294) · [Before (L16249-L16250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16249-L16250)

```diff
-   var AI = eI(2017);
-   const XI = {
+   var kV = FV(2128);
+   const iV = {
```

#### 1133. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16255-L16256` → after: `L16299-L16300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16299-L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16299-L16300) · [Before (L16255-L16256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16255-L16256)

```diff
-     aI = Object.keys(XI).map((II => `"${II}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
-     KI = {
+     lV = Object.keys(iV).map((VV => `"${VV}"`)).join(", ").replace(/, ([^,]*)$/, " or $1"),
+     fV = {
```

#### 1134. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16260` → after: `L16304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16304) · [Before (L16260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16260)

```diff
-     SI = {
+     KV = {
```

#### 1135. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16266` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16310) · [Before (L16266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16266)

```diff
-     fI = [{
+     yV = [{
```

#### 1136. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16277` → after: `L16321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16321) · [Before (L16277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16277)

```diff
-           why: KI,
+           why: fV,
```

#### 1137. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16302` → after: `L16346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16346) · [Before (L16302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16302)

```diff
-           why: KI,
+           why: fV,
```

#### 1138. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16335` → after: `L16379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16379) · [Before (L16335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16335)

```diff
-           why: KI,
+           why: fV,
```

#### 1139. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16364` → after: `L16408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16408) · [Before (L16364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16364)

```diff
-           why: KI,
+           why: fV,
```

#### 1140. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16397` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16441) · [Before (L16397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16397)

```diff
-           why: KI
+           why: fV
```

#### 1141. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16434` → after: `L16478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16478) · [Before (L16434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16434)

```diff
-           why: KI,
+           why: fV,
```

#### 1142. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16572` → after: `L16616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16616) · [Before (L16572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16572)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1143. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16585` → after: `L16629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16629) · [Before (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16585)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1144. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16603` → after: `L16647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16647) · [Before (L16603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16603)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1145. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16616` → after: `L16660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16660) · [Before (L16616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16616)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1146. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16623` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16667) · [Before (L16623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16623)

```diff
-       description: `Reads a page of Bloxd's docs as Markdown. ${AI.k} lists every page with its link; then read the page, or the part of a long page, you need`,
+       description: `Reads a page of Bloxd's docs as Markdown. ${kV.l} lists every page with its link; then read the page, or the part of a long page, you need`,
```

#### 1147. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16629` → after: `L16673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16673) · [Before (L16629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16629)

```diff
-             description: `${AI.k}, or a page it links to`
+             description: `${kV.l}, or a page it links to`
```

#### 1148. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16634` → after: `L16678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16678) · [Before (L16634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16634)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1149. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16647` → after: `L16691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16691) · [Before (L16647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16647)

```diff
-             description: `${aI}, to list every one of them`
+             description: `${lV}, to list every one of them`
```

#### 1150. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16656` → after: `L16700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16700) · [Before (L16656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16656)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1151. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16674` → after: `L16718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16718) · [Before (L16674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16674)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1152. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16692` → after: `L16736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16736) · [Before (L16692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16692)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1153. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16710` → after: `L16754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16754) · [Before (L16710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16710)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1154. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16723` → after: `L16767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16767) · [Before (L16723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16723)

```diff
-       annotations: SI,
+       annotations: KV,
```

#### 1155. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16729-L16755` → after: `L16773-L16799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16773-L16799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16773-L16799) · [Before (L16729-L16755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16729-L16755)

```diff
-   function GI(II) {
-     return fI.some((LI => LI.name === II))
-   }
- 
-   function uI(II) {
-     var LI;
-     return !0 === (null === (LI = yI(II)._meta) || void 0 === LI ? void 0 : LI.isLookup)
-   }
- 
-   function yI(II) {
-     const LI = fI.find((LI => LI.name === II));
-     if (!LI) throw new Error(`No AI Helper tool ${II}`);
-     return LI
-   }
- }, 54995: (II, LI, eI) => {
-   eI.d(LI, {
- ... (11 more removed lines; see GitHub link above)
+   function IV(VV) {
+     return yV.some((GV => GV.name === VV))
+   }
+ 
+   function dV(VV) {
+     var GV;
+     return !0 === (null === (GV = XV(VV)._meta) || void 0 === GV ? void 0 : GV.isLookup)
+   }
+ 
+   function XV(VV) {
+     const GV = yV.find((GV => GV.name === VV));
+     if (!GV) throw new Error(`No AI Helper tool ${VV}`);
+     return GV
+   }
+ }, 54762: (VV, GV, FV) => {
+   FV.d(GV, {
+ ... (11 more added lines; see GitHub link above)
```

#### 1156. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16757-L16763` → after: `L16801-L16807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16801-L16807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16801-L16807) · [Before (L16757-L16763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16757-L16763)

```diff
-   var AI = eI(1464),
-     XI = eI(54965),
-     aI = eI(54999),
-     KI = eI(54917);
-   class SI extends Error {
-     constructor(II, LI, eI, AI) {
-       super(`AI key request: ${II}`), this.problem = II, this.retryAfterMs = LI, this.status = eI, this.detail = AI
+   var kV = FV(1591),
+     iV = FV(54730),
+     lV = FV(54764),
+     fV = FV(54680);
+   class KV extends Error {
+     constructor(VV, GV, FV, kV) {
+       super(`AI key request: ${VV}`), this.problem = VV, this.retryAfterMs = GV, this.status = FV, this.detail = kV
```

#### 1157. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16767-L16768` → after: `L16811-L16812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16811-L16812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16811-L16812) · [Before (L16767-L16768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16767-L16768)

```diff
-   function fI(II, LI) {
-     return ("" === LI ? II : II.split(LI).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+   function yV(VV, GV) {
+     return ("" === GV ? VV : VV.split(GV).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 1158. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16771-L16773` → after: `L16815-L16817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16815-L16817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16815-L16817) · [Before (L16771-L16773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16771-L16773)

```diff
-   function GI(II, LI) {
-     const eI = "custom" === LI ? "That server" : aI.t[LI].shortName;
-     switch (II) {
+   function IV(VV, GV) {
+     const FV = "custom" === GV ? "That server" : lV.t[GV].shortName;
+     switch (VV) {
```

#### 1159. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16775` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16819) · [Before (L16775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16775)

```diff
-         return `${eI} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+         return `${FV} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 1160. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16781` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16825) · [Before (L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16781)

```diff
-         return "anthropic" === LI ? "Claude didn't accept your key: check it, or make a new one." : "custom" === LI ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
+         return "anthropic" === GV ? "Claude didn't accept your key: check it, or make a new one." : "custom" === GV ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
```

#### 1161. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16783` → after: `L16827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16827) · [Before (L16783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16783)

```diff
-         return "custom" === LI ? "That server stopped your key for now: it has used all it can." : `${eI} stopped your key for now: it has used all it can. Check it on ${eI}'s website.`;
+         return "custom" === GV ? "That server stopped your key for now: it has used all it can." : `${FV} stopped your key for now: it has used all it can. Check it on ${FV}'s website.`;
```

#### 1162. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16785` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16829) · [Before (L16785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16785)

```diff
-         return `${eI} doesn't work from where you are.`;
+         return `${FV} doesn't work from where you are.`;
```

#### 1163. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16789` → after: `L16833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16833) · [Before (L16789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16789)

```diff
-         return `${eI} had a problem with that. Try again in a minute.`
+         return `${FV} had a problem with that. Try again in a minute.`
```

#### 1164. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16792-L16794` → after: `L16836-L16838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16836-L16838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16836-L16838) · [Before (L16792-L16794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16792-L16794)

```diff
-   const uI = 16,
-     yI = 48,
-     TI = 240;
+   const dV = 16,
+     XV = 48,
+     MV = 240;
```

#### 1165. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16796-L16797` → after: `L16840-L16841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16840-L16841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16840-L16841) · [Before (L16796-L16797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16796-L16797)

```diff
-   function HI(II) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${II?` Your ${II.name} call${II.path?` for ${II.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
+   function LV(VV) {
+     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${VV?` Your ${VV.name} call${VV.path?` for ${VV.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
```

#### 1166. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16800-L16803` → after: `L16844-L16847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16844-L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16844-L16847) · [Before (L16800-L16803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16800-L16803)

```diff
-   function vI(II) {
-     var LI;
-     const eI = II.at(-1);
-     if (!eI || null !== (0, KI.k)(eI.name, eI.args) || function(II) {
+   function jV(VV) {
+     var GV;
+     const FV = VV.at(-1);
+     if (!FV || null !== (0, fV.l)(FV.name, FV.args) || function(VV) {
```

#### 1167. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16805` → after: `L16849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16849) · [Before (L16805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16805)

```diff
-           return JSON.parse(II), !0
+           return JSON.parse(VV), !0
```

#### 1168. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16809-L16810` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16853-L16854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16853-L16854) · [Before (L16809-L16810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16809-L16810)

```diff
-       }(eI.args)) return;
-     const AI = null === (LI = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(eI.args)) || void 0 === LI ? void 0 : LI[1];
+       }(FV.args)) return;
+     const kV = null === (GV = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(FV.args)) || void 0 === GV ? void 0 : GV[1];
```

#### 1169. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16820` → after: `L16864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16864) · [Before (L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16820)

```diff
-     if ("custom" !== II && !(0, aI.h)(LI)) throw new Error(`AI key request to an unknown host for ${II}`);
+     if ("custom" !== VV && !(0, lV.i)(GV)) throw new Error(`AI key request to an unknown host for ${VV}`);
```

#### 1170. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16829` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16873) · [Before (L16829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16829)

```diff
-       throw console.warn(`AI key request: ${II} answered ${XI.status}`), new SI(function(II, LI, eI) {
+       throw console.warn(`AI key request: ${VV} answered ${iV.status}`), new KV(function(VV, GV, FV) {
```

#### 1171. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16836` → after: `L16880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16880) · [Before (L16836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16836)

```diff
-         return Number.isFinite(eI) ? 1e3 * eI : Math.max(0, Date.parse(LI) - Date.now()) || void 0
+         return Number.isFinite(FV) ? 1e3 * FV : Math.max(0, Date.parse(GV) - Date.now()) || void 0
```

#### 1172. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16843` → after: `L16887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16887) · [Before (L16843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16843)

```diff
-           eI = "string" === typeof XI ? XI : II
+           FV = "string" === typeof iV ? iV : VV
```

#### 1173. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16857` → after: `L16901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16901) · [Before (L16857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16857)

```diff
-     const XI = (0, AI.h)(II, LI);
+     const iV = (0, kV.k)(VV, GV);
```

#### 1174. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16892` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16936) · [Before (L16892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16892)

```diff
-       oLI: fI,
+       KFV: yV,
```

#### 1175. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16900-L16901` → after: `L16944-L16945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16944-L16945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16944-L16945) · [Before (L16900-L16901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16900-L16901)

```diff
-       const KI = null !== (eI = null === (AI = II.match(/```/g)) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0,
-         SI = zI(II) !== II.trim() || KI % 2 === 1 ? yI : uI;
+       const fV = null !== (FV = null === (kV = VV.match(/```/g)) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0,
+         KV = oV(VV) !== VV.trim() || fV % 2 === 1 ? XV : dV;
```

#### 1176. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16905` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16949) · [Before (L16905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16905)

```diff
-     }(AI, cI).trim(), BI = (0, XI.p)(JI, "", HI, eI), hI = (0, XI.p)(GI ? zI(JI) : JI, KI, HI, eI, GI), pI = GI ? vI(HI) : void 0;
+     }(kV, RV).trim(), gV = (0, iV.o)(eV, "", LV, FV), YV = (0, iV.o)(IV ? oV(eV) : eV, fV, LV, FV, IV), wV = IV ? jV(LV) : void 0;
```

#### 1177. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16913` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16957) · [Before (L16913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16913)

```diff
-       written: GI ? BI : void 0,
+       written: IV ? gV : void 0,
```

#### 1178. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16922` → after: `L16966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16966) · [Before (L16922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16922)

```diff
- }, 55008: (II, LI, eI) => {
+ }, 54767: (VV, GV, FV) => {
```

#### 1179. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16924` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16968) · [Before (L16924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16924)

```diff
-     d: () => uI,
+     c: () => dV,
```

#### 1180. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L16926` → after: `L16970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR16970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L16970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L16970) · [Before (L16926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L16926)

```diff
-     h: () => GI,
+     i: () => IV,
```

#### 1181. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17055` → after: `L17099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17099) · [Before (L17055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17055)

```diff
-       name: null !== (AI = null === XI || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : LI,
+       name: null !== (kV = null === iV || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : GV,
```

#### 1182. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17079` → after: `L17123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17123) · [Before (L17079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17079)

```diff
-     return null !== (LI = II.find((II => "smart" === II.tier))) && void 0 !== LI ? LI : II[0]
+     return null !== (GV = VV.find((VV => "smart" === VV.tier))) && void 0 !== GV ? GV : VV[0]
```

#### 1183. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17081` → after: `L17125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17125) · [Before (L17081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17081)

```diff
- }, 54999: (II, LI, eI) => {
+ }, 54764: (VV, GV, FV) => {
```

#### 1184. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17083-L17087` → after: `L17127-L17132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17127-L17132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17127-L17132) · [Before (L17083-L17087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17083-L17087)

```diff
-     c: () => SI,
-     d: () => fI,
-     h: () => KI,
-     l: () => yI,
-     m: () => GI,
+     b: () => KV,
+     f: () => yV,
+     i: () => fV,
+     j: () => XV,
+     n: () => IV,
+     o: () => dV,
```

#### 1185. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17148-L17149` → after: `L17192-L17193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17192-L17193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17192-L17193) · [Before (L17148-L17149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17148-L17149)

```diff
-     if ("custom" === LI) return `key \u2026${II.slice(-4)}`;
-     return `${(null!==(eI=null===(AI=/^[a-zA-Z]+-/.exec(II))||void 0===AI?void 0:AI[0])&&void 0!==eI?eI:II.slice(0,4)).slice(0,6)}\u2026${II.slice(-4)}`
+     if ("custom" === GV) return `key \u2026${VV.slice(-4)}`;
+     return `${(null!==(FV=null===(kV=/^[a-zA-Z]+-/.exec(VV))||void 0===kV?void 0:kV[0])&&void 0!==FV?FV:VV.slice(0,4)).slice(0,6)}\u2026${VV.slice(-4)}`
```

#### 1186. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17160` → after: `L17204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17204) · [Before (L17160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17160)

```diff
-     return "https:" !== LI.protocol && ("http:" !== LI.protocol || !eI) || LI.username || LI.password || LI.search ? null : `${LI.origin}${LI.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+     return "https:" !== GV.protocol && ("http:" !== GV.protocol || !FV) || GV.username || GV.password || GV.search ? null : `${GV.origin}${GV.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 1187. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17167` → after: `L17211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17211) · [Before (L17167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17167)

```diff
- }, 54992: (II, LI, eI) => {
+ }, 54754: (VV, GV, FV) => {
```

#### 1188. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17174` → after: `L17217-L17218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17217-L17218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17217-L17218) · [Before (L17174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17174)

```diff
-     l: () => dI
+     n: () => tV,
+     r: () => OV
```

#### 1189. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17176-L17179` → after: `L17220-L17223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17220-L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17220-L17223) · [Before (L17176-L17179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17176-L17179)

```diff
-   var AI = eI(73),
-     XI = eI(54965),
-     aI = eI(54995),
-     KI = eI(54999);
+   var kV = FV(76),
+     iV = FV(54730),
+     lV = FV(54762),
+     fV = FV(54764);
```

#### 1190. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17183` → after: `L17227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17227) · [Before (L17183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17183)

```diff
-     const AI = null !== (eI = LI.tools) && void 0 !== eI ? eI : [];
+     const kV = null !== (FV = GV.tools) && void 0 !== FV ? FV : [];
```

#### 1191. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17188` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17232) · [Before (L17188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17188)

```diff
-           tools: (0, XI.r)(AI)
+           tools: (0, iV.p)(kV)
```

#### 1192. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17228` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17272) · [Before (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17228)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1193. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17230` → after: `L17274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17274) · [Before (L17230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17230)

```diff
-         const eI = await (0, aI.t)(this.provider, `${this.baseUrl}/models`, {
+         const FV = await (0, lV.p)(this.provider, `${this.baseUrl}/models`, {
```

#### 1194. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17234` → after: `L17278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17278) · [Before (L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17234)

```diff
-           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
+           models: (null !== (GV = (await FV.json()).data) && void 0 !== GV ? GV : []).map((VV => ({
```

#### 1195. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17243` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17287) · [Before (L17243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17243)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async AI => {
+       return (0, lV.y)(lV.l, FV.signal, (async kV => {
```

#### 1196. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17245` → after: `L17289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17289) · [Before (L17245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17245)

```diff
-         const fI = await (0, aI.t)(this.provider, `${this.baseUrl}/chat/completions`, {
+         const yV = await (0, lV.p)(this.provider, `${this.baseUrl}/chat/completions`, {
```

#### 1197. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17251` → after: `L17295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17295) · [Before (L17251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17251)

```diff
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: aI.x,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: lV.r,
```

#### 1198. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17261` → after: `L17305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17305) · [Before (L17261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17261)

```diff
-         return await (0, XI.l)(null !== (KI = fI.body) && void 0 !== KI ? KI : new ReadableStream, (LI => {
+         return await (0, iV.k)(null !== (fV = yV.body) && void 0 !== fV ? fV : new ReadableStream, (GV => {
```

#### 1199. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17264` → after: `L17308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17308) · [Before (L17264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17264)

```diff
-           if (hI.error) throw new aI.e(402 === Number(hI.error.code) ? "noCredit" : "failed");
+           if (YV.error) throw new lV.d(402 === Number(YV.error.code) ? "noCredit" : "failed");
```

#### 1200. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17266-L17267` → after: `L17310-L17311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17310-L17311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17310-L17311) · [Before (L17266-L17267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17266-L17267)

```diff
-           uI += null !== (KI = null !== (SI = null === pI || void 0 === pI || null === (fI = pI.delta) || void 0 === fI ? void 0 : fI.reasoning) && void 0 !== SI ? SI : null === pI || void 0 === pI || null === (vI = pI.delta) || void 0 === vI ? void 0 : vI.reasoning_content) && v … [truncated]
-           for (const II of null !== (zI = null === pI || void 0 === pI || null === (dI = pI.delta) || void 0 === dI ? void 0 : dI.tool_calls) && void 0 !== zI ? zI : []) {
+           dV += null !== (fV = null !== (KV = null === wV || void 0 === wV || null === (yV = wV.delta) || void 0 === yV ? void 0 : yV.reasoning) && void 0 !== KV ? KV : null === wV || void 0 === wV || null === (jV = wV.delta) || void 0 === jV ? void 0 : jV.reasoning_content) && v … [truncated]
+           for (const VV of null !== (oV = null === wV || void 0 === wV || null === (OV = wV.delta) || void 0 === OV ? void 0 : OV.tool_calls) && void 0 !== oV ? oV : []) {
```

#### 1201. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17269` → after: `L17313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17313) · [Before (L17269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17269)

```diff
-             (0, XI.h)(HI, II)
+             (0, iV.f)(LV, VV)
```

#### 1202. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17276` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17320) · [Before (L17276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17276)

```diff
-         })), (0, aI.h)(II, {
+         })), (0, lV.f)(VV, {
```

#### 1203. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17279` → after: `L17323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17323) · [Before (L17279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17279)

```diff
-           oLI: yI,
+           KFV: XV,
```

#### 1204. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17299` → after: `L17343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17343) · [Before (L17299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17299)

```diff
-       return await (0, aI.E)(aI.q, II, (async II => (0, aI.t)("openrouter", `${KI.t.openrouter.baseUrl}/key`, {
+       return await (0, lV.y)(lV.m, VV, (async VV => (0, lV.p)("openrouter", `${fV.t.openrouter.baseUrl}/key`, {
```

#### 1205. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17314` → after: `L17358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17358) · [Before (L17314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17314)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1206. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17316` → after: `L17360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17360) · [Before (L17316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17316)

```diff
-         const eI = await (0, aI.t)("anthropic", `${this.baseUrl}/models?limit=1000`, {
+         const FV = await (0, lV.p)("anthropic", `${this.baseUrl}/models?limit=1000`, {
```

#### 1207. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17320` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17364) · [Before (L17320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17320)

```diff
-           models: (null !== (LI = (await eI.json()).data) && void 0 !== LI ? LI : []).map((II => ({
+           models: (null !== (GV = (await FV.json()).data) && void 0 !== GV ? GV : []).map((VV => ({
```

#### 1208. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17330` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17374) · [Before (L17330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17330)

```diff
-         KI = (0, aI.k)(LI).map((II => ({
+         fV = (0, lV.h)(GV).map((VV => ({
```

#### 1209. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17334` → after: `L17378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17378) · [Before (L17334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17334)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async LI => {
+       return (0, lV.y)(lV.l, FV.signal, (async GV => {
```

#### 1210. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17336` → after: `L17380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17380) · [Before (L17336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17336)

```diff
-         const GI = await (0, aI.t)("anthropic", `${this.baseUrl}/messages`, {
+         const IV = await (0, lV.p)("anthropic", `${this.baseUrl}/messages`, {
```

#### 1211. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17341` → after: `L17385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17385) · [Before (L17341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17341)

```diff
-             max_tokens: aI.x,
+             max_tokens: lV.r,
```

#### 1212. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17353` → after: `L17397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17397) · [Before (L17353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17353)

```diff
-         await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
+         await (0, iV.k)(null !== (yV = IV.body) && void 0 !== yV ? yV : new ReadableStream, (GV => {
```

#### 1213. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17357-L17359` → after: `L17401-L17403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17401-L17403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17401-L17403) · [Before (L17357-L17359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17357-L17359)

```diff
-           if ("error" === KI.type) throw new aI.e("overloaded_error" === (null === (SI = KI.error) || void 0 === SI ? void 0 : SI.type) || "rate_limit_error" === (null === (fI = KI.error) || void 0 === fI ? void 0 : fI.type) ? "busy" : "failed");
-           if ("content_block_start" === KI.type && "tool_use" === (null === (AI = KI.content_block) || void 0 === AI ? void 0 : AI.type)) vI.set(null !== (GI = KI.index) && void 0 !== GI ? GI : vI.size, {
-             name: null !== (cI = KI.content_block.name) && void 0 !== cI ? cI : "",
+           if ("error" === fV.type) throw new lV.d("overloaded_error" === (null === (KV = fV.error) || void 0 === KV ? void 0 : KV.type) || "rate_limit_error" === (null === (yV = fV.error) || void 0 === yV ? void 0 : yV.type) ? "busy" : "failed");
+           if ("content_block_start" === fV.type && "tool_use" === (null === (kV = fV.content_block) || void 0 === kV ? void 0 : kV.type)) jV.set(null !== (IV = fV.index) && void 0 !== IV ? IV : jV.size, {
+             name: null !== (RV = fV.content_block.name) && void 0 !== RV ? RV : "",
```

#### 1214. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17364-L17365` → after: `L17408-L17409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17408-L17409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17408-L17409) · [Before (L17364-L17365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17364-L17365)

```diff
-             uI += null !== (JI = null === (BI = KI.delta) || void 0 === BI ? void 0 : BI.text) && void 0 !== JI ? JI : "", yI += null !== (hI = null === (pI = KI.delta) || void 0 === pI ? void 0 : pI.thinking) && void 0 !== hI ? hI : "";
-             const II = vI.get(null !== (zI = KI.index) && void 0 !== zI ? zI : -1);
+             dV += null !== (eV = null === (gV = fV.delta) || void 0 === gV ? void 0 : gV.text) && void 0 !== eV ? eV : "", XV += null !== (YV = null === (wV = fV.delta) || void 0 === wV ? void 0 : wV.thinking) && void 0 !== YV ? YV : "";
+             const VV = jV.get(null !== (oV = fV.index) && void 0 !== oV ? oV : -1);
```

#### 1215. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17367` → after: `L17411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17411) · [Before (L17367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17367)

```diff
-             if (II && "input_json_delta" === (null === (dI = KI.delta) || void 0 === dI ? void 0 : dI.type)) II.args += null !== (CI = KI.delta.partial_json) && void 0 !== CI ? CI : ""
+             if (VV && "input_json_delta" === (null === (OV = fV.delta) || void 0 === OV ? void 0 : OV.type)) VV.args += null !== (tV = fV.delta.partial_json) && void 0 !== tV ? tV : ""
```

#### 1216. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17379` → after: `L17423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17423) · [Before (L17379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17379)

```diff
-         return (0, aI.h)(II, {
+         return (0, lV.f)(VV, {
```

#### 1217. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17382` → after: `L17426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17426) · [Before (L17382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17382)

```diff
-           oLI: TI,
+           KFV: MV,
```

#### 1218. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17402` → after: `L17446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17446) · [Before (L17402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17402)

```diff
-       return (0, aI.E)(aI.q, II, (async II => {
+       return (0, lV.y)(lV.m, VV, (async VV => {
```

#### 1219. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17404` → after: `L17448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17448) · [Before (L17404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17404)

```diff
-         const eI = await (0, aI.t)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
+         const FV = await (0, lV.p)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
```

#### 1220. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17408` → after: `L17452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17452) · [Before (L17408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17408)

```diff
-           models: (null !== (LI = (await eI.json()).models) && void 0 !== LI ? LI : []).filter((II => {
+           models: (null !== (GV = (await FV.json()).models) && void 0 !== GV ? GV : []).filter((VV => {
```

#### 1221. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17423` → after: `L17467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17467) · [Before (L17423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17423)

```diff
-         KI = (0, aI.k)(LI).map((II => ({
+         fV = (0, lV.h)(GV).map((VV => ({
```

#### 1222. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17429` → after: `L17473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17473) · [Before (L17429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17429)

```diff
-       return (0, aI.E)(aI.n, eI.signal, (async LI => {
+       return (0, lV.y)(lV.l, FV.signal, (async GV => {
```

#### 1223. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17431` → after: `L17475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17475) · [Before (L17431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17431)

```diff
-         const GI = await (0, aI.t)("gemini", `${this.baseUrl}/models/${encodeURIComponent(II)}:streamGenerateContent?alt=sse`, {
+         const IV = await (0, lV.p)("gemini", `${this.baseUrl}/models/${encodeURIComponent(VV)}:streamGenerateContent?alt=sse`, {
```

#### 1224. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17440` → after: `L17484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17484) · [Before (L17440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17440)

```diff
-               maxOutputTokens: aI.x
+               maxOutputTokens: lV.r
```

#### 1225. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17450` → after: `L17494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17494) · [Before (L17450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17450)

```diff
-         return await (0, XI.l)(null !== (fI = GI.body) && void 0 !== fI ? fI : new ReadableStream, (LI => {
+         return await (0, iV.k)(null !== (yV = IV.body) && void 0 !== yV ? yV : new ReadableStream, (GV => {
```

#### 1226. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17454` → after: `L17498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17498) · [Before (L17454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17454)

```diff
-           for (const II of null !== (fI = null === SI || void 0 === SI || null === (GI = SI.content) || void 0 === GI ? void 0 : GI.parts) && void 0 !== fI ? fI : []) {
+           for (const VV of null !== (yV = null === KV || void 0 === KV || null === (IV = KV.content) || void 0 === IV ? void 0 : IV.parts) && void 0 !== yV ? yV : []) {
```

#### 1227. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17457-L17458` → after: `L17501-L17502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17501-L17502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17501-L17502) · [Before (L17457-L17458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17457-L17458)

```diff
-               name: null !== (cI = II.functionCall.name) && void 0 !== cI ? cI : "",
-               args: JSON.stringify(null !== (JI = II.functionCall.args) && void 0 !== JI ? JI : {})
+               name: null !== (RV = VV.functionCall.name) && void 0 !== RV ? RV : "",
+               args: JSON.stringify(null !== (eV = VV.functionCall.args) && void 0 !== eV ? eV : {})
```

#### 1228. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17462` → after: `L17506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17506) · [Before (L17462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17462)

```diff
-               yI += null !== (BI = II.text) && void 0 !== BI ? BI : ""
+               XV += null !== (gV = VV.text) && void 0 !== gV ? gV : ""
```

#### 1229. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17465` → after: `L17509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17509) · [Before (L17465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17465)

```diff
-               uI += null !== (hI = II.text) && void 0 !== hI ? hI : ""
+               dV += null !== (YV = VV.text) && void 0 !== YV ? YV : ""
```

#### 1230. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17473` → after: `L17517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17517) · [Before (L17473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17473)

```diff
-         })), (0, aI.h)(II, {
+         })), (0, lV.f)(VV, {
```

#### 1231. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17476` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17520) · [Before (L17476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17476)

```diff
-           oLI: TI,
+           KFV: MV,
```

#### 1232. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17501` → after: `L17545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17545) · [Before (L17501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17501)

```diff
-         return new fI("custom", null !== eI && void 0 !== eI ? eI : "", LI)
+         return new yV("custom", null !== FV && void 0 !== FV ? FV : "", GV)
```

#### 1233. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17504` → after: `L17548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17548) · [Before (L17504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17504)

```diff
-   var HI = eI(55008);
+   var LV = FV(54767);
```

#### 1234. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17510` → after: `L17554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17554) · [Before (L17510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17510)

```diff
-     return null !== (LI = II.name) && void 0 !== LI ? LI : (0, KI.l)(II.provider, II.baseUrl, eI)
+     return null !== (GV = VV.name) && void 0 !== GV ? GV : (0, fV.j)(VV.provider, VV.baseUrl, FV)
```

#### 1235. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17527` → after: `L17571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17571) · [Before (L17527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17527)

```diff
-       return new URL(null !== (LI = II.baseUrl) && void 0 !== LI ? LI : "").protocol.startsWith("http")
+       return new URL(null !== (GV = VV.baseUrl) && void 0 !== GV ? GV : "").protocol.startsWith("http")
```

#### 1236. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17537` → after: `L17581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17581) · [Before (L17537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17537)

```diff
-       return console.warn(`AI Helper: no ${II}`, LI), null
+       return console.warn(`AI Helper: no ${VV}`, GV), null
```

#### 1237. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17549` → after: `L17593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17593) · [Before (L17549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17549)

```diff
-       this.state = null !== AI && void 0 !== AI && AI.remember ? null !== XI && void 0 !== XI && XI.remember ? XI : {
+       this.state = null !== kV && void 0 !== kV && kV.remember ? null !== iV && void 0 !== iV && iV.remember ? iV : {
```

#### 1238. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17552` → after: `L17596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17596) · [Before (L17552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17552)

```diff
-       } : null !== (eI = null !== AI && void 0 !== AI ? AI : XI) && void 0 !== eI ? eI : BI, this.ownsRemembered = this.state.remember && null !== XI
+       } : null !== (FV = null !== kV && void 0 !== kV ? kV : iV) && void 0 !== FV ? FV : gV, this.ownsRemembered = this.state.remember && null !== iV
```

#### 1239. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17569-L17570` → after: `L17613-L17614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17613-L17614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17613-L17614) · [Before (L17569-L17570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17569-L17570)

```diff
-         SI = "custom" !== II.provider ? II.provider : null !== (AI = null === KI || void 0 === KI ? void 0 : KI.id) && void 0 !== AI ? AI : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         fI = void 0 === LI ? (0, HI.d)(II.models) : null !== (XI = II.models.find((II => II.id === LI))) && void 0 !== XI ? XI : II.models[0],
+         KV = "custom" !== VV.provider ? VV.provider : null !== (kV = null === fV || void 0 === fV ? void 0 : fV.id) && void 0 !== kV ? kV : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         yV = void 0 === GV ? (0, LV.c)(VV.models) : null !== (iV = VV.models.find((VV => VV.id === GV))) && void 0 !== iV ? iV : VV.models[0],
```

#### 1240. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17585` → after: `L17629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17629) · [Before (L17585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17585)

```diff
-         vI = TI ? this.state.keys.filter((II => II.id !== SI)).map((II => II.id === eI ? uI : II)) : yI ? [...this.state.keys, uI] : this.state.keys.map((II => II.id === SI ? uI : II)),
+         jV = MV ? this.state.keys.filter((VV => VV.id !== KV)).map((VV => VV.id === FV ? dV : VV)) : XV ? [...this.state.keys, dV] : this.state.keys.map((VV => VV.id === KV ? dV : VV)),
```

#### 1241. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17604` → after: `L17648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17648) · [Before (L17604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17604)

```diff
-           return "" === eI ? XI : {
+           return "" === FV ? iV : {
```

#### 1242. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17640` → after: `L17684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17684) · [Before (L17640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17640)

```diff
-         SI = (0, HI.d)(XI);
+         KV = (0, LV.c)(iV);
```

#### 1243. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17698` → after: `L17742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17742) · [Before (L17698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17698)

```diff
-         AI = (null !== (LI = null === eI || void 0 === eI ? void 0 : eI.keys) && void 0 !== LI ? LI : []).filter((II => this.state.keys.every((LI => !hI(LI, II)))));
+         kV = (null !== (GV = null === FV || void 0 === FV ? void 0 : FV.keys) && void 0 !== GV ? GV : []).filter((VV => this.state.keys.every((GV => !YV(GV, VV)))));
```

#### 1244. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17742` → after: `L17786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17786) · [Before (L17742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17742)

```diff
-         return Array.isArray(LI.keys) && LI.keys.every(pI) ? LI : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+         return Array.isArray(GV.keys) && GV.keys.every(wV) ? GV : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 1245. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17784` → after: `L17828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17828) · [Before (L17784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17784)

```diff
-     const fI = null !== (eI = null === SI || void 0 === SI ? void 0 : SI.trim()) && void 0 !== eI ? eI : "";
+     const yV = null !== (FV = null === KV || void 0 === KV ? void 0 : KV.trim()) && void 0 !== FV ? FV : "";
```

#### 1246. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17789` → after: `L17833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17833) · [Before (L17789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17789)

```diff
-       if (!("custom" === AI && uI instanceof aI.e && ("failed" === uI.problem || "noModel" === uI.problem))) throw uI
+       if (!("custom" === kV && dV instanceof lV.d && ("failed" === dV.problem || "noModel" === dV.problem))) throw dV
```

#### 1247. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17795` → after: `L17839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17839) · [Before (L17795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17795)

```diff
-     }] : (0, HI.h)(AI, GI)
+     }] : (0, LV.i)(kV, IV)
```

#### 1248. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17815` → after: `L17859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17859) · [Before (L17815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17815)

```diff
-             return 0 !== (null !== (eI = null === (AI = LI.tools) || void 0 === AI ? void 0 : AI.length) && void 0 !== eI ? eI : 0) && II instanceof aI.e && "failed" === II.problem && (400 === II.status || 404 === II.status && /\btool/i.test(null !== (XI = II.detail) && void 0 != … [truncated]
+             return 0 !== (null !== (FV = null === (kV = GV.tools) || void 0 === kV ? void 0 : kV.length) && void 0 !== FV ? FV : 0) && VV instanceof lV.d && "failed" === VV.problem && (400 === VV.status || 404 === VV.status && /\btool/i.test(null !== (iV = VV.detail) && void 0 != … [truncated]
```

#### 1249. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17829-L17830` → after: `L17873-L17874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17873-L17874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17873-L17874) · [Before (L17829-L17830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17829-L17830)

```diff
-       if (!((yI = HI) instanceof aI.e && void 0 !== yI.status && "noCredit" !== yI.problem && (429 === yI.status || 408 === yI.status || yI.status >= 500))) throw HI;
-       return await (GI = Math.min(null !== (SI = null !== (fI = HI.retryAfterMs) && void 0 !== fI ? fI : eI.retryWaitMs) && void 0 !== SI ? SI : 3e3, mI), uI = eI.signal, new Promise(((II, LI) => {
+       if (!((XV = LV) instanceof lV.d && void 0 !== XV.status && "noCredit" !== XV.problem && (429 === XV.status || 408 === XV.status || XV.status >= 500))) throw LV;
+       return await (IV = Math.min(null !== (KV = null !== (yV = LV.retryAfterMs) && void 0 !== yV ? yV : FV.retryWaitMs) && void 0 !== KV ? KV : 3e3, AV), dV = FV.signal, new Promise(((VV, GV) => {
```

#### 1250. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17842` → after: `L17886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17886) · [Before (L17842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17842)

```diff
- }, 9400: (II, LI, eI) => {
+ }, 9652: (VV, GV, FV) => {
```

#### 1251. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17844-L17845` → after: `L17888-L17889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17888-L17889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17888-L17889) · [Before (L17844-L17845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17844-L17845)

```diff
-     c: () => yI,
-     f: () => KI,
+     e: () => XV,
+     g: () => fV,
```

#### 1252. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17848-L17851` → after: `L17892-L17895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17892-L17895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17892-L17895) · [Before (L17848-L17851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17848-L17851)

```diff
-   eI(9391);
-   var AI = eI(73),
-     XI = eI(7639),
-     aI = eI(1336);
+   FV(9644);
+   var kV = FV(76),
+     iV = FV(7809),
+     lV = FV(1444);
```

#### 1253. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17855` → after: `L17899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17899) · [Before (L17855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17855)

```diff
-     return II === LI ? II : `${II} (${LI})`
+     return VV === GV ? VV : `${VV} (${GV})`
```

#### 1254. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17865` → after: `L17909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17909) · [Before (L17865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17865)

```diff
-         children: null !== fI && void 0 !== fI ? fI : GI
+         children: null !== yV && void 0 !== yV ? yV : IV
```

#### 1255. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17945` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17989) · [Before (L17945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17945)

```diff
-       children: (0, XI.z)(LI).map(((II, LI) => {
+       children: (0, iV.D)(GV).map(((VV, GV) => {
```

#### 1256. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17954` → after: `L17998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR17998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L17998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L17998) · [Before (L17954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17954)

```diff
- }, 7701: (II, LI, eI) => {
+ }, 7898: (VV, GV, FV) => {
```

#### 1257. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17956-L17960` → after: `L18000-L18004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18000-L18004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18000-L18004) · [Before (L17956-L17960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17956-L17960)

```diff
-     d: () => SI,
-     h: () => XI,
-     i: () => fI,
-     l: () => KI,
-     o: () => aI
+     b: () => KV,
+     f: () => iV,
+     g: () => yV,
+     j: () => fV,
+     l: () => lV
```

#### 1258. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17962` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18006) · [Before (L17962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17962)

```diff
-   var AI = eI(2017);
+   var kV = FV(2128);
```

#### 1259. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17971` → after: `L18015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18015) · [Before (L17971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17971)

```diff
-     KI = `${AI.k} lists every page of the Bloxd Code API docs.`;
+     fV = `${kV.l} lists every page of the Bloxd Code API docs.`;
```

#### 1260. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17974` → after: `L18018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18018) · [Before (L17974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17974)

```diff
-     return `${II.url}${encodeURIComponent(LI.toWellFormed())}`
+     return `${VV.url}${encodeURIComponent(GV.toWellFormed())}`
```

#### 1261. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17987` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18031) · [Before (L17987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17987)

```diff
- }, 54981: (II, LI, eI) => {
+ }, 54750: (VV, GV, FV) => {
```

#### 1262. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17989-L17990` → after: `L18033-L18034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18033-L18034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18033-L18034) · [Before (L17989-L17990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17989-L17990)

```diff
-     b: () => uI,
-     f: () => SI,
+     d: () => dV,
+     e: () => KV,
```

#### 1263. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L17992-L17993` → after: `L18036-L18037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18036-L18037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18036-L18037) · [Before (L17992-L17993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L17992-L17993)

```diff
-     h: () => AI,
-     i: () => GI
+     j: () => kV,
+     n: () => IV
```

#### 1264. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18004` → after: `L18048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18048) · [Before (L18004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L18004)

```diff
-     return II.messages.length > KI || II.messages.some((II => II.content.length > SI)) || (null !== (LI = null === (eI = II.toolsJson) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0) > fI || (null !== (AI = null === (XI = II.request) || void 0 === XI ? void 0 :  … [truncated]
+     return VV.messages.length > fV || VV.messages.some((VV => VV.content.length > KV)) || (null !== (GV = null === (FV = VV.toolsJson) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) > yV || (null !== (kV = null === (iV = VV.request) || void 0 === iV ? void 0 :  … [truncated]
```

#### 1265. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18007` → after: `L18051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR18051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L18051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/124.js#L18051) · [Before (L18007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/124.js#L18007)

```diff
- }, 55034: () => {}, 9391: () => {}
+ }, 54785: () => {}, 9644: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   9906: (II, LI, eI) => {
+   13311: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L6-L10)

```diff
-       e: () => cI,
-       g: () => JI,
-       i: () => pI,
-       j: () => vI,
-       n: () => BI
+       c: () => oV
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L8-L10) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L12)

```diff
-     var AI = eI(1309),
+     var kV = FV(1649),
+       iV = FV(1410),
+       lV = FV(1414),
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L12-L24) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L14-L22)

```diff
-       aI = eI(1438),
-       KI = eI(2593),
-       SI = eI(1771),
-       fI = eI(4081),
-       GI = eI(2492),
-       uI = eI(9911),
-       yI = eI(9920),
-       TI = eI(9924),
-       HI = eI(1336);
+       KV = FV(76),
+       yV = FV(2019),
+       IV = FV(5029),
+       dV = FV(1565),
+       XV = FV(4056),
+       MV = FV(1988),
+       LV = FV(4969),
+       jV = FV(4703),
+       RV = FV(5086),
+       eV = FV(1472),
+       gV = FV(1444);
+     const YV = 15e3,
+       wV = 2500;
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L29-L31) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L27-L28)

```diff
-         report: eI,
-         group: AI
+         eventName: FV,
+         inPlace: lV = !1,
+         children: oV
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L33-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L33-L241) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L30-L38)

```diff
-       const XI = null === (LI = eI.teamLabels) || void 0 === LI ? void 0 : LI[AI.team];
-       return (0, HI.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === AI.colour ? void 0 : (0, TI.c)(AI.colour)
-         },
-         children: [void 0 !== XI && (0, HI.jsx)(GI.b, {
-           text: XI
-         }), void 0 === XI && AI.team]
+       const {
+         t: tV
+       } = (0, dV.D)(), qV = iV.f[FV], [AV, TV] = (0, KV.useState)((() => Date.now() >= qV.endsAt.getTime())), [cV, pV] = (0, KV.useState)("overall"), aV = function(VV, GV) {
+         const {
+           userContext: FV,
+           isUserContextUpdating: kV
+         } = (0, eV.e)(), iV = `${VV}:${GV}`, [lV, fV] = (0, KV.useState)({
+           requestKey: iV,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, KV.useEffect)((() => {
+           if (kV) return;
+           let lV, KV = !1;
+           const IV = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L247-L248) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L44)

```diff
-         row: LI
+         event: GV,
+         progress: FV
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L252-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L252-L290) · [Before (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L48-L52)

```diff
-       } = (0, aI.C)();
-       return LI.isMvp || LI.isSvp ? (0, HI.jsx)("span", {
-         className: XI()("PostMatchTag", LI.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: eI(LI.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, dV.D)(), iV = null !== FV && GV.prizeGoals.some(((VV, GV) => FV[GV] >= VV.target));
+       let lV = 1 === GV.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return iV && (lV = "gameEvents:prizeEarned"), (0, gV.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, gV.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: kV(lV)
+         }), (0, gV.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: GV.prizeGoals.map(((VV, GV) => {
+             const iV = null === FV ? null : Math.min(FV[GV], VV.target);
+             return (0, gV.jsxs)(KV.Fragment, {
+               children: [GV > 0 && (0, gV.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: kV("gameEvents:goalsOr")
+               }), (0, gV.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L333) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L57)

```diff
-         row: LI
+         gameNameWithVariation: GV
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L59-L64` → after: `L335-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L335-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L335-L425) · [Before (L59-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L59-L64)

```diff
-       const {
-         t: eI
-       } = (0, aI.C)();
-       return !0 !== LI.left ? null : (0, HI.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: eI("postMatch:left")
+       const FV = (0, BV.C)(GV),
+         [kV, iV] = (0, gV.useState)(null);
+       if ((0, gV.useEffect)((() => {
+           if (!FV) return;
+           let VV = !0;
+           return Promise.all([(0, mV.j)(FV), (0, CV.h)()]).then((GV => {
+             let [FV] = GV;
+             VV && iV(FV)
+           })).catch((VV => {
+             console.error(`Failed to load the page copy for ${FV.name}`, VV)
+           })), () => {
+             VV = !1
+           }
+         }), [FV]), !FV || !kV || kV.name !== FV.name) return null;
+       const lV = (0, mV.h)(kV),
+         fV = new Set((0, DV.d)((0, UV.l)()).map((VV => (0, BV.t)(VV)))),
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L70` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L597) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L70)

```diff
-         row: LI
+         icon: GV
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L72-L78` → after: `L599-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L599-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L599-L603) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L72-L78)

```diff
-       const {
-         t: eI
-       } = (0, aI.C)();
-       return LI.isViewer ? (0, HI.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: eI("postMatch:you")
-       }) : null
+       return Object.hasOwn(dG, GV) ? (0, EV.jsx)(eG, {
+         icon: GV
+       }, GV) : (0, EV.jsx)(gG, {
+         url: IG[GV]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L84-L85` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L608) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L84-L85)

```diff
-         view: LI,
-         lobbyOutfits: eI
+         icon: GV
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L87-L109` → after: `L610-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L610-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L610-L643) · [Before (L87-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L87-L109)

```diff
-       const AI = LI.groups.flatMap((II => {
-         if (LI.report.teams || II.rows.length <= hI) return [{
-           key: II.team,
-           group: II
-         }];
-         const eI = Math.ceil(II.rows.length / 2);
-         return [{
-           key: `${II.team}-1`,
-           group: {
-             ...II,
-             rows: II.rows.slice(0, eI)
-           }
-         }, {
-           key: `${II.team}-2`,
-           group: {
-             ...II,
- ... (7 more removed lines; see GitHub link above)
+       const [FV, kV] = (0, gV.useState)(null), [iV, lV] = (0, gV.useState)(!1);
+       return (0, gV.useEffect)((() => {
+         let VV = !0;
+         return function(VV) {
+           let GV = LG.get(VV);
+           return void 0 === GV && (GV = (0, hV.e)().then((GV => {
+             let {
+               drawBlockIcon: FV
+             } = GV;
+             return FV(VV, XG, MG, (() => dG[VV]))
+           })).then((VV => VV.toDataURL())), LG.set(VV, GV), GV.catch((() => {
+             LG.delete(VV)
+           }))), GV
+         }(GV).then((GV => {
+           VV && kV(GV)
+         }), (FV => {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L111-L115` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L645-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L645-L648) · [Before (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L111-L115)

```diff
-         children: AI.map((II => (0, HI.jsx)(zI, {
-           view: LI,
-           group: II.group,
-           lobbyOutfits: eI
-         }, II.key)))
+         style: void 0 === GV ? void 0 : {
+           backgroundImage: `url("${GV}")`
+         },
+         "aria-hidden": "true"
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L122-L124` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L654-L655) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L122-L124)

```diff
-         view: eI,
-         group: AI,
-         lobbyOutfits: GI
+         name: GV,
+         color: FV
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L126-L133` → after: `L657-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L657-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L657-L660) · [Before (L126-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L126-L133)

```diff
-       const {
-         t: TI
-       } = (0, aI.C)(), hI = (0, KI.f)("players", uI.c), pI = GI ? hI : uI.c, {
-         columns: zI
-       } = eI.report, dI = !eI.report.teams;
-       return (0, HI.jsxs)("table", {
-         className: XI()("PostMatchTable", {
-           Won: AI.won
+       const kV = GV === jG;
+       return (0, EV.jsx)("span", {
+         className: RV()("RankedTierName", {
+           RankedTierNameTop: kV
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L135-L136` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L662-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L662-L663) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (LI = AI.colour) && void 0 !== LI ? LI : void 0
+         style: kV ? void 0 : {
+           color: (0, bV.e)(FV)
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L138-L148` → after: `L665-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L665-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L665-L697) · [Before (L138-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L138-L148)

```diff
-         children: [(0, HI.jsx)("thead", {
-           children: (0, HI.jsxs)("tr", {
-             children: [(0, HI.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [dI && TI("postMatch:player"), !dI && (0, HI.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, HI.jsx)(vI, {
-                   report: eI.report,
-                   group: AI
-                 }), AI.won && (0, HI.jsx)(SI.d, {
-                   name: "trophy"
+         children: GV
+       })
+     }
+     var wG = FV(1863),
+       oG = FV(1683);
+ 
+     function OG(VV) {
+       let {
+         min: GV,
+         max: FV
+       } = VV;
+       return FV === 1 / 0 ? `${GV}+` : `${GV}\u2013${FV-1}`
+     }
+ 
+     function tG() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L155-L186` → after: `L700-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L700-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L700-L727) · [Before (L155-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L155-L186)

```diff
-             }, II.key)))]
-           })
-         }), (0, HI.jsx)("tbody", {
-           children: AI.rows.map((II => {
-             const LI = (0, uI.s)(II, pI.byId);
-             return (0, HI.jsxs)("tr", {
-               className: XI()({
-                 IsLocal: II.isLocal,
-                 Won: II.won,
-                 Left: !0 === II.left
-               }),
-               children: [(0, HI.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, HI.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [dI && (0, HI.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, EV.jsx)("tbody", {
+               children: SV().reverse().map((VV => (0, EV.jsxs)("tr", {
+                 children: [(0, EV.jsx)("th", {
+                   scope: "row",
+                   children: (0, EV.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, EV.jsx)(RG, {
+                       icon: VV.icon
+                     }), (0, EV.jsx)(YG, {
+                       name: VV.name,
+                       color: VV.color
+                     })]
+                   })
+                 }), (0, EV.jsxs)("td", {
+                   children: [(0, EV.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L188-L196` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L729-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L729-L732) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L188-L196)

```diff
-                 })
-               }), zI.map((LI => {
-                 var eI;
-                 return (0, HI.jsx)("td", {
-                   children: null !== (eI = II.stats[LI.key]) && void 0 !== eI ? eI : 0
-                 }, LI.key)
-               }))]
-             }, II.index)
-           }))
+                 })]
+               }, VV.name)))
+             })]
+           })
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L200-L208` → after: `L736-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L736-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L736-L748) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L200-L208)

```diff
-   },
-   9920: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => fI
-     });
-     var AI = eI(1771),
-       XI = eI(2706),
-       aI = eI(2492),
-       KI = eI(1336);
+     let qG = !1;
+ 
+     function AG() {
+       if (qG) return;
+       qG = !0;
+       wG.NotificationProvider.showCustomPopup({
+         body: (0, EV.jsx)(tG, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         qG = !1
+       }))
+     }
+     const TG = vV();
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L211-L224` → after: `L751-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L751-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L751-L757) · [Before (L211-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L211-L224)

```diff
-       let {
-         column: LI
-       } = II;
-       const eI = LI.icon;
-       return void 0 === eI ? null : "item" in eI ? (0, KI.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, KI.jsx)(XI.b, {
-           itemName: eI.item,
-           amount: 0
-         })
-       }) : (0, KI.jsx)(AI.d, {
-         className: "PostMatchStatIcon",
-         name: eI.icon
-       })
+       return `rankedStandingLines:${VV}`
+     }
+ 
+     function pG(VV, GV) {
+       try {
+         localStorage.setItem(cG(VV), String(GV))
+       } catch {}
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L229` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L763) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L229)

```diff
-         column: LI
+         standing: FV
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L232-L234` → after: `L774-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L774-L777) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, KI.jsx)(SI, {
-           column: LI
+         className: "RankedStanding",
+         children: [(0, EV.jsx)(zV.e, {
+           name: "pc" === FV.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L236-L239` → after: `L779-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L779-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L779-L790) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, KI.jsx)(aI.b, {
-             text: LI.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === FV.inputClass ? kV("homePage:rankedOnPc") : kV("homePage:rankedOnPhone")
+         }), iV && (0, EV.jsx)(RG, {
+           icon: iV.icon
+         }), null !== FV.tierName && null !== FV.tierColor ? (0, EV.jsx)(YG, {
+           name: FV.tierName,
+           color: FV.tierColor
+         }) : (0, EV.jsx)("span", {
+           children: kV("homePage:rankedUnranked")
+         }), (0, EV.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (GV = FV.mmr) && void 0 !== GV ? GV : `${Math.min(FV.gamesPlayed,rV)}/${rV}`
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L264-L265` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L797) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L264-L265)

```diff
-         view: LI,
-         lobbyOutfits: eI
+         gameNameWithVariation: GV
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L267-L276` → after: `L799-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L799-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L799-L853) · [Before (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L267-L276)

```diff
-       const aI = (0, SI.f)("players", yI.c),
-         cI = eI ? aI : yI.c,
-         JI = LI.advanced,
-         [BI, hI] = (0, XI.useState)((() => new Set)),
-         pI = LI.groups.flatMap((II => II.rows)),
-         zI = (0, XI.useRef)(null),
-         {
-           after: dI
-         } = (0, HI.g)(zI, "x");
-       return (0, vI.jsx)("div", {
+       const {
+         t: FV
+       } = (0, IV.D)(), {
+         userContext: kV,
+         isUserContextUpdating: iV
+       } = (0, tV.e)(), lV = (0, PV.vb)(GV), fV = (0, PV.Ab)(GV) === HV && function(VV) {
+         return nV.includes(VV)
+       }(lV), [KV, yV] = (0, gV.useState)(null), dV = `${kV.getPlayerName()}|${GV}`;
+       (0, gV.useEffect)((() => {
+         let VV = !0;
+         return fV && !iV && async function(VV, GV) {
+           try {
+             const FV = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${xV.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: GV
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L278-L279` → after: `L855-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L855-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L855-L902) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L278-L279)

```diff
-         className: KI()("PostMatchAdvanced", {
-           MoreRight: dI
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: (0, NV.f)(AG),
+         children: [(0, EV.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: FV("homePage:rankGuide")
+         }), XV.map((VV => (0, EV.jsx)(aG, {
+           standing: VV
+         }, VV.inputClass)))]
+       })
+     }
+     var mG = FV(1988),
+       DG = FV(116),
+       CG = FV(2019),
+       UG = FV(7231),
+ ... (32 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L904-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L904-L913) · [Before (L281-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L281-L361)

```diff
-         children: (0, vI.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, vI.jsx)("thead", {
-             children: (0, vI.jsxs)("tr", {
-               children: [(0, vI.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), pI.map((II => {
-                 var LI;
-                 const eI = (0, yI.s)(II, cI.byId);
-                 return (0, vI.jsxs)("th", {
-                   className: KI()("PostMatchAdvancedPlayer", {
-                     IsLocal: II.isLocal,
-                     Left: !0 === II.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (LI = II.colour) && void 0 !== LI ? LI : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, EV.jsx)(zV.e, {
+           name: FV ? "triangle-exclamation" : "star"
+         })
+       }) : (0, EV.jsx)("div", {
+         className: RV()("FeaturedGamesPopupSlotThumbnail", yV.h),
+         style: (0, yV.g)(iV),
+         role: "img",
+         "aria-label": GV.name,
+         children: (0, EV.jsx)(yV.d, {
+           image: iV
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L920-L921) · [Before (L375-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L375-L378)

```diff
-         report: LI,
-         view: eI,
-         advancedOpen: XI,
-         lobbyOutfits: aI = !0
+         schematicId: GV,
+         gameName: FV
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L945-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L945-L1023) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [XI && (0, vI.jsx)(cI, {
-           view: eI,
-           lobbyOutfits: aI
-         }), !XI && LI.columns.length > 0 && (0, vI.jsx)(AI.i, {
-           view: eI,
-           lobbyOutfits: aI
+         className: "FeaturedGamesPopupBody",
+         children: [(0, EV.jsx)(oG.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !fV && !yV && (0, EV.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, EV.jsx)(mG.c, {})
+         }), yV && (0, EV.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: yV
+         }), fV && (0, EV.jsxs)(EV.Fragment, {
+           children: [(0, EV.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: fV.map((VV => {
+               const FV = VV.schematicId === GV,
+ ... (63 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1027-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1027-L1030) · [Before (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L391-L407)

```diff
-   },
-   9911: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => yI,
-       e: () => JI,
-       h: () => TI,
-       l: () => SI,
-       o: () => GI,
-       q: () => uI,
-       s: () => HI,
-       w: () => BI,
-       y: () => cI,
-       z: () => KI
-     });
-     var AI = eI(441),
-       XI = eI(7023);
- ... (1 more removed lines; see GitHub link above)
+     var lF = FV(7344),
+       fF = FV(7091);
+     const KF = 8,
+       yF = 12;
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1033-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1033-L1055) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L410)

```diff
-       return Math.min(II.winners.length, aI)
+       let {
+         customLobbies: GV,
+         favouriteLobbies: FV,
+         toggleLikeLobby: kV,
+         showReport: iV
+       } = VV;
+       const [lV, fV] = (0, gV.useState)(KF);
+       return (0, gV.useEffect)((() => {
+         if (lV >= GV.length) return;
+         let VV = !0;
+         return (0, CV.h)().then((() => {
+           VV && fV(lV + yF)
+         })), () => {
+           VV = !1
+         }
+       }), [lV, GV.length]), (0, EV.jsx)(EV.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1090) · [Before (L414-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L414-L451)

```diff
-       var eI;
-       let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const aI = new Set(II.winnerIndices),
-         KI = new Set(II.svpIndices),
-         SI = II.players.map(((eI, SI) => {
-           var fI;
-           return {
-             ...eI,
-             index: SI,
-             isLocal: null !== LI && eI.id === LI,
-             isViewer: null !== XI && XI !== LI && eI.id === XI,
-             won: aI.has(SI),
-             isMvp: II.mvpIndex === SI,
-             isSvp: KI.has(SI),
-             colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const FV = hG.j[VV.schematicId];
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L453-L460` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1092-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1092-L1106) · [Before (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L453-L460)

```diff
-         report: II,
-         result: fI(II, GI),
-         rows: SI,
-         local: GI,
-         groups: uI,
-         winners: SI.filter((II => II.won && !0 !== II.left)),
-         winningGroup: II.teams ? uI.find((II => II.won)) : void 0,
-         advanced: vI(II, SI)
+         listedVariations: [],
+         backgroundImage: (0, fV.h)(VV, "large"),
+         badges: (0, XV.filterBadges)(null === FV || void 0 === FV ? void 0 : FV.badges),
+         category: VV.gameCategory,
+         title: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.title) ? GV(FV.title) : VV.name,
+         variationTitle: null,
+         description: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.description) ? GV(FV.description) : VV.description,
+         ownerSocialPreviewWithoutLocation: "owner" in VV ? VV.owner : null,
+         ccu: VV.ccu,
+         favourites: VV.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in VV ? VV.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L482-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1111-L1118) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L482-L483)

```diff
-       var LI;
-       return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
+       var GV, FV, kV;
+       return null !== (GV = null !== (FV = (0, wF.n)() ? function(VV) {
+         for (const [GV, FV] of Object.entries(oF)) {
+           const kV = [GV, ...FV.map((VV => (0, PV.yb)(GV, VV)))];
+           if (kV.includes(VV)) return kV
+         }
+         return null
+       }(VV) : null) && void 0 !== FV ? FV : null === (kV = hG.d[VV]) || void 0 === kV ? void 0 : kV.listedVariations) && void 0 !== GV ? GV : null
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1120) · [Before (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L485-L489)

```diff
-     const yI = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const TF = (0, QG.d)() ? (0, gV.lazy)((() => Promise.all([FV.e(313), FV.e(307), FV.e(311), FV.e(315), FV.e(294)]).then((() => FV(44367))))) : null;
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1122-L1130) · [Before (L491-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L491-L494)

```diff
-     function TI(II, LI) {
-       var eI, AI;
-       const aI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
-       return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
+     function cF() {
+       const {
+         gameNameWithVariation: VV
+       } = (0, EG.r)();
+       if ((0, gV.useEffect)(LF.p, []), VV && (0, SG.v)(VV)) return (0, EV.jsx)(pF, {
+         urlId: VV
+       }, VV);
+       const GV = VV && (0, PG.j)(VV) ? VV : "firstParty";
+       return (0, EV.jsx)(BF, {}, GV)
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1133-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1133-L1170) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L497-L500)

```diff
-     function HI(II, LI) {
-       var eI;
-       const AI = null === (eI = LI[II.id]) || void 0 === eI ? void 0 : eI.cosmetics;
-       return AI || (void 0 !== II.cosmetics ? Object.fromEntries(II.cosmetics) : void 0)
+     function pF(VV) {
+       let {
+         urlId: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, IV.D)(), {
+         userContext: kV,
+         isUserContextUpdating: iV
+       } = (0, tV.e)(), lV = (0, gV.useMemo)((() => (0, JG.k)(GV)), [GV]);
+       (0, gV.useMemo)((() => {
+         if (null === lV) return;
+         const VV = sV.userContextManager.peekCurrentUserContext();
+         (null !== VV ? CG.e.getGame(VV, lV.schematicId) : sV.userContextManager.getCurrentUserContext().then((VV => CG.e.getGame(VV, lV.schematicId)))).catch((VV => {
+           null === (0, CG.i)(VV) && console.error(`Failed to get the custom game ${lV.schematicId}`, VV), (0, JG.i)(GV)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1174) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L504-L510)

```diff
-       return II.advanced.map((II => ({
-         ...II,
-         columns: II.columns.filter((II => LI.some((LI => {
-           var eI;
-           return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
-         }))))
-       }))).filter((II => II.columns.length > 0))
+       (0, uG.navigateToHomePage)(), (0, YF.i)(VV, GV)
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L515-L516` → after: `L1224-L1829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1224-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1224-L1829) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L515-L516)

```diff
-       const eI = null === (LI = II.winningGroup) || void 0 === LI ? void 0 : LI.rows;
-       return II.groups.every((II => 1 === II.rows.length)) && 1 === (null === eI || void 0 === eI ? void 0 : eI.length) && !0 !== eI[0].left ? eI[0] : void 0
+       QV = NV.gameNameWithVariation, (0, gV.useEffect)((() => {
+         if (!eF.g.has(QV)) return gF.c.setViewingGame(QV), () => {
+           gF.c.setViewingGame(null)
+         }
+       }), [QV]);
+       const [VG, GG] = (0, gV.useState)(""), FG = gV.useRef(null), [kG, iG] = (0, gV.useState)(), lG = (0, PG.j)(bV.gameNameWithVariation), fG = (0, gV.useMemo)((() => lG ? null : function(VV, GV, FV) {
+         var kV, iV;
+         const lV = hG.d[VV];
+         return (0, OF.E)(lV) ? null : {
+           listedVariations: AF(VV),
+           backgroundImage: (0, fV.j)(VV, (0, fV.e)(lV)),
+           badges: (0, XV.filterBadges)(lV.badges),
+           category: lV.type,
+           title: FV(lV.title),
+           variationTitle: lV.variationTitle ? FV(lV.variationTitle) : null,
+           description: FV(lV.description),
+ ... (590 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L521` → after: `L1833-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1833-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1833-L1866) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L521)

```diff
-       return "coop" !== II.outcome
+       let {
+         variation: GV,
+         isSelected: FV,
+         children: iV
+       } = VV;
+       const IV = hG.d[GV],
+         XV = (0, fV.j)(GV, (0, fV.m)(IV)),
+         MV = (0, lV.g)(XV),
+         LV = (0, KV.i)([(0, fV.i)(GV, (0, fV.e)(IV))]);
+       return (0, EV.jsxs)(kV.e, {
+         as: uG.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, BV.x)(GV),
+         replace: !0,
+         className: RV()("GameInformationVariation", yV.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L524` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1869) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L524)

```diff
-   9924: (II, LI, eI) => {
+   10196: (VV, GV, FV) => {
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L526` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1871-L1872) · [Before (L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L526)

```diff
-       c: () => KI
+       d: () => yV,
+       e: () => IV
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L528-L530` → after: `L1874-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1874-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1874-L1882) · [Before (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L528-L530)

```diff
-     var AI = eI(7708);
-     const XI = 3,
-       aI = fI((0, AI.d)("#35436e"));
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
+ 
+     function yV(VV) {
+       return dV(VV, iV, lV)
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L533` → after: `L1885-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1885-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1885-L1894) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L533)

```diff
-       const LI = (0, AI.d)(II);
+       return dV(VV, fV, KV)
+     }
+ 
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+         lV = VV => {
+           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
+           var GV, kV
+         },
+         fV = (0, kV.d)(VV);
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L555` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1911) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L555)

```diff
-   9960: (II, LI, eI) => {
+   9679: (VV, GV, FV) => {
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L560-L569` → after: `L1915-L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1915-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1915-L1926) · [Before (L560-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L560-L569)

```diff
-     var AI = eI(9938);
-     let XI = {
-       open: async () => {
-         throw new Error(AI.b.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(2019),
+       fV = FV(3024),
+       KV = FV(1472),
+       yV = FV(1988),
+       IV = FV(1878),
+       dV = FV(1897),
+       XV = FV(1414),
+       MV = FV.n(XV),
+       LV = FV(9675),
+       jV = FV(1444);
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L572` → after: `L1929-L1970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1929-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1929-L1970) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L572)

```diff
-       XI = II
+       let {
+         info: GV,
+         className: FV
+       } = VV;
+       const {
+         statusText: kV,
+         rowText: iV
+       } = (0, LV.f)();
+       return (0, jV.jsxs)("div", {
+         className: MV()("GameApprovalInfoDetails", FV),
+         children: [(0, jV.jsxs)("div", {
+           className: MV()("GameApprovalInfoSummary", GV.overallPassed ? "Passed" : "Failed"),
+           children: [(0, jV.jsx)(dV.e, {
+             name: GV.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, jV.jsx)("span", {
+             children: kV(GV.status)
+ ... (26 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L575-L576` → after: `L1976-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1976-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L1976-L2078) · [Before (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L575-L576)

```diff
-     function KI() {
-       return XI
+     function wV(VV) {
+       gV.NotificationProvider.showCustomPopup({
+         body: () => (0, jV.jsx)(oV, {
+           ...VV
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function oV(VV) {
+       let {
+         schematicId: GV,
+         canOverride: FV,
+         onApprovalChanged: XV
+ ... (87 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L579` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2081) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L579)

```diff
-   9938: (II, LI, eI) => {
+   9675: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L583-L584` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2084) · [Before (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L583-L584)

```diff
-       f: () => uI,
-       h: () => fI
+       f: () => fV
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L586-L695` → after: `L2086-L2154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2086-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2086-L2154) · [Before (L586-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L586-L695)

```diff
-     var AI = eI(29);
-     const XI = 1500,
-       aI = 1e3,
-       KI = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (94 more removed lines; see GitHub link above)
+     var kV = FV(169),
+       iV = FV(1565);
+     const lV = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
+ 
+     function fV() {
+       const {
+         t: VV,
+         selectedLanguage: GV
+       } = (0, iV.D)();
+ ... (53 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L697-L698` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2156-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2156-L2157) · [Before (L697-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L697-L698)

```diff
-       },
-       SI = new Set(Object.values(KI).filter((II => "Error" === II.type)).map((II => II.text)));
+       }
+     }
```

#### 56. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L701` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2160) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L701)

```diff
-       return II instanceof Error && SI.has(II.message) ? II.message : void 0
+       return null === VV.manualOverride && VV.rows.some((VV => "reportHold" === VV.kind && !VV.passed))
```

#### 57. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L704-L705` → after: `L2182-L2213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2182-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2182-L2213) · [Before (L704-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L704-L705)

```diff
-     function GI(II) {
-       AI.i.zy("hideBottomMessage", II.text)
+     function eV(VV, GV) {
+       const FV = !0 === GV.debugResult.gameRefused,
+         lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
+       if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
+       if (FV) return async function(VV) {
+         const {
+           gameNameWithVariation: GV,
+           lobbyName: FV,
+           shownLobbyName: kV
+         } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
+         return "" !== iV ? VV("general:cantJoinGame", {
+           game: iV
+         }) : VV("general:cantJoinThisGame")
+       }(VV).then((FV => {
+         OV(VV, FV, GV.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L708-L714` → after: `L2216-L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2216-L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2216-L2247) · [Before (L708-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L708-L714)

```diff
-     function uI(II) {
-       var LI;
-       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
-       AI.i.zy("showBottomMessage", {
-         message: II.text,
-         timeoutLength: eI,
-         type: II.type
+     function gV(VV, GV) {
+       !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
+         game: GV.name
+       }), VV("studio:viewInStudio"), GV.schematicId)
+     }
+ 
+     function YV() {
+       return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function wV(VV, GV, FV, kV, iV) {
+       !0 === await XV.NotificationProvider.showPromptPopup({
+         icon: GV,
+         title: FV,
+         confirmText: kV,
+         cancelText: VV("general:cancel")
+       }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
+ ... (16 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L718` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2251) · [Before (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L718)

```diff
-   7708: (II, LI, eI) => {
+   7907: (VV, GV, FV) => {
```

#### 60. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L720` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/125.js#L2253) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/125.js#L720)

```diff
-       return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L4-L392) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   9911: (II, LI, eI) => {
+   10187: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => RV,
+       e: () => eV,
+       h: () => wV,
+       l: () => jV,
+       n: () => gV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1565),
+       fV = FV(2696),
+       KV = FV(1897),
+       yV = FV(4254),
+       IV = FV(2605),
+       dV = FV(10189),
+ ... (373 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L8` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L396-L397) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L8)

```diff
-       h: () => TI,
+       i: () => MV,
+       j: () => KV,
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L12-L15` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L402-L403) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L12-L15)

```diff
-       s: () => HI,
-       w: () => BI,
-       y: () => cI,
-       z: () => KI
+       r: () => RV,
+       t: () => fV
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L405-L406) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L17-L18)

```diff
-     var AI = eI(441),
-       XI = eI(7023);
+     var kV = FV(169),
+       iV = FV(7227);
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L428) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L40)

```diff
-             colour: II.teams && null !== eI.team && null !== (fI = (0, AI.jb)(eI.team)) && void 0 !== fI ? fI : null
+             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L431) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L43)

```diff
-         GI = null !== (eI = SI.find((II => II.isLocal))) && void 0 !== eI ? eI : null,
+         IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L436) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L48)

```diff
-             const II = null !== (eI = AI.team) && void 0 !== eI ? eI : "";
+             const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L483) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L95)

```diff
-       return !0 === II.left ? II.index + 1 : null !== (LI = II.place) && void 0 !== LI ? LI : II.index + 1
+       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L494) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L106)

```diff
-       return aI ? Object.entries((0, XI.q)(aI)) : null !== (AI = II.cosmetics) && void 0 !== AI ? AI : []
+       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L508) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L120)

```diff
-           return 0 !== (null !== (eI = LI.stats[II.key]) && void 0 !== eI ? eI : 0)
+           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L524) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L136)

```diff
-   9924: (II, LI, eI) => {
+   10196: (VV, GV, FV) => {
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L138` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L526-L527) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L138)

```diff
-       c: () => KI
+       d: () => yV,
+       e: () => IV
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L140-L145` → after: `L529-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L529-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L529-L549) · [Before (L140-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L140-L145)

```diff
-     var AI = eI(7708);
-     const XI = 3,
-       aI = fI((0, AI.d)("#35436e"));
- 
-     function KI(II) {
-       const LI = (0, AI.d)(II);
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
+ 
+     function yV(VV) {
+       return dV(VV, iV, lV)
+     }
+ 
+     function IV(VV) {
+       return dV(VV, fV, KV)
+     }
+ 
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L167` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L566) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L167)

```diff
-   10004: (II, LI, eI) => {
+   10221: (VV, GV, FV) => {
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L169-L170` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L568-L569) · [Before (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L169-L170)

```diff
-       h: () => fI,
-       e: () => GI
+       d: () => fV,
+       g: () => lV
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L172-L224` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L571-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L571-L587) · [Before (L172-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L172-L224)

```diff
-     var AI = eI(7421),
-       XI = eI(1438),
-       aI = eI(1853),
-       KI = eI(6855),
-       SI = eI(1336);
- 
-     function fI(II) {
-       let {
-         title: LI,
-         owner: eI,
-         goBack: fI,
-         children: GI
-       } = II;
-       const {
-         t: uI
-       } = (0, XI.C)();
- ... (37 more removed lines; see GitHub link above)
+     var kV = FV(10210);
+     let iV = {
+       open: async () => {
+         throw new Error(kV.b.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function lV(VV) {
+       iV = VV
+     }
+ 
+     function fV() {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L227` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L590) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L227)

```diff
-   10020: (II, LI, eI) => {
+   10210: (VV, GV, FV) => {
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L564` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L597) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L564)

```diff
-     var AI = eI(29);
+     var kV = FV(27);
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L683` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L716) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L683)

```diff
-       AI.i.zy("hideBottomMessage", II.text)
+       kV.i.wX("hideBottomMessage", VV.text)
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L689` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L721-L722) · [Before (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L688-L689)

```diff
-       const eI = null !== (LI = II.timeoutMs) && void 0 !== LI ? LI : "Error" === II.type ? XI : aI;
-       AI.i.zy("showBottomMessage", {
+       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
+       kV.i.wX("showBottomMessage", {
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/126.js#L729-L731) · [Before (L696-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/126.js#L696-L698)

```diff
-   7708: (II, LI, eI) => {
-     function AI(II) {
-       return `#${[0,1,2].map((LI=>Math.round(Math.min(255,Math.max(0,II[LI]))).toString(16).padStart(2,"0"))).join("")}`
+   7907: (VV, GV, FV) => {
+     function kV(VV) {
+       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   7726: (II, LI, eI) => {
+   10189: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L6-L15) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L6-L7)

```diff
-       b: () => MI,
-       e: () => OI
+       c: () => XV,
+       e: () => eV,
+       i: () => MV,
+       j: () => KV,
+       l: () => IV,
+       m: () => dV,
+       o: () => LV,
+       q: () => gV,
+       r: () => RV,
+       t: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9-L28` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L17-L19) · [Before (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L9-L28)

```diff
-     var AI = eI(7730),
-       XI = eI(435);
-     const aI = 120,
-       KI = 260,
-       SI = 1.15,
-       fI = 1.2,
-       GI = 2,
-       uI = 1.08,
-       yI = .8,
-       TI = .95,
-       HI = 8,
-       vI = "[\"')\\]\u300d\u300f\uff09]*",
-       cI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vI}$`),
-       JI = new RegExp(`[?\uff1f]${vI}$`),
-       BI = new RegExp(`[!\uff01]${vI}$`),
-       hI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(169),
+       iV = FV(7227);
+     const lV = 4;
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L31-L33` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L22) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L31-L33)

```diff
-       let LI = 2166136261;
-       for (let eI = 0; eI < II.length; eI++) LI ^= II.charCodeAt(eI), LI = Math.imul(LI, 16777619);
-       return (LI >>> 0) / 4294967295 * 2 - 1
+       return Math.min(VV.winners.length, lV)
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L25) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L36)

```diff
-     function mI(II) {
+     function KV(VV, GV) {
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L38-L46` → after: `L27-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L27-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L27-L85) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L38-L46)

```diff
-       if (zI.test(II)) return 1;
-       const eI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         AI = eI.replace(/[^0-9]/g, "");
-       if (AI.length > 0 && !/\p{L}/u.test(eI)) return Math.min(AI.length, 4);
-       const XI = null !== (LI = eI.match(CI)) && void 0 !== LI ? LI : [];
-       if (0 === XI.length) {
-         var aI, KI;
-         const II = null !== (aI = null === (KI = eI.match(/\p{L}/gu)) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0;
-         return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), HI)
+       let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const lV = new Set(VV.winnerIndices),
+         fV = new Set(VV.svpIndices),
+         KV = VV.players.map(((FV, KV) => {
+           var yV;
+           return {
+             ...FV,
+             index: KV,
+             isLocal: null !== GV && FV.id === GV,
+             isViewer: null !== iV && iV !== GV && FV.id === iV,
+             won: lV.has(KV),
+             isMvp: VV.mvpIndex === KV,
+             isSvp: fV.has(KV),
+             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
+           }
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L54` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L90) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L54)

```diff
-       return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return VV.players.some((VV => null !== VV.place))
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L58-L59` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L94-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L94-L106) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L58-L59)

```diff
-       const LI = II.replace(/[^\p{L}]/gu, "");
-       return LI.length >= 2 && LI === LI.toUpperCase() && LI !== LI.toLowerCase()
+       var GV;
+       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
+     }
+     const XV = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
+ 
+     function MV(VV, GV) {
+       var FV, kV;
+       const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
+       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L64-L155` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L111-L112) · [Before (L64-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L64-L155)

```diff
-       const HI = LI && (0, AI.n)(LI),
-         vI = null !== (eI = null === HI || void 0 === HI ? void 0 : HI.syllableMs) && void 0 !== eI ? eI : AI.d,
-         pI = function(II) {
-           const LI = [];
-           for (const AI of (0, XI.Oc)(II))
-             if ("string" === typeof AI)
-               for (const II of AI.split(/(\s+)/)) {
-                 if ("" === II) continue;
-                 if (/^\s+$/.test(II)) {
-                   LI.push({
-                     kind: "space",
-                     text: II
-                   });
-                   continue
-                 }
-                 if (!zI.test(II)) {
- ... (76 more removed lines; see GitHub link above)
+       const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
+       return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L161-L164` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L115-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L115-L122) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L161-L164)

```diff
-     function DI(II) {
-       if ("string" === typeof II) return II;
-       const LI = lI.i.get().getCurrentLanguageCode();
-       return (0, FI.u)(LI, II.translationKey, (0, FI.s)(II.params, nI.c.shown))
+     function jV(VV, GV) {
+       return VV.advanced.map((VV => ({
+         ...VV,
+         columns: VV.columns.filter((VV => GV.some((GV => {
+           var FV;
+           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
+         }))))
+       }))).filter((VV => VV.columns.length > 0))
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L168-L173` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L126-L128) · [Before (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L168-L173)

```diff
-       const LI = void 0 === II.voice ? null : (0, AI.o)(II.voice),
-         eI = LI && (0, AI.n)(LI);
-       return {
-         plan: WI(DI(II.line), eI),
-         synth: eI
-       }
+       var GV;
+       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
+       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L177-L183` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L133) · [Before (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L177-L183)

```diff
-       const LI = [];
-       let eI = [];
-       for (const [XI, aI] of II.entries()) {
-         var AI;
-         "space" === aI.kind && (" " !== aI.text || "icon" !== (null === (AI = II[XI + 1]) || void 0 === AI ? void 0 : AI.kind)) ? (eI.length > 0 && LI.push(eI), LI.push([aI]), eI = []) : eI.push(aI)
-       }
-       return eI.length > 0 && LI.push(eI), LI
+       return "coop" !== VV.outcome
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L186` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L136) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L186)

```diff
-   65354: (II, LI, eI) => {
+   10196: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L188` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L138-L139) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L188)

```diff
-       c: () => hL
+       d: () => yV,
+       e: () => IV
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L190-L230` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L141-L145) · [Before (L190-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L190-L230)

```diff
-     var AI = eI(44132),
-       XI = eI(3831),
-       aI = eI(9639),
-       KI = eI(9539);
-     const SI = aI.l.map((II => {
-         const LI = (0, aI.i)(II.source, II.reach).map((II => KI.j[II].id)),
-           eI = "water" === II.family;
-         return Object.freeze({
-           name: II.kind,
-           family: II.family,
-           reach: II.reach,
-           stepTicks: eI ? 5 : 10,
-           slopeDistance: eI ? 4 : 2,
-           sourceId: KI.j[II.source].id,
-           fallingId: KI.j[(0, aI.f)(II.source)].id,
-           flowingIds: Object.freeze(LI),
- ... (25 more removed lines; see GitHub link above)
+     var kV = FV(7907);
+     const iV = "#35436e",
+       lV = 3,
+       fV = "#35436e",
+       KV = 4.5;
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L232-L233` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L147-L148) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L232-L233)

```diff
-     function yI(II, LI) {
-       return LI && "water" === II ? 2 : 0
+     function yV(VV) {
+       return dV(VV, iV, lV)
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L236-L249` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L151-L152) · [Before (L236-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L236-L249)

```diff
-     function TI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HI() + 1,
-         LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.e,
-         eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aI.c;
-       const AI = new Uint8Array(II);
-       for (const aI of SI) {
-         const KI = ("water" === aI.family ? 1 : 2) << 4,
-           SI = LI && "water" === aI.family ? 128 : 0,
-           GI = KI | SI | yI(aI.family, LI);
-         for (const LI of [aI.stillId, aI.sourceId]) LI < II && (AI[LI] = GI);
-         for (const LI of [aI.fallingId, ...aI.flowingIds]) LI < II && (AI[LI] = eI ? KI | SI | 64 | ("flowing" !== (XI = fI.get(LI)).state ? 0 : 2 + Math.round(12 * XI.distance / XI.kind.reach)) : GI)
-       }
-       var XI;
-       return AI
+     function IV(VV) {
+       return dV(VV, fV, KV)
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L299` → after: `L155-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L155-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L155-L165) · [Before (L252-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L252-L299)

```diff
-     function HI() {
-       let II = 0;
-       for (const LI of SI) II = Math.max(II, LI.stillId, LI.sourceId, LI.fallingId, ...LI.flowingIds);
-       return II
-     }
-     var vI = eI(65343),
-       cI = eI(45210);
-     class JI {
-       constructor() {
-         this.bounds = new Int32Array(6 * cI.h), this.next = new Float64Array(4 * cI.h), this.sent = new Float64Array(4 * cI.h), this.oN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       iy(II, LI, eI, AI, XI) {
-         this.midX = II + AI / 2, this.midY = LI + XI / 2, this.midZ = eI + AI / 2;
-         const aI = this.bounds;
-         for (let KI = 0; KI < aI.length; KI += 6) aI[KI] = aI[KI + 1] = aI[KI + 2] = 2147483647, aI[KI + 3] = aI[KI + 4] = aI[KI + 5] = -2147483648
-       }
- ... (32 more removed lines; see GitHub link above)
+     function dV(VV, GV, FV) {
+       const iV = XV((0, kV.d)(GV)),
+         lV = VV => {
+           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
+           var GV, kV
+         },
+         fV = (0, kV.d)(VV);
+       if (lV(fV)) return VV;
+       for (let KV = 5; KV < 100; KV += 5) {
+         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
+         if (lV(VV)) return (0, kV.f)(VV)
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L334` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L171-L175) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L334)

```diff
-       return Math.sqrt(2 * (II / 4 - zI) / 24)
+       const [GV, FV, kV] = VV.map((VV => {
+         const GV = VV / 255;
+         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * GV + .7152 * FV + .0722 * kV
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L338-L442` → after: `L190-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L190-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L190-L206) · [Before (L338-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L338-L442)

```diff
-       const LI = KI.j[II];
-       return 0 !== II && !LI.model && !LI.HT && !LI.transTex
-     }
-     const WI = [(0, vI.h)(0, ...dI), (0, vI.h)(.35, [228, 92, 24], [220, 84, 22]), (0, vI.h)(.85, [206, 70, 18], [198, 64, 16]), (0, vI.h)(1, [196, 62, 16], [188, 56, 14])],
-       FI = {
-         ...CI,
-         ramp: WI,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       lI = [0, 0, 0];
-     var nI = function(II) {
-       return II[II.Free = 0] = "Free", II[II.Hanging = 1] = "Hanging", II[II.Falling = 2] = "Falling", II
-     }(nI || {});
- 
- ... (89 more removed lines; see GitHub link above)
+       let {
+         title: GV,
+         owner: FV,
+         goBack: yV,
+         children: IV
+       } = VV;
+       const {
+         t: dV
+       } = (0, iV.D)();
+       return (0, fV.e)(yV), (0, KV.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, KV.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, KV.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L444-L628` → after: `L208-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L208-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L208-L225) · [Before (L444-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L444-L628)

```diff
-             uI = LI
-           } else uI = LI
-         }
-         return this.active++, !0
-       }
-       step(II, LI, eI) {
-         for (const AI of this.drips) {
-           if (AI.phase === nI.Free) continue;
-           if (AI.timer -= LI, AI.timer > 0) continue;
-           if (AI.phase === nI.Hanging) {
-             this.falls[AI.drop].emit(II, AI.at, eI) && (AI.phase = nI.Falling, AI.timer = AI.drop ? UI(AI.drop) + .05 : pI);
-             continue
-           }
-           const XI = this.at;
-           XI[0] = AI.at[0], XI[1] = AI.at[1] + zI - AI.drop / 4 + .03, XI[2] = AI.at[2], AI.speck && !this.land.emit(II, XI, eI) || (AI.phase = nI.Free, this.active--)
-         }
- ... (169 more removed lines; see GitHub link above)
+           })
+         }), (0, KV.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, KV.jsx)(lV.c, {
+             onClick: yV,
+             children: dV("general:back")
+           })
+         }), (0, KV.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, KV.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [GV, null !== FV && (0, KV.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: FV
+             })]
+           }), IV]
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L631-L632` → after: `L228-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L228-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L228-L235) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L631-L632)

```diff
-     function qI(II, LI, eI, AI) {
-       return (II - AI[0]) ** 2 + (LI - AI[1]) ** 2 + (eI - AI[2]) ** 2
+     function IV(VV) {
+       let {
+         children: GV
+       } = VV;
+       return (0, KV.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: GV
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L635-L636` → after: `L256-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L256-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L256-L288) · [Before (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L635-L636)

```diff
-     function tI(II, LI) {
-       II[0] = LI[0], II[1] = LI[1], II[2] = LI[2]
+     function LV(VV) {
+       let {
+         clips: GV,
+         saver: FV,
+         goTo: fV,
+         openFullList: yV
+       } = VV;
+       const {
+         t: IV
+       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
+       if (0 === LV.length) return null;
+       const eV = LV.length > iV.g && !dV;
+       return (0, MV.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, MV.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L639-L640` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L291-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L291-L295) · [Before (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L639-L640)

```diff
-     function gI(II, LI, eI, AI) {
-       II[0] = LI, II[1] = eI, II[2] = AI
+     function jV(VV) {
+       const {
+         removed: GV
+       } = (0, dV.n)();
+       return VV.filter((VV => !GV.has(VV.key)))
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L644-L645` → after: `L299-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L299-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L299-L380) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L644-L645)

```diff
-       let [LI, eI] = II;
-       return LI + Math.random() * (eI - LI)
+       let {
+         clips: GV,
+         saver: FV,
+         goTo: iV
+       } = VV;
+       const {
+         t: LV,
+         selectedLanguage: jV
+       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
+       return (0, MV.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: GV.map((VV => {
+           const GV = (0, XV.y)(VV.game);
+           return (0, MV.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, MV.jsxs)("button", {
+ ... (66 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L647-L708` → after: `L382-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L382-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L382-L405) · [Before (L647-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L647-L708)

```diff
-     const bI = 17,
-       kI = Math.ceil(4.25),
-       oI = 64,
-       IL = 6 - .3 * Math.SQRT2,
-       LL = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   10282: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => OV
+     });
+     FV(10176);
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(10242),
+       fV = FV(2645),
+       KV = FV(1422),
+       yV = FV(1565),
+       IV = FV(1897),
+       dV = FV(1988),
+       XV = FV(2043),
+       MV = FV(1979),
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L710-L711` → after: `L407-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L407-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L407-L492) · [Before (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L710-L711)

```diff
-     function GL(II, LI) {
-       return Math.ceil((LI * II.life[1] + 1) * II.count)
+     function OV() {
+       var VV;
+       const {
+         t: GV
+       } = (0, yV.D)(), FV = (0, XV.useNavigatePreserveSearch)(), OV = (0, iV.o)(), {
+         urlId: tV = ""
+       } = (0, iV.r)(), {
+         userContext: qV,
+         isUserContextUpdating: AV
+       } = (0, LV.e)(), [TV, cV] = (0, kV.useState)({
+         status: "loading"
+       }), [pV, aV] = (0, kV.useState)(0), BV = (0, lV.n)().version, mV = (0, kV.useRef)(null);
+       (0, kV.useEffect)((() => {
+         fV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), KV.f.close({
+ ... (70 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L713-L716` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L494-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L494-L509) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L713-L716)

```diff
-     const uL = GL(LL, 4),
-       yL = GL(eL, .5),
-       TL = GL(AL, .5),
-       HL = GL(XL, .6);
+   },
+   10203: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => jV,
+       h: () => LV,
+       i: () => MV,
+       m: () => dV,
+       p: () => XV
+     });
+     var kV = FV(10212),
+       iV = FV(453),
+       lV = FV(2019),
+       fV = FV(130),
+       KV = FV(1475),
+       yV = FV(10210);
+     const IV = "~potg";
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L718-L719` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L511-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L511-L512) · [Before (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L718-L719)

```diff
-     function vL(II, LI, eI, AI, XI, aI, KI) {
-       II.xs[LI] = eI, II.ys[LI] = AI, II.zs[LI] = XI, II.blockIds[LI] = aI, II.surfaceYs[LI] = KI
+     function dV(VV, GV) {
+       return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L723-L759` → after: `L516-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L516-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L516-L524) · [Before (L723-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L723-L759)

```diff
-       return {
-         xs: new Int32Array(oI),
-         ys: new Int32Array(oI),
-         zs: new Int32Array(oI),
-         blockIds: new Uint16Array(oI),
-         surfaceYs: new Float32Array(oI)
-       }
-     }
-     class JL {
-       constructor(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = II, this.sounds = LI, this.lava = new Uint8Array(65536), this.fluidColumn = TI(), this.embers = new vI.e(LL, uL, aL), this.pops = new vI.e(eL, yL, KL), this.popSmoke = new vI.e(AL, TL, SL), this.smoke = new vI.e(XL, HL, fL), this.drips = new OI(this.l … [truncated]
-         for (const eI of function(II) {
-             return SI.filter((LI => LI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
-           }("lava")) this.lava[eI] = 1;
-         this.eye = LI ? new ZI(II, this.lava) : null
- ... (21 more removed lines; see GitHub link above)
+       const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
+       return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
+         const GV = VV.indexOf(IV),
+           FV = GV < 0 ? VV : VV.slice(0, GV);
+         if (!(0, kV.i)(FV)) return null;
+         if (GV < 0) return {
+           key: FV,
+           start: {
+             from: "start"
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L761-L807` → after: `L526-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L526-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/127.js#L526-L532) · [Before (L761-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/127.js#L761-L807)

```diff
-         }
-         const aI = Math.min(LI, 250) / 1e3;
-         this.emit(II, aI, eI), XI && this.drips.update(II, aI, this.frame)
-       }
-       dispose(II) {
-         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(II)
-       }
-       reset(II) {
-         var LI, eI;
-         this.lights.clear(II), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (LI = this.eye) || void 0 === LI || LI … [truncated]
-       }
-       startSweep(II) {
-         var LI;
-         this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = II[0], this.ear[1] = II[1] + xI, this.ear[2] = II[2], this.feetY = II[1], this.band = 0, this.lights.iy(t … [truncated]
-       }
-       sweepBand(II) {
- ... (31 more removed lines; see GitHub link above)
+         };
+         const iV = VV.slice(GV + IV.length);
+         return "" === iV || iV.startsWith("~") ? {
+           key: FV,
+           start: {
+             from: "playOfTheGame",
+             followEntityId: kV.d.test(iV.slice(1)) ? iV.slice(1) : null
```
