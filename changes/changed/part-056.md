# Changed — Bundle Modifications Report (Part 056 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `56 / 210` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (479 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06)

#### 93. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1344` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1351) · [Before (L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1344)

```diff
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CE.b;
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bp.c;
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1358` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1365) · [Before (L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1358)

```diff
-           for (; this.unanswered.length > 0 && DD - this.unanswered[0].sentAtMs >= CE.b;) this.unanswered.shift();
+           for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= bp.c;) this.unanswered.shift();
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1393` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1400) · [Before (L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1393)

```diff
-         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + CE.b - performance.now()))
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + bp.c - performance.now()))
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1407` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1414) · [Before (L1407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1407)

```diff
-         return null !== (DD = this.held) && void 0 !== DD ? DD : null === (ED = this.sent) || void 0 === ED ? void 0 : ED.OC
+         return null !== (UU = this.held) && void 0 !== UU ? UU : null === (pU = this.sent) || void 0 === pU ? void 0 : pU.mM
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1411` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1418) · [Before (L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1411)

```diff
-         return null !== (DD = this.getLastPending()) && void 0 !== DD ? DD : this.confirmed
+         return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1428` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1435) · [Before (L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1428)

```diff
-           OC: DD,
+           mM: UU,
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1439` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1446) · [Before (L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1439)

```diff
-         this.closed = DD, this.Ou = ED, this.menu = aD, this.view = void 0, this.dismiss = () => {
+         this.closed = UU, this.Ov = pU, this.menu = aU, this.view = void 0, this.dismiss = () => {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1455` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1462) · [Before (L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1455)

```diff
-         this.view = DD, this.Ou(DD)
+         this.view = UU, this.Ov(UU)
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1477` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1484) · [Before (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1477)

```diff
-         }, this.OC = DD => {
+         }, this.mM = UU => {
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1505` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1512) · [Before (L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1505)

```diff
-             selected: mD ? cD : aD.selected,
+             selected: cU ? EU : aU.selected,
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1515-L1520` → after: `L1522-L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1522-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1522-L1527) · [Before (L1515-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1515-L1520)

```diff
-     var ME = aD(1911),
-       AE = aD(2012),
-       PE = aD(40103),
-       NE = aD(6974),
-       GE = aD(2729),
-       tE = aD(7696);
+     var Rp = aU(1932),
+       Fp = aU(2018),
+       Pp = aU(40373),
+       Ip = aU(7096),
+       Zp = aU(2716),
+       xp = aU(7812);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1530` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1537) · [Before (L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1530)

```diff
-         text: null !== (ED = (0, PE.displayNameOf)((0, NE.d)(aD))) && void 0 !== ED ? ED : aD
+         text: null !== (pU = (0, Pp.displayNameOf)((0, Ip.e)(aU))) && void 0 !== pU ? pU : aU
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1538` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1545) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1538)

```diff
-       return (0, wD.jsx)(jD.e, {
+       return (0, fU.jsx)(VU.d, {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1555-L1556` → after: `L1562-L1563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1562-L1563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1562-L1563) · [Before (L1555-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1555-L1556)

```diff
-       const sD = `${mD}Title`;
-       return (0, wD.jsx)(tE.c, {
+       const hU = `${cU}Title`;
+       return (0, fU.jsx)(xp.e, {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1573` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1580) · [Before (L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1573)

```diff
-             }), kD, (0, wD.jsx)(AE.l, {
+             }), XU, (0, fU.jsx)(Fp.f, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1630` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1637) · [Before (L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1630)

```diff
-           "--tile-columns": (kD = mD.Children.count(cD), kD <= 3 ? kD : Math.min(4, Math.ceil(kD / 2)))
+           "--tile-columns": (XU = cU.Children.count(EU), XU <= 3 ? XU : Math.min(4, Math.ceil(XU / 2)))
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1703` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1710) · [Before (L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1703)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1706` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1713) · [Before (L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1706)

```diff
-         children: [(0, wD.jsx)(ME.e, {
+         children: [(0, fU.jsx)(Rp.d, {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1717` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1724) · [Before (L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1717)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1745` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1752) · [Before (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1745)

```diff
-       } = (0, qD.H)(), mD = ED.selected, kD = ED.explosives[mD], [TD, vD, nD, sD, ID] = kD, uD = mD === ED.picked, yD = sD > ED.level;
+       } = (0, BU.J)(), cU = pU.selected, XU = pU.explosives[cU], [dU, HU, sU, hU, DU] = XU, vU = cU === pU.picked, AU = hU > pU.level;
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1750` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1757) · [Before (L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1750)

```diff
-         name: cD(`greenvilleGame:${vD}`),
+         name: EU(`greenvilleGame:${HU}`),
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1756` → after: `L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1763) · [Before (L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1756)

```diff
-           children: cD(`greenvilleGame:${nD}`)
+           children: EU(`greenvilleGame:${sU}`)
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1767` → after: `L1774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1774) · [Before (L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1767)

```diff
-           }), !uD && (0, wD.jsx)(AE.h, {
+           }), !vU && (0, fU.jsx)(Fp.c, {
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1770` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1777) · [Before (L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1770)

```diff
-               aD.OC(mD)
+               aU.mM(cU)
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1787` → after: `L1794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1794) · [Before (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1787)

```diff
-       const aD = (0, eD.i)(bE, ED.getView()),
+       const aU = (0, CU.e)(Wp, pU.getView()),
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1790` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1797) · [Before (L1790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1790)

```diff
-         } = (0, qD.H)();
+         } = (0, BU.J)();
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1804` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1811) · [Before (L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1804)

```diff
-           line: cD(`greenvilleGame:${aD.line}`)
+           line: EU(`greenvilleGame:${aU.line}`)
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1814` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1821) · [Before (L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1814)

```diff
-               name: cD(`greenvilleGame:${TD}`),
+               name: EU(`greenvilleGame:${dU}`),
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1834` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1841) · [Before (L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1834)

```diff
-                 children: cD(`greenvilleGame:${vD}`)
+                 children: EU(`greenvilleGame:${HU}`)
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1860` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1867) · [Before (L1860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1860)

```diff
-         }, this.OC = DD => {
+         }, this.mM = UU => {
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1892` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1899) · [Before (L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1892)

```diff
-             selected: TD ? null !== (ED = null !== kD && void 0 !== kD ? kD : mD[0]) && void 0 !== ED ? ED : null : cD.selected,
+             selected: dU ? null !== (pU = null !== XU && void 0 !== XU ? XU : cU[0]) && void 0 !== pU ? pU : null : EU.selected,
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1905` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1912) · [Before (L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1905)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1921` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1928) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1921)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1934` → after: `L1941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1941) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1934)

```diff
-           }), (0, wD.jsx)(AE.h, {
+           }), (0, fU.jsx)(Fp.c, {
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1937` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1944) · [Before (L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1937)

```diff
-               mD.OC(ED)
+               cU.mM(pU)
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1949` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1956) · [Before (L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1949)

```diff
-       const aD = (0, eD.i)(iE, ED.getView()),
+       const aU = (0, CU.e)(Jp, pU.getView()),
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1952` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1959) · [Before (L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1952)

```diff
-         } = (0, qD.H)(),
+         } = (0, BU.J)(),
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L1961` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1968) · [Before (L1961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L1961)

```diff
-           line: cD(mD ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${aD.line}`)
+           line: EU(cU ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${aU.line}`)
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2025-L2052` → after: `L2032-L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2032-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2032-L2044) · [Before (L2025-L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2025-L2052)

```diff
-       return "sell" === ED.action ? function(DD, ED) {
-         const aD = DD.sellLines.map((DD => {
-           const [aD, , cD] = DD;
-           return null !== ED && ED !== aD ? DD : [aD, 0, cD]
-         }));
-         return {
-           ...DD,
-           sellLines: aD
-         }
-       }(DD, ED.item) : "accept" === ED.action ? function(DD, ED) {
-         var aD;
-         const cD = DD.orders[ED];
-         return {
-           ...DD,
-           tracked: null !== (aD = DD.tracked) && void 0 !== aD ? aD : ED,
-           orders: DD.orders.map((DD => DD === cD ? {
- ... (12 more removed lines; see GitHub link above)
+       return "sell" === UU.action ? {
+         lumberAction: "sell",
+         lumberSellItem: UU.item,
+         greenvilleLumberRequestId: pU
+       } : {
+         lumberAction: UU.action,
+         lumberSlot: UU.slot,
+         greenvilleLumberRequestId: pU
+       }
+     }
+ 
+     function aa(UU, pU) {
+       return "sell" === pU.action ? ca(UU, pU.item) : "accept" === pU.action ? Ea(UU, pU.slot) : "track" === pU.action ? {
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2106-L2116` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2148) · [Before (L2106-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2106-L2116)

```diff
-           cD(function(DD, ED) {
-             return "sell" === DD.action ? {
-               lumberAction: "sell",
-               lumberSellItem: DD.item,
-               greenvilleLumberRequestId: ED
-             } : {
-               lumberAction: DD.action,
-               lumberSlot: DD.slot,
-               greenvilleLumberRequestId: ED
-             }
-           }(DD, ED))
+           EU(pa(UU, pU))
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2131-L2148` → after: `L2163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2163) · [Before (L2131-L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2131-L2148)

```diff
-             this.line = null !== (ED = function(DD, ED, aD) {
-               if ("deliver" === DD.action) {
-                 const [, cD] = ED[1][DD.slot];
-                 return aD[1][DD.slot][5] ? null : {
-                   kind: "delivered",
-                   titleKey: cD
-                 }
-               }
-               if ("sell" !== DD.action) return null;
-               let cD = 0;
-               return ED[3].forEach(((ED, mD) => {
-                 let [kD, TD] = ED;
-                 null !== DD.item && DD.item !== kD || (cD += Math.max(0, TD - aD[3][mD][1]))
-               })), cD > 0 ? {
-                 kind: "bought",
-                 count: cD
- ... (2 more removed lines; see GitHub link above)
+             this.line = null !== (pU = Xa(EU, this.board, UU)) && void 0 !== pU ? pU : this.line
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2189` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2204) · [Before (L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2189)

```diff
-     var Ea = aD(1883),
+     var ha = aU(1906),
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2201` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2216) · [Before (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2201)

```diff
-       return (0, wD.jsx)(Ea.d, {
+       return (0, fU.jsx)(ha.g, {
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2237` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2252) · [Before (L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2237)

```diff
-       } = (0, qD.H)(), kD = (0, aa.h)("itemInfo", (DD => DD[ED]));
+       } = (0, BU.J)(), XU = (0, Da.j)("itemInfo", (UU => UU[pU]));
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2266` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2281) · [Before (L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2266)

```diff
-             }), ` / ${aD.toLocaleString()}`]
+             }), ` / ${aU.toLocaleString()}`]
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2285` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2300) · [Before (L2285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2285)

```diff
-       const cD = (0, mE.i)(kE, vE());
+       const EU = (0, dp.h)(Hp, hp());
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2327` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2342) · [Before (L2327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2327)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2332` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2347) · [Before (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2332)

```diff
-         children: aD(`greenvilleGame:${va[ED]}`)
+         children: aU(`greenvilleGame:${Ka[pU]}`)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2377` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2392) · [Before (L2377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2377)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2400` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2415) · [Before (L2400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2400)

```diff
-       } = (0, qD.H)(), {
+       } = (0, BU.J)(), {
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2411` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2426) · [Before (L2411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2411)

```diff
-         children: [!vD && (0, wD.jsx)(AE.h, {
+         children: [!HU && (0, fU.jsx)(Fp.c, {
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2414` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2429) · [Before (L2414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2414)

```diff
-         }), vD && (0, wD.jsx)(AE.m, {
+         }), HU && (0, fU.jsx)(Fp.j, {
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2426` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2441) · [Before (L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2426)

```diff
-         }), vD && kD !== ED.tracked && (0, wD.jsx)(AE.Y, {
+         }), HU && XU !== pU.tracked && (0, fU.jsx)(Fp.V, {
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2442` → after: `L2457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2457) · [Before (L2442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2442)

```diff
-       } = (0, qD.H)(), mD = ED.orders[ED.selectedSlot], kD = na(mD, ED.tracked), TD = mD.accepted && mD.slot === ED.tracked;
+       } = (0, BU.J)(), cU = pU.orders[pU.selectedSlot], XU = Va(cU, pU.tracked), dU = cU.accepted && cU.slot === pU.tracked;
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2447` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2462) · [Before (L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2447)

```diff
-         name: cD(`greenvilleGame:${mD.titleKey}`),
+         name: EU(`greenvilleGame:${cU.titleKey}`),
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2483` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2498) · [Before (L2483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2483)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2494` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2509) · [Before (L2494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2494)

```diff
-               name: cD(`greenvilleGame:${DD.titleKey}`),
+               name: EU(`greenvilleGame:${UU.titleKey}`),
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2536-L2543` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2560) · [Before (L2536-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2536-L2543)

```diff
-       } = (0, qD.H)(), [mD, kD, TD] = ED.sellLines[ED.selectedWood], vD = function(DD, ED) {
-         let aD = 0,
-           cD = 0;
-         for (const mD of DD.orders)
-           if (mD.accepted)
-             for (const [DD, kD, TD] of mD.items) DD === ED && (aD += kD, cD = TD);
-         return Math.min(aD, cD)
-       }(ED, mD), nD = ED.sellLines.some((DD => {
+       } = (0, BU.J)(), [cU, XU, dU] = pU.sellLines[pU.selectedWood], HU = qa(pU, cU), sU = pU.sellLines.some((UU => {
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2594` → after: `L2611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2611) · [Before (L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2594)

```diff
-           children: [(0, wD.jsxs)(AE.m, {
+           children: [(0, fU.jsxs)(Fp.j, {
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2602` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2619) · [Before (L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2602)

```diff
-           }), (0, wD.jsx)(AE.h, {
+           }), (0, fU.jsx)(Fp.c, {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2620` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2637) · [Before (L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2620)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2662` → after: `L2690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2690) · [Before (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2662)

```diff
-       const aD = (0, eD.i)(OE, ED.getView()),
+       const aU = (0, CU.e)(da, pU.getView()),
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2665-L2675` → after: `L2693-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2693-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2693-L2694) · [Before (L2665-L2675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2665-L2675)

```diff
-         } = (0, qD.H)(),
-         mD = function(DD) {
-           const {
-             t: ED
-           } = (0, qD.H)();
-           return "delivered" === DD.kind ? ED("greenvilleGame:lumberTimbertoothThanks", {
-             order: ED(`greenvilleGame:${DD.titleKey}`)
-           }) : "bought" === DD.kind ? ED("greenvilleGame:lumberTimbertoothBought", {
-             count: DD.count
-           }) : ED("greenvilleGame:lumberBoardIntro")
-         }(aD.line);
+         } = (0, BU.J)(),
+         cU = Pa(aU.line);
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2736` → after: `L2755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2755) · [Before (L2736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2736)

```diff
-       (0, eD.i)(dE, null);
+       (0, CU.e)(Ha, null);
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2739-L2740` → after: `L2758-L2759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2758-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2758-L2759) · [Before (L2739-L2740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2739-L2740)

```diff
-       } = (0, qD.H)(), cD = ED.getTracker();
-       return null === cD ? null : (0, wD.jsxs)(cE.c, {
+       } = (0, BU.J)(), EU = pU.getTracker();
+       return null === EU ? null : (0, fU.jsxs)(Xp.e, {
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2746` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2765) · [Before (L2746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2746)

```diff
-           children: aD(`greenvilleGame:${cD.titleKey}`)
+           children: aU(`greenvilleGame:${EU.titleKey}`)
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2758` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2777) · [Before (L2758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2758)

```diff
-                 children: (0, wD.jsx)(jD.e, {
+                 children: (0, fU.jsx)(VU.d, {
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2843` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2862) · [Before (L2843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2843)

```diff
-       } = (0, qD.H)(), [, , mD, kD, TD] = ED;
+       } = (0, BU.J)(), [, , cU, XU, dU] = pU;
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2852` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2871) · [Before (L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2852)

```diff
-           children: [(0, wD.jsx)(ME.e, {
+           children: [(0, fU.jsx)(Rp.d, {
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2883` → after: `L2902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2902) · [Before (L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2883)

```diff
-       } = (0, qD.H)(), mD = ED.lines[ED.selected], [kD, TD, vD, nD, sD] = mD, ID = vD > ED.level, uD = ED.lines.some((DD => DD[3] > 0));
+       } = (0, BU.J)(), cU = pU.lines[pU.selected], [XU, dU, HU, sU, hU] = cU, DU = HU > pU.level, vU = pU.lines.some((UU => UU[3] > 0));
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2930` → after: `L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2949) · [Before (L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2930)

```diff
-           children: [(0, wD.jsxs)(AE.m, {
+           children: [(0, fU.jsxs)(Fp.j, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2938` → after: `L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2957) · [Before (L2938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2938)

```diff
-           }), (0, wD.jsx)(AE.h, {
+           }), (0, fU.jsx)(Fp.c, {
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2953` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2972) · [Before (L2953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2953)

```diff
-       const aD = (0, eD.i)(Wa, ED.getView()),
+       const aU = (0, CU.e)(xa, pU.getView()),
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L2956` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2975) · [Before (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L2956)

```diff
-         } = (0, qD.H)();
+         } = (0, BU.J)();
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3034` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3072) · [Before (L3034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3034)

```diff
-       return ED ? aD : aD - cD
+       return pU ? aU : aU - EU
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3047-L3076` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3085) · [Before (L3047-L3076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3047-L3076)

```diff
-       return "sell" === ED.action ? Xa(function(DD, ED, aD) {
-         const cD = DD => {
-           if (null !== ED && !ra(DD, ED)) return DD;
-           const [cD, mD, kD, TD, vD] = DD;
-           return [cD, mD, kD - Qa(DD, aD), aD ? 0 : TD, vD]
-         };
-         return {
-           ...DD,
-           sellLines: DD.sellLines.map(cD),
-           goldenLines: Ja(DD.goldenLines.map(cD))
-         }
-       }(DD, ED.kind, ED.all)) : "accept" === ED.action ? function(DD, ED) {
-         var aD;
-         const {
-           needs: cD
-         } = DD.orders[ED], mD = DD => {
- ... (14 more removed lines; see GitHub link above)
+       return "sell" === pU.action ? wa(ka(UU, pU.kind, pU.all)) : "accept" === pU.action ? ga(UU, pU.slot) : "track" === pU.action ? {
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3079-L3092` → after: `L3088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3088) · [Before (L3079-L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3079-L3092)

```diff
-       } : Xa(function(DD, ED) {
-         const {
-           needs: aD
-         } = DD.orders[ED], cD = DD => {
-           const [ED, cD, mD, kD, TD] = DD, vD = Ra(aD, DD);
-           return vD ? [ED, cD, mD - vD[2], kD - vD[2], TD] : DD
-         };
-         return {
-           ...DD,
-           sellLines: DD.sellLines.map(cD),
-           goldenLines: Ja(DD.goldenLines.map(cD)),
-           delivering: [...DD.delivering, ED]
-         }
-       }(DD, ED.slot))
+       } : wa(ma(UU, pU.slot))
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3196-L3213` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3256) · [Before (L3196-L3213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3196-L3213)

```diff
-           cD(function(DD, ED) {
-             return "sell" !== DD.action ? {
-               farmAction: DD.action,
-               farmSlot: DD.slot,
-               greenvilleFarmRequestId: ED
-             } : DD.all ? {
-               farmAction: "sellAll",
-               greenvilleFarmRequestId: ED
-             } : null === DD.kind ? {
-               farmAction: "sell",
-               farmSellItem: null,
-               greenvilleFarmRequestId: ED
-             } : {
-               farmAction: DD.kind.golden ? "sellGolden" : "sell",
-               farmSellItem: DD.kind.item,
-               greenvilleFarmRequestId: ED
- ... (2 more removed lines; see GitHub link above)
+           EU(ja(UU, pU))
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3229-L3243` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3272) · [Before (L3229-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3229-L3243)

```diff
-             this.line = null !== (ED = function(DD, ED, aD) {
-               const cD = aD[6] - ED[6];
-               if (cD <= 0) return null;
-               if ("deliver" === DD.action) return {
-                 kind: "delivered",
-                 nameKey: ED[1][DD.slot][1],
-                 gold: cD
-               };
-               const mD = oa(ED) - oa(aD);
-               return "sell" === DD.action && mD > 0 ? {
-                 kind: "sold",
-                 count: mD,
-                 gold: cD
-               } : null
-             }(cD, kD, DD)) && void 0 !== ED ? ED : this.line
+             this.line = null !== (pU = UE(EU, XU, UU)) && void 0 !== pU ? pU : this.line
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3303` → after: `L3332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3332) · [Before (L3303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3303)

```diff
-         const [mD, kD] = null !== (ED = null !== (aD = DD.goldenLines[0]) && void 0 !== aD ? aD : DD.sellLines.find((DD => {
+         const [cU, XU] = null !== (pU = null !== (aU = UU.goldenLines[0]) && void 0 !== aU ? aU : UU.sellLines.find((UU => {
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3306` → after: `L3335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3335) · [Before (L3306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3306)

```diff
-         }))) && void 0 !== ED ? ED : DD.sellLines[0];
+         }))) && void 0 !== pU ? pU : UU.sellLines[0];
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3320` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3349) · [Before (L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3320)

```diff
-       return (0, fa.b)(DD), (0, wD.jsx)("span", {
+       return (0, XE.c)(UU), (0, fU.jsx)("span", {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3349` → after: `L3378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3378) · [Before (L3349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3349)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3392` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3421) · [Before (L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3392)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3429` → after: `L3458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3458) · [Before (L3429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3429)

```diff
-           }, `${ED}|${aD}`)
+           }, `${pU}|${aU}`)
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3441` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3470) · [Before (L3441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3441)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3463` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3492) · [Before (L3463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3463)

```diff
-       } = (0, qD.H)(), mD = ED.orders[ED.selectedOrder], {
+       } = (0, BU.J)(), cU = pU.orders[pU.selectedOrder], {
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3501` → after: `L3530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3530) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3501)

```diff
-           children: [!nD && (0, wD.jsx)(AE.h, {
+           children: [!sU && (0, fU.jsx)(Fp.c, {
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3506` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3535) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3506)

```diff
-             children: [(0, wD.jsx)(ME.e, {
+             children: [(0, fU.jsx)(Rp.d, {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3509` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3538) · [Before (L3509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3509)

```diff
-           }), nD && !ID && (0, wD.jsx)(AE.Y, {
+           }), sU && !DU && (0, fU.jsx)(Fp.V, {
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3514` → after: `L3543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3543) · [Before (L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3514)

```diff
-           }), nD && (0, wD.jsx)(AE.m, {
+           }), sU && (0, fU.jsx)(Fp.j, {
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3538` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3567) · [Before (L3538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3538)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3609` → after: `L3638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3638) · [Before (L3609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3609)

```diff
-       } = (0, qD.H)(), mD = [...ED.sellLines, ...ED.goldenLines], kD = mD.some((DD => Qa(DD, !1) > 0)), TD = mD.some((DD => Qa(DD, !0) > 0));
+       } = (0, BU.J)(), cU = [...pU.sellLines, ...pU.goldenLines], XU = cU.some((UU => ea(UU, !1) > 0)), dU = cU.some((UU => ea(UU, !0) > 0));
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3617` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3646) · [Before (L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3617)

```diff
-           children: [(0, wD.jsx)(AE.h, {
+           children: [(0, fU.jsx)(Fp.c, {
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3621` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3650) · [Before (L3621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3621)

```diff
-           }), (0, wD.jsx)(AE.R, {
+           }), (0, fU.jsx)(Fp.K, {
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3637` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3666) · [Before (L3637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3637)

```diff
-       } = (0, qD.H)(), [mD, kD, TD, vD, nD] = ED, sD = null !== kD, ID = Qa(ED, !1);
+       } = (0, BU.J)(), [cU, XU, dU, HU, sU] = pU, hU = null !== XU, DU = ea(pU, !1);
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3685` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3714) · [Before (L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3685)

```diff
-           children: [ID > 0 && (0, wD.jsx)(AE.m, {
+           children: [DU > 0 && (0, fU.jsx)(Fp.j, {
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3711` → after: `L3740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3740) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3711)

```diff
-       } = (0, qD.H)(), kD = DD => {
+       } = (0, BU.J)(), XU = UU => {
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3722` → after: `L3751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3751) · [Before (L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3722)

```diff
-         }, `${ED}|${null!==mD}`)
+         }, `${pU}|${null!==cU}`)
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3748` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3794) · [Before (L3748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3748)

```diff
-       const aD = (0, eD.i)(La, ED.getView()),
+       const aU = (0, CU.e)(pE, pU.getView()),
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3751-L3763` → after: `L3797-L3798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3797-L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3797-L3798) · [Before (L3751-L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3751-L3763)

```diff
-         } = (0, qD.H)(),
-         mD = function(DD) {
-           const {
-             t: ED
-           } = (0, qD.H)();
-           return "delivered" === DD.kind ? ED("greenvilleGame:tillieDelivered", {
-             order: ED(DD.nameKey),
-             gold: DD.gold
-           }) : "sold" === DD.kind ? ED("greenvilleGame:tillieSold", {
-             count: DD.count,
-             gold: DD.gold
-           }) : ED("greenvilleGame:tillieGreet")
-         }(aD.line),
+         } = (0, BU.J)(),
+         cU = WE(aU.line),
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3766-L3768` → after: `L3801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3801) · [Before (L3766-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3766-L3768)

```diff
-       const TD = function(DD) {
-         return DD.orders.filter((DD => DD.accepted && DD.ready)).length
-       }(aD);
+       const dU = qE(aU);
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3813` → after: `L3846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3846) · [Before (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3813)

```diff
-     var nc = aD(66380);
+     var RE = aU(66800);
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3819` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3852) · [Before (L3819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3819)

```diff
-       (0, eD.i)(xa, null);
+       (0, CU.e)(aE, null);
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3822-L3823` → after: `L3855-L3856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3855-L3856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3855-L3856) · [Before (L3822-L3823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3822-L3823)

```diff
-       } = (0, qD.H)(), cD = ED.getTracker();
-       return null === cD ? null : (0, wD.jsxs)(cE.c, {
+       } = (0, BU.J)(), EU = pU.getTracker();
+       return null === EU ? null : (0, fU.jsxs)(Xp.e, {
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3842` → after: `L3875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3875) · [Before (L3842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3842)

```diff
-                 children: (0, wD.jsx)(jD.e, {
+                 children: (0, fU.jsx)(VU.d, {
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3848` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3881) · [Before (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3848)

```diff
-                 children: null === cD ? (0, nc.g)(aD, ED) : aD(cD)
+                 children: null === EU ? (0, RE.h)(aU, pU) : aU(EU)
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3853` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3886) · [Before (L3853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3853)

```diff
-             }, `${ED}|${cD}`)
+             }, `${pU}|${EU}`)
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3883` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3916) · [Before (L3883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3883)

```diff
-               restedEndsAt: kD > 0 ? ED + kD : 0,
+               restedEndsAt: XU > 0 ? pU + XU : 0,
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3960` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R3993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3993) · [Before (L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3960)

```diff
-         return null !== aD && Math.abs(aD - DD) < 500 ? aD : DD
+         return null !== aU && Math.abs(aU - UU) < 500 ? aU : UU
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L3984-L3991` → after: `L4017-L4024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4017-L4024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4017-L4024) · [Before (L3984-L3991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L3984-L3991)

```diff
-     var Cc = aD(7116),
-       Fc = aD(1450),
-       jc = aD(1170),
-       Vc = aD(7410),
-       ec = aD(1572),
-       bc = aD(879);
-     const Wc = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","sk … [truncated]
-       wc = bc.f.Sy,
+     var zE = aU(7209),
+       BE = aU(1473),
+       uE = aU(1199),
+       YE = aU(3955),
+       NE = aU(1639),
+       LE = aU(951);
+     const GE = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","sk … [truncated]
+       SE = LE.f.vA,
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4000-L4001` → after: `L4033-L4034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4033-L4034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4033-L4034) · [Before (L4000-L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4000-L4001)

```diff
-     const tc = Wc.f,
-       Kc = Object.fromEntries(Object.entries(Wc.d).map((DD => {
+     const JE = GE.g,
+       yE = Object.fromEntries(Object.entries(GE.e).map((UU => {
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4074` → after: `L4114-L4165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4114-L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4114-L4165) · [Before (L4074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4074)

```diff
-           return DD(`greenvilleGame:${ED}`)
+           return UU(`greenvilleGame:${pU}`)
+       }
+     }
+ 
+     function Uc(UU, pU, aU, EU, cU) {
+       if (EU) return {
+         key: "sewers",
+         name: UU("greenvilleGame:placeSewers"),
+         eyebrow: null
+       };
+       switch (pU.kind) {
+         case "hudTown":
+           return "city" !== pU.place ? {
+             key: pU.place,
+             name: UU(`greenvilleGame:${pU.place}`),
+             eyebrow: null
+ ... (36 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4083` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4174) · [Before (L4083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4083)

```diff
-       (0, eD.i)(Ic, null);
+       (0, CU.e)(PE, null);
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4085-L4100` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4176) · [Before (L4085-L4100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4085-L4100)

```diff
-       (0, Cc.v)(TD, ".RightElements"),
-       function(DD) {
-         const ED = (0, Vc.h)(FD.o),
-           aD = (0, jc.k)(Fc.o);
-         (0, mD.useLayoutEffect)((() => {
-           if (!DD || null === ED || !aD) return;
-           const cD = new ResizeObserver((() => {
-             DD.style.setProperty("--greenville-top-bar-below", `${Math.ceil(ED-DD.getBoundingClientRect().top)}px`)
-           }));
-           return cD.observe(DD, {
-             box: "border-box"
-           }), () => {
-             cD.disconnect(), DD.style.removeProperty("--greenville-top-bar-below")
-           }
-         }), [DD, ED, aD])
-       }(cD);
+       (0, zE.u)(dU, ".RightElements"), ac(EU);
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4102-L4103` → after: `L4178-L4179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4178-L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4178-L4179) · [Before (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4102-L4103)

```diff
-         sD = "hudTown" === (null === nD || void 0 === nD ? void 0 : nD.kind) ? nD : null;
-       return (0, wD.jsx)(FD.e, {
+         hU = "hudTown" === (null === sU || void 0 === sU ? void 0 : sU.kind) ? sU : null;
+       return (0, fU.jsx)(KU.d, {
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4117` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4193) · [Before (L4117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4117)

```diff
-             }), "hudSpleef" === (null === nD || void 0 === nD ? void 0 : nD.kind) && (0, wD.jsx)(cE.c, {
+             }), "hudSpleef" === (null === sU || void 0 === sU ? void 0 : sU.kind) && (0, fU.jsx)(Xp.e, {
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4139` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4231) · [Before (L4139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4139)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4151` → after: `L4243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4243) · [Before (L4151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4151)

```diff
-               children: (0, EE.f)(cD)
+               children: (0, Ep.g)(EU)
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4164-L4165` → after: `L4256-L4257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4256-L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4256-L4257) · [Before (L4164-L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4164-L4165)

```diff
-       } = (0, qD.H)();
-       return (0, wD.jsxs)(cE.c, {
+       } = (0, BU.J)();
+       return (0, fU.jsxs)(Xp.e, {
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4176` → after: `L4268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4268) · [Before (L4176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4176)

```diff
-               kD = aD(`greenvilleGame:${DD}`);
+               XU = aU(`greenvilleGame:${UU}`);
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4188` → after: `L4280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4280) · [Before (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4188)

```diff
-                 children: (0, wD.jsx)(jD.e, {
+                 children: (0, fU.jsx)(VU.d, {
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4218` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4310) · [Before (L4218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4218)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4220` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4312) · [Before (L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4220)

```diff
-         children: [ED.length > 0 && (0, wD.jsx)(cE.c, {
+         children: [pU.length > 0 && (0, fU.jsx)(Xp.e, {
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4242` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4334) · [Before (L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4242)

```diff
-                   children: [(0, EE.f)(aD), null !== mD && `/${(0,EE.f)(mD)}`]
+                   children: [(0, Ep.g)(aU), null !== cU && `/${(0,Ep.g)(cU)}`]
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4247` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4339) · [Before (L4247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4247)

```diff
-         }), null !== aD && (0, wD.jsxs)(cE.c, {
+         }), null !== aU && (0, fU.jsxs)(Xp.e, {
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4259` → after: `L4351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4351) · [Before (L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4259)

```diff
-               children: (0, wD.jsx)(jD.e, {
+               children: (0, fU.jsx)(VU.d, {
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4287-L4288` → after: `L4379-L4380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4379-L4380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4379-L4380) · [Before (L4287-L4288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4287-L4288)

```diff
-       } = (0, qD.H)(), mD = (0, aa.j)("hiddenPlayerNames");
-       return (0, wD.jsxs)(cE.c, {
+       } = (0, BU.J)(), cU = (0, Da.l)("hiddenPlayerNames");
+       return (0, fU.jsxs)(Xp.e, {
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4294` → after: `L4386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4386) · [Before (L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4294)

```diff
-           children: [(0, wD.jsx)(ME.e, {
+           children: [(0, fU.jsx)(Rp.d, {
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4313` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4405) · [Before (L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4313)

```diff
-                 children: (0, ec.f)(kD, mD)
+                 children: (0, NE.d)(XU, cU)
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4323` → after: `L4415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4415) · [Before (L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4323)

```diff
-             }, `${ED}|${kD}`)
+             }, `${pU}|${XU}`)
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4333` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4425) · [Before (L4333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4333)

```diff
-           this.dispose(), this.heldAfterToken = null !== (ED = null === (aD = this.reveals[0]) || void 0 === aD ? void 0 : aD.token) && void 0 !== ED ? ED : this.token, this.holdTimer = window.setTimeout((() => {
+           this.dispose(), this.heldAfterToken = null !== (pU = null === (aU = this.reveals[0]) || void 0 === aU ? void 0 : aU.token) && void 0 !== pU ? pU : this.token, this.holdTimer = window.setTimeout((() => {
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4403` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4495) · [Before (L4403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4403)

```diff
-       (0, eD.i)(xc, null);
+       (0, CU.e)(Hc, null);
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4418` → after: `L4510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4510) · [Before (L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4418)

```diff
-       } = (0, qD.H)(), kD = (0, mD.useRef)(null), TD = "levelUp" === ED.kind ? ED.unlocks : [], vD = 0 === TD.length ? 2600 : 4200;
+       } = (0, BU.J)(), XU = (0, cU.useRef)(null), dU = "levelUp" === pU.kind ? pU.unlocks : [], HU = 0 === dU.length ? 2600 : 4200;
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4421` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4513) · [Before (L4421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4421)

```diff
-         DD && kD.current.style.setProperty("--top-bar-bottom", `${DD.getBoundingClientRect().bottom}px`)
+         UU && XU.current.style.setProperty("--top-bar-bottom", `${UU.getBoundingClientRect().bottom}px`)
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4438` → after: `L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4530) · [Before (L4438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4438)

```diff
-           "--reveal-ms": `${vD}ms`,
+           "--reveal-ms": `${HU}ms`,
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4460` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4552) · [Before (L4460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4460)

```diff
-                 children: (0, wD.jsx)(jD.e, {
+                 children: (0, fU.jsx)(VU.d, {
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4464` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4556) · [Before (L4464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4464)

```diff
-               }, `${DD.level}|${DD.nameKey}`)))
+               }, `${UU.level}|${UU.nameKey}`)))
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4474` → after: `L4566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4566) · [Before (L4474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4474)

```diff
-               gold: (0, EE.f)(ED.gold)
+               gold: (0, Ep.g)(pU.gold)
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4491` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4583) · [Before (L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4491)

```diff
-       } = (0, qD.H)(), kD = mD(`greenvilleGame:${ED}`);
+       } = (0, BU.J)(), XU = cU(`greenvilleGame:${pU}`);
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4505` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4597) · [Before (L4505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4505)

```diff
-             }, `${DD.level}|${DD.nameKey}`)))
+             }, `${UU.level}|${UU.nameKey}`)))
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4527` → after: `L4619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4619) · [Before (L4527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4527)

```diff
-           key: `${ED}|${aD}|${cD}|${mD}|${kD}`,
+           key: `${pU}|${aU}|${EU}|${cU}|${XU}`,
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4537` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4629) · [Before (L4537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4537)

```diff
-       return ED > 0 ? DD + ED : 0
+       return pU > 0 ? UU + pU : 0
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4541` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4633) · [Before (L4541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4541)

```diff
-         this.Ou = DD, this.view = null
+         this.Ov = UU, this.view = null
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4595` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4687) · [Before (L4595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4595)

```diff
-         this.Ou(this.view)
+         this.Ov(this.view)
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4598` → after: `L4690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4690) · [Before (L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4598)

```diff
-     var dc = aD(43139);
+     var rc = aU(43388);
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4616` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4708) · [Before (L4616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4616)

```diff
-       (0, eD.i)(pc, null);
+       (0, CU.e)(Kc, null);
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4618` → after: `L4710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4710) · [Before (L4618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4618)

```diff
-       return "marketDeliver" !== (null === cD || void 0 === cD ? void 0 : cD.kind) ? null : (0, wD.jsx)(FD.e, {
+       return "marketDeliver" !== (null === EU || void 0 === EU ? void 0 : EU.kind) ? null : (0, fU.jsx)(KU.d, {
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4634` → after: `L4726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4726) · [Before (L4634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4634)

```diff
-       } = (0, qD.H)(), kD = (0, dc.i)(ED), TD = (0, mD.useRef)(null), vD = (0, mD.useRef)(null), nD = (0, mD.useRef)({
+       } = (0, BU.J)(), XU = (0, rc.g)(pU), dU = (0, cU.useRef)(null), HU = (0, cU.useRef)(null), sU = (0, cU.useRef)({
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4648` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4740) · [Before (L4648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4648)

```diff
-             token: (null !== (aD = null === ED || void 0 === ED ? void 0 : ED.token) && void 0 !== aD ? aD : 0) + 1
+             token: (null !== (aU = null === pU || void 0 === pU ? void 0 : pU.token) && void 0 !== aU ? aU : 0) + 1
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4650` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4742) · [Before (L4650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4650)

```diff
-         })), (0, ID.e)() || (null === (cD = vD.current) || void 0 === cD || cD.cancel(), vD.current = TD.current.animate(Dm, {
+         })), (0, DU.b)() || (null === (EU = HU.current) || void 0 === EU || EU.cancel(), HU.current = dU.current.animate(Tc, {
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4665` → after: `L4757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4757) · [Before (L4665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4665)

```diff
-           children: (0, dc.b)(kD)
+           children: (0, rc.c)(XU)
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4683` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4775) · [Before (L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4683)

```diff
-       (0, eD.i)(pc, null);
+       (0, CU.e)(Kc, null);
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4685` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4777) · [Before (L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4685)

```diff
-       return cD ? (0, wD.jsxs)(cE.c, {
+       return EU ? (0, fU.jsxs)(Xp.e, {
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4703` → after: `L4795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4795) · [Before (L4703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4703)

```diff
-       } = (0, qD.H)(), cD = "marketPick" === ED.kind && ED.goods.every((DD => {
+       } = (0, BU.J)(), EU = "marketPick" === pU.kind && pU.goods.every((UU => {
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4722` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4814) · [Before (L4722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4722)

```diff
-                 children: (0, wD.jsx)(jD.e, {
+                 children: (0, fU.jsx)(VU.d, {
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4728` → after: `L4820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4820) · [Before (L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4728)

```diff
-                 children: (0, nc.g)(aD, ED)
+                 children: (0, RE.h)(aU, pU)
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4753` → after: `L4845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4845) · [Before (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4753)

```diff
-       } = (0, qD.H)(), mD = (0, dc.i)(ED), kD = (0, dc.i)(aD);
+       } = (0, BU.J)(), cU = (0, rc.g)(pU), XU = (0, rc.g)(aU);
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4773` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4865) · [Before (L4773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4773)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4806` → after: `L4898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4898) · [Before (L4806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4806)

```diff
-               children: (0, wD.jsx)(jD.e, {
+               children: (0, fU.jsx)(VU.d, {
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4812` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4904) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4812)

```diff
-               children: (0, EE.f)(ED.gold)
+               children: (0, Ep.g)(pU.gold)
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4822` → after: `L4914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4914) · [Before (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4822)

```diff
-     var nm = aD(66229);
+     var Pc = aU(66608);
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4858` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4950) · [Before (L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4858)

```diff
-           ED ? (0, nm.c)(cD, mD, sD, nD, .06) : (0, nm.h)(cD, mD, sD, nD)
+           pU ? (0, Pc.d)(EU, cU, hU, sU, .06) : (0, Pc.f)(EU, cU, hU, sU)
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4888` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4980) · [Before (L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4888)

```diff
-       (0, eD.i)(pc, null);
+       (0, CU.e)(Kc, null);
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4904` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4996) · [Before (L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4904)

```diff
-             }))) || void 0 === cD ? void 0 : cD[1]) && void 0 !== ED ? ED : null,
+             }))) || void 0 === EU ? void 0 : EU[1]) && void 0 !== pU ? pU : null,
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4927` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5019) · [Before (L4927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4927)

```diff
-           children: (0, wD.jsx)(jD.e, {
+           children: (0, fU.jsx)(VU.d, {
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4934` → after: `L5026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5026) · [Before (L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4934)

```diff
-         }), null === aD && (0, wD.jsx)(ME.e, {
+         }), null === aU && (0, fU.jsx)(Rp.d, {
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4954` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5046) · [Before (L4954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4954)

```diff
-         children: ["house" === aD && (0, wD.jsx)(em, {}), (0, wD.jsx)(cE.c, {
+         children: ["house" === aU && (0, fU.jsx)(Gc, {}), (0, fU.jsx)(Xp.e, {
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4973` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5065) · [Before (L4973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4973)

```diff
-       return (0, fa.b)(DD), (0, wD.jsx)("span", {
+       return (0, XE.c)(UU), (0, fU.jsx)("span", {
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4984` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5076) · [Before (L4984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4984)

```diff
-         this.market = DD, this.waypoints = new sD.c(bm, "greenvilleGame:marketDistance")
+         this.market = UU, this.waypoints = new hU.e(Sc, "greenvilleGame:marketDistance")
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5021-L5022` → after: `L5113-L5114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5113-L5114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5113-L5114) · [Before (L5021-L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5021-L5022)

```diff
-     var Pm = aD(66658),
-       Nm = aD(66670);
+     var tc = aU(67100),
+       Jc = aU(67115);
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5035` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5127) · [Before (L5035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5035)

```diff
-         return void 0 === kD && (console.warn(`Greenville street "${ED}" has no suffix abbreviation`), kD = mD), {
+         return void 0 === XU && (console.warn(`Greenville street "${pU}" has no suffix abbreviation`), XU = cU), {
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5078-L5183` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5279) · [Before (L5078-L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5078-L5183)

```diff
-       return function(DD, ED, aD) {
-         const {
-           eastWest: cD,
-           northSouth: mD
-         } = Km;
-         switch (DD.kind) {
-           case "outside":
-             return Hm;
-           case "street": {
-             const ED = DD.segment * Pc + Ac,
-               aD = DD.line * Pc;
-             return {
-               kind: "street",
-               box: "eastWest" === DD.axis ? rm(ED, aD, Pc - Ac, Ac) : rm(aD, ED, Ac, Pc - Ac),
-               street: Km[DD.axis][DD.line],
-               block: 100 * (DD.segment + 1)
- ... (90 more removed lines; see GitHub link above)
+       return pX(mc(UU, pU), aU, EU)
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5191` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5287) · [Before (L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5191)

```diff
-           return `junction|${DD.along.name}|${DD.cross.name}`;
+           return `junction|${UU.along.name}|${UU.cross.name}`;
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5194` → after: `L5290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5290) · [Before (L5194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5194)

```diff
-           return `${DD.kind}|${DD.number}|${DD.street.name}`;
+           return `${UU.kind}|${UU.number}|${UU.street.name}`;
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5196` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5292) · [Before (L5196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5196)

```diff
-           return `street|${DD.block}|${DD.street.name}`
+           return `street|${UU.block}|${UU.street.name}`
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5199` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5295) · [Before (L5199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5199)

```diff
-     const Rm = bc.f.Sy,
+     const cX = LE.f.vA,
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5203-L5204` → after: `L5299-L5300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5299-L5300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5299-L5300) · [Before (L5203-L5204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5203-L5204)

```diff
-         jE: -2 * Rm,
-         VE: 4 * Rm
+         xc: -2 * cX,
+         zc: 4 * cX
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5210-L5211` → after: `L5306-L5307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5306-L5307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5306-L5307) · [Before (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5210-L5211)

```diff
-         jE: 0,
-         VE: 5 * Rm
+         xc: 0,
+         zc: 5 * cX
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5214-L5219` → after: `L5310-L5315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5310-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5310-L5315) · [Before (L5214-L5219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5214-L5219)

```diff
-     var im = aD(66684),
-       zm = aD(66661),
-       fm = aD(44052),
-       lm = aD(44046),
-       hm = aD(905);
-     const Ym = bc.f.Sy;
+     var hX = aU(67125),
+       DX = aU(67108),
+       vX = aU(44283),
+       AX = aU(44279),
+       nX = aU(979);
+     const MX = LE.f.vA;
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5222` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5318) · [Before (L5222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5222)

```diff
-         this.api = DD, this.map = ED, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Ym, Ym), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this. … [truncated]
+         this.api = UU, this.map = pU, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(MX, MX), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this. … [truncated]
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5245-L5246` → after: `L5341-L5342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5341-L5342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5341-L5342) · [Before (L5245-L5246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5245-L5246)

```diff
-           jE: kD,
-           VE: TD
+           xc: XU,
+           zc: dU
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5254` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5350) · [Before (L5254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5254)

```diff
-         }))), this.heights = new Int32Array(mD * mD).fill(fm.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8 … [truncated]
+         }))), this.heights = new Int32Array(cU * cU).fill(vX.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8 … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5284` → after: `L5380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5380) · [Before (L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5284)

```diff
-         null !== this.timer && clearTimeout(this.timer), null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.host = null, this.ZC = !0, null === (ED = this.baked) || void 0 === ED || ED.close(), this.baked = null
+         null !== this.timer && clearTimeout(this.timer), null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.host = null, this.gM = !0, null === (pU = this.baked) || void 0 === pU || pU.close(), this.baked = null
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5289` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5385) · [Before (L5289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5289)

```diff
-           if (!DD.ok) throw new Error(`HTTP ${DD.status}`);
+           if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5293` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5389) · [Before (L5293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5293)

```diff
-           if (this.ZC) return void ED.close();
+           if (this.gM) return void pU.close();
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5301` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5397) · [Before (L5301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5301)

```diff
-           this.timer = null, this.cancelIdle = (0, hm.f)(this.pass, {
+           this.timer = null, this.cancelIdle = (0, nX.i)(this.pass, {
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5313` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5409) · [Before (L5313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5313)

```diff
-           const ED = null !== (kD = this.api.getChunkVersion(aD, this.lowestLayer + TD, cD)) && void 0 !== kD ? kD : 0;
+           const pU = null !== (XU = this.api.getChunkVersion(aU, this.lowestLayer + dU, EU)) && void 0 !== XU ? XU : 0;
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5332` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5428) · [Before (L5332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5332)

```diff
-             sD = 0 === this.ids[kD] ? fm.f : this.tops[kD];
+             hU = 0 === this.ids[XU] ? vX.g : this.tops[XU];
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5341-L5342` → after: `L5437-L5438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5437-L5438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5437-L5438) · [Before (L5341-L5342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5341-L5342)

```diff
-           jE: vD,
-           VE: nD
+           xc: HU,
+           zc: sU
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5348` → after: `L5444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5444) · [Before (L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5348)

```diff
-           this.heights[aD] = 0 === this.edgeIds[ID] ? fm.f : this.edgeTops[ID]
+           this.heights[aU] = 0 === this.edgeIds[DU] ? vX.g : this.edgeTops[DU]
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5355-L5356` → after: `L5451-L5452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5451-L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5451-L5452) · [Before (L5355-L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5355-L5356)

```diff
-           jE: TD,
-           VE: vD
+           xc: dU,
+           zc: HU
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5396` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5492) · [Before (L5396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5396)

```diff
-         this.onTerrainHost = DD, this.terrainHost = null, this.Py = null, this.worldResize = null, this.worldPx = {
+         this.onTerrainHost = UU, this.terrainHost = null, this.WA = null, this.worldResize = null, this.worldPx = {
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5405` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5501) · [Before (L5405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5405)

```diff
-           this.Py = DD, this.written = {
+           this.WA = UU, this.written = {
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5416` → after: `L5512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5512) · [Before (L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5416)

```diff
-           this.arrowTrack = DD, this.arrow = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".GreenvilleNavArrow")) && void 0 !== ED ? ED : null, this.written = {
+           this.arrowTrack = UU, this.arrow = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".GreenvilleNavArrow")) && void 0 !== pU ? pU : null, this.written = {
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5428` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5524) · [Before (L5428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5428)

```diff
-           Py: vD,
+           WA: HU,
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5442` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5538) · [Before (L5442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5442)

```diff
-         FD && (this.written.left = cD, this.written.top = mD, vD.style.transform = `translate(${100*cD}%, ${100*mD}%) scale(${kD})`, this.writeGoal(cD, mD, kD)), jD && (this.written.u = DD, this.written.v = ED, nD.style.transform = `translate(${100*DD}%, ${100*ED}%)`), (yD || uD  … [truncated]
+         KU && (this.written.left = EU, this.written.top = cU, HU.style.transform = `translate(${100*EU}%, ${100*cU}%) scale(${XU})`, this.writeGoal(EU, cU, XU)), VU && (this.written.u = UU, this.written.v = pU, sU.style.transform = `translate(${100*UU}%, ${100*pU}%)`), (AU || vU  … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5453` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5549) · [Before (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5453)

```diff
-         mD.style.transform = `translate(${100*(.5+kD*vD)}%, ${100*(.5+TD*vD)}%)`
+         cU.style.transform = `translate(${100*(.5+XU*HU)}%, ${100*(.5+dU*HU)}%)`
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5468` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5568) · [Before (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5468)

```diff
-         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = zm.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
+         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = DX.e, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5483-L5484` → after: `L5583-L5584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5583-L5584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5583-L5584) · [Before (L5483-L5484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5483-L5484)

```diff
-               chunkX: aD[0] - mD / bc.f.Sy,
-               chunkZ: aD[2] - mD / bc.f.Sy,
+               chunkX: aU[0] - cU / LE.f.vA,
+               chunkZ: aU[2] - cU / LE.f.vA,
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5540-L5546` → after: `L5640-L5641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5640-L5641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5640-L5641) · [Before (L5540-L5546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5540-L5546)

```diff
-           mD = this.map.area.origin / bc.f.Sy;
-         this.homeGate = cD ? function(DD, ED, aD) {
-           const cD = DD[0] * wc,
-             mD = DD[2] * wc,
-             kD = wc / 2 + .5;
-           return "north" === ED ? [cD + kD, mD - aD] : [cD + wc - kD, mD + wc + aD]
-         }([cD.chunkX + mD, 0, cD.chunkZ + mD], cD.facing, 1) : null, this.publishPlots(this.plots)
+           cU = this.map.area.origin / LE.f.vA;
+         this.homeGate = EU ? gE([EU.chunkX + cU, 0, EU.chunkZ + cU], EU.facing, 1) : null, this.publishPlots(this.plots)
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5558` → after: `L5653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5653) · [Before (L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5558)

```diff
-             face: null === DD[1] ? "npc" : `npc_${DD[1]}`,
+             face: null === UU[1] ? "npc" : `npc_${UU[1]}`,
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5565` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5660) · [Before (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5565)

```diff
-         DD !== this.fullMapOpen && (this.fullMapOpen = DD, this.fullMapZoom = zm.i, this.placeTerrain())
+         UU !== this.fullMapOpen && (this.fullMapOpen = UU, this.fullMapZoom = DX.e, this.placeTerrain())
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5591-L5593` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5686) · [Before (L5591-L5593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5591-L5593)

```diff
-           yD = function(DD, ED, aD, cD) {
-             return !DD || cD || "tile" === ED.kind && "quarry" === ED.district ? 1 : aD || "plot" !== ED.kind && "tile" !== ED.kind ? 0 : 1
-           }(this.map.city, this.address, aD, this.inSewers);
+           AU = qX(this.map.city, this.address, aU, this.inSewers);
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5618` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5711) · [Before (L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5618)

```diff
-         return (DD - this.map.area.origin) / bc.f.Sy
+         return (UU - this.map.area.origin) / LE.f.vA
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5621-L5622` → after: `L5714-L5715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5714-L5715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5714-L5715) · [Before (L5621-L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5621-L5622)

```diff
-     const ck = Nc / bc.f.Sy,
-       mk = `matrix(-1 0 0 1 ${ck} 0)`,
+     const RX = QE / LE.f.vA,
+       FX = `matrix(-1 0 0 1 ${RX} 0)`,
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5721` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5814) · [Before (L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5721)

```diff
-       (0, eD.i)(dm, null), (0, eD.i)(Om, null);
+       (0, CU.e)(TX, null), (0, CU.e)(rX, null);
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5735` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5828) · [Before (L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5735)

```diff
-         style: aD ? Fk : void 0,
+         style: aU ? GX : void 0,
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5743` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5836) · [Before (L5743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5743)

```diff
-               viewBox: `0 0 ${ck} ${ck}`,
+               viewBox: `0 0 ${RX} ${RX}`,
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5780` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5873) · [Before (L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5780)

```diff
-                 viewBox: `0 0 ${ck} ${ck}`,
+                 viewBox: `0 0 ${RX} ${RX}`,
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5811` → after: `L5904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5904) · [Before (L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5811)

```diff
-                   children: (0, wD.jsx)(jD.e, {
+                   children: (0, fU.jsx)(VU.d, {
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5837` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5930) · [Before (L5837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5837)

```diff
-               children: (0, wD.jsx)(ME.e, {
+               children: (0, fU.jsx)(Rp.d, {
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5847` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5940) · [Before (L5847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5847)

```diff
-             children: (0, wD.jsx)(ME.e, {
+             children: (0, fU.jsx)(Rp.d, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5889` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5982) · [Before (L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5889)

```diff
-       return (0, eD.i)(Dk, null), (0, wD.jsx)(wD.Fragment, {
+       return (0, CU.e)(fX, null), (0, fU.jsx)(fU.Fragment, {
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5893` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5986) · [Before (L5893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5893)

```diff
-           children: ["npc" === DD.kind && (0, wD.jsx)(im.e, {
+           children: ["npc" === UU.kind && (0, fU.jsx)(hX.c, {
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5895` → after: `L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R5988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5988) · [Before (L5895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5895)

```diff
-           }), "place" === DD.kind && (0, wD.jsx)(jD.e, {
+           }), "place" === UU.kind && (0, fU.jsx)(VU.d, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5913` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6006) · [Before (L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5913)

```diff
-         kD.current = ED.state, mD !== ED.state && (null === (DD = TD.current) || void 0 === DD || DD.cancel(), aD && !(0, ID.e)() && ("built" === ED.state ? TD.current = cD.current.animate(Tk, {
+         XU.current = pU.state, cU !== pU.state && (null === (UU = dU.current) || void 0 === UU || UU.cancel(), aU && !(0, DU.b)() && ("built" === pU.state ? dU.current = EU.current.animate(IX, {
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5950` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6043) · [Before (L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5950)

```diff
-       const cD = (0, eD.i)(wm, ED.getView()),
+       const EU = (0, CU.e)(jc, pU.getView()),
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5953` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6046) · [Before (L5953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5953)

```diff
-         } = (0, qD.H)(),
+         } = (0, BU.J)(),
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5981` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6074) · [Before (L5981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5981)

```diff
-       } = (0, qD.H)(), kD = (0, Nm.b)(ED, !0, "", 1);
+       } = (0, BU.J)(), XU = (0, Jc.d)(pU, !0, "", 1);
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5984` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6077) · [Before (L5984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5984)

```diff
-       }), [aD, kD.view]), (0, wD.jsx)(Pm.b, {
+       }), [aU, XU.view]), (0, fU.jsx)(tc.e, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5990` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6083) · [Before (L5990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5990)

```diff
-     var Pk = aD(2036);
+     var kX = aU(2034);
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L5998` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6091) · [Before (L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L5998)

```diff
-       (0, eD.e)(Om, (() => {
+       (0, CU.c)(rX, (() => {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6004` → after: `L6097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6097) · [Before (L6004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6004)

```diff
-         } = (0, QD.n)(["isTouchScreen"]),
+         } = (0, xU.o)(["isTouchScreen"]),
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6007` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6100) · [Before (L6007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6007)

```diff
-         } = (0, qD.H)(),
+         } = (0, BU.J)(),
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6009-L6020` → after: `L6102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6102) · [Before (L6009-L6020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6009-L6020)

```diff
-       return function(DD) {
-         (0, mD.useLayoutEffect)((() => {
-           if (!DD) return;
-           const ED = DD.closest(".GreenvilleHudColumnStack"),
-             aD = new ResizeObserver((() => {
-               DD.offsetWidth > 0 && ED.style.setProperty("--greenville-map-width", `${DD.offsetWidth}px`)
-             }));
-           return aD.observe(DD), () => {
-             aD.disconnect()
-           }
-         }), [DD])
-       }(sD), (0, wD.jsx)("div", {
+       return gX(hU), (0, fU.jsx)("div", {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6024` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6106) · [Before (L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6024)

```diff
-         children: (0, wD.jsxs)(cE.c, {
+         children: (0, fU.jsxs)(Xp.e, {
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6032` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6114) · [Before (L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6032)

```diff
-           ...(0, Pk.g)(aD, "pointerup"),
+           ...(0, kX.f)(aU, "pointerup"),
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6040` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6122) · [Before (L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6040)

```diff
-             children: [vD && (0, wD.jsx)(ME.e, {
+             children: [HU && (0, fU.jsx)(Rp.d, {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6070` → after: `L6169-L6183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6169-L6183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6169-L6183) · [Before (L6070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6070)

```diff
-       return `${ED>0?"+":""}${ED}%`
+       return `${pU>0?"+":""}${pU}%`
+     }
+ 
+     function Xd(UU) {
+       const [, pU] = (0, cU.useState)(0);
+       return (0, cU.useEffect)((() => {
+         const aU = UU - performance.now();
+         if (aU <= 0) return;
+         const EU = window.setTimeout((() => {
+           pU((UU => UU + 1))
+         }), aU);
+         return () => {
+           window.clearTimeout(EU)
+         }
+       }), [UU]), UU > performance.now()
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6077` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6190) · [Before (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6077)

```diff
-       (0, eD.i)(uc, null);
+       (0, CU.e)(IE, null);
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6079` → after: `L6192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6192) · [Before (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6079)

```diff
-       return aD ? (0, wD.jsx)(FD.e, {
+       return aU ? (0, fU.jsx)(KU.d, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6093-L6105` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6206) · [Before (L6093-L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6093-L6105)

```diff
-       } = (0, qD.H)(), cD = function(DD) {
-         const [, ED] = (0, mD.useState)(0);
-         return (0, mD.useEffect)((() => {
-           const aD = DD - performance.now();
-           if (aD <= 0) return;
-           const cD = window.setTimeout((() => {
-             ED((DD => DD + 1))
-           }), aD);
-           return () => {
-             window.clearTimeout(cD)
-           }
-         }), [DD]), DD > performance.now()
-       }(ED.restedEndsAt), {
+       } = (0, BU.J)(), EU = Xd(pU.restedEndsAt), {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6109` → after: `L6210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6210) · [Before (L6109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6109)

```diff
-       } = ED, nD = null !== vD && void 0 !== vD ? vD : ED.earningsPercent;
+       } = pU, HU = null !== dU && void 0 !== dU ? dU : pU.earningsPercent;
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6121` → after: `L6222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6222) · [Before (L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6121)

```diff
-         children: [(0, wD.jsx)(ME.e, {
+         children: [(0, fU.jsx)(Rp.d, {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6130` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6231) · [Before (L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6130)

```diff
-             "--greenville-break-even": `${TD}%`
+             "--greenville-break-even": `${XU}%`
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6137` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6238) · [Before (L6137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6137)

```diff
-                 transform: `scaleX(${Math.min(100,Math.max(0,kD))/100})`
+                 transform: `scaleX(${Math.min(100,Math.max(0,cU))/100})`
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6146` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6247) · [Before (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6146)

```diff
-           children: (0, wD.jsx)(jD.e, {
+           children: (0, fU.jsx)(VU.d, {
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6161` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6262) · [Before (L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6161)

```diff
-           children: (0, wD.jsx)(ME.e, {
+           children: (0, fU.jsx)(Rp.d, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6172` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6273) · [Before (L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6172)

```diff
-       (0, eD.i)(Ic, null);
+       (0, CU.e)(PE, null);
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6174` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6275) · [Before (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6174)

```diff
-       return "hudHome" !== (null === aD || void 0 === aD ? void 0 : aD.kind) || null === aD.runStartedAt ? null : (0, wD.jsx)(FD.e, {
+       return "hudHome" !== (null === aU || void 0 === aU ? void 0 : aU.kind) || null === aU.runStartedAt ? null : (0, fU.jsx)(KU.d, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6186` → after: `L6287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6287) · [Before (L6186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6186)

```diff
-       const aD = Math.max(0, Math.floor(-(0, dc.e)(ED)));
+       const aU = Math.max(0, Math.floor(-(0, rc.d)(pU)));
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6229` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6330) · [Before (L6229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6229)

```diff
-         let sD = "update" === ED ? vD : Lk;
+         let hU = "update" === pU ? HU : vd;
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6233` → after: `L6334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6334) · [Before (L6233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6233)

```diff
-             statusKey: null === DD ? ED : "greenvilleGame:smugglerBought",
+             statusKey: null === UU ? pU : "greenvilleGame:smugglerBought",
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6252` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6353) · [Before (L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6252)

```diff
-     var ik = aD(66714);
+     var nd = aU(67169);
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6265` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6366) · [Before (L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6265)

```diff
-       } = (0, qD.H)(), [cD, mD] = ED;
+       } = (0, BU.J)(), [EU, cU] = pU;
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6269` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6370) · [Before (L6269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6269)

```diff
-         }), mD > 1 && ` ${aD("greenvilleGame:smugglerAmount",{amount:mD})}`]
+         }), cU > 1 && ` ${aU("greenvilleGame:smugglerAmount",{amount:cU})}`]
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6289` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6390) · [Before (L6289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6289)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6299` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6400) · [Before (L6299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6299)

```diff
-           children: [(0, wD.jsx)(ME.e, {
+           children: [(0, fU.jsx)(Rp.d, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6319` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6420) · [Before (L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6319)

```diff
-       } = (0, qD.H)(), kD = ED.selected, TD = ED.deals[kD], [vD, , nD, sD] = TD, ID = lk(ED, kD), uD = nD > aD;
+       } = (0, BU.J)(), XU = pU.selected, dU = pU.deals[XU], [HU, , sU, hU] = dU, DU = Vd(pU, XU), vU = sU > aU;
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6339-L6340` → after: `L6440-L6441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6440-L6441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6440-L6441) · [Before (L6339-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6339-L6340)

```diff
-                 fullAmount: "forSale" === ID ? sD : nD,
-                 held: "forSale" === ID ? aD : void 0
+                 fullAmount: "forSale" === DU ? hU : sU,
+                 held: "forSale" === DU ? aU : void 0
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6349` → after: `L6450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6450) · [Before (L6349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6349)

```diff
-           }), (0, wD.jsx)(AE.m, {
+           }), (0, fU.jsx)(Fp.j, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6365` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6466) · [Before (L6365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6365)

```diff
-       const cD = (0, eD.i)(Xk, aD.getView()),
+       const EU = (0, CU.e)(Dd, aU.getView()),
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6369` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6470) · [Before (L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6369)

```diff
-         } = (0, qD.H)(),
+         } = (0, BU.J)(),
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6384` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6485) · [Before (L6384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6384)

```diff
-           line: kD(null !== (ED = cD.statusKey) && void 0 !== ED ? ED : "greenvilleGame:smugglerIntro")
+           line: XU(null !== (pU = EU.statusKey) && void 0 !== pU ? pU : "greenvilleGame:smugglerIntro")
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6410` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6511) · [Before (L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6410)

```diff
-                 held: "forSale" === vD ? mD : void 0,
+                 held: "forSale" === HU ? cU : void 0,
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6422` → after: `L6523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6523) · [Before (L6422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6422)

```diff
-     var Zk = aD(7400);
+     var Wd = aU(7462);
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6439` → after: `L6540-L6564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6540-L6564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6540-L6564) · [Before (L6439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6439)

```diff
-       return DD ? `${DD.number}|${DD.street.name}` : ""
+       switch (UU.kind) {
+         case "junction":
+           return [{
+             street: UU.along,
+             number: null
+           }, {
+             street: UU.cross,
+             number: null
+           }];
+         case "plot":
+         case "tile":
+           return [{
+             street: UU.street,
+             number: UU.number
+           }, null];
+         case "street":
+ ... (9 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6448-L6470` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6573) · [Before (L6448-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6448-L6470)

```diff
-       const kD = function(DD) {
-           switch (DD.kind) {
-             case "junction":
-               return [{
-                 street: DD.along,
-                 number: null
-               }, {
-                 street: DD.cross,
-                 number: null
-               }];
-             case "plot":
-             case "tile":
-               return [{
-                 street: DD.street,
-                 number: DD.number
-               }, null];
- ... (7 more removed lines; see GitHub link above)
+       const XU = Rd(pU),
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6484` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6587) · [Before (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6484)

```diff
-         if (sD.current = kD, (0, ID.e)()) return;
+         if (hU.current = XU, (0, DU.b)()) return;
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6504-L6505` → after: `L6607-L6608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6607-L6608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6607-L6608) · [Before (L6504-L6505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6504-L6505)

```diff
-         }, mD.large === aD || 0 === mD.height || 0 === ED.offsetHeight || (0, ID.e)() || (null === (DD = SD.current) || void 0 === DD || DD.cancel(), SD.current = ED.animate([{
-           transform: `translateY(${mD.top-ED.offsetTop}px) scale(${mD.height/ED.offsetHeight})`
+         }, cU.large === aU || 0 === cU.height || 0 === pU.offsetHeight || (0, DU.b)() || (null === (UU = nU.current) || void 0 === UU || UU.cancel(), nU.current = pU.animate([{
+           transform: `translateY(${cU.top-pU.offsetTop}px) scale(${cU.height/pU.offsetHeight})`
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6534` → after: `L6637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6637) · [Before (L6534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6534)

```diff
-         children: [(0, wD.jsxs)(cE.c, {
+         children: [(0, fU.jsxs)(Xp.e, {
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6544` → after: `L6647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6647) · [Before (L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6544)

```diff
-         }), jD && (0, wD.jsx)(cE.c, {
+         }), VU && (0, fU.jsx)(Xp.e, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6576` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6679) · [Before (L6576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6576)

```diff
-       mT = `translateY(${cT}) scale(1.4)`,
+       xd = `translateY(${Zd}) scale(1.4)`,
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6605` → after: `L6725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6725) · [Before (L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6605)

```diff
-       (0, eD.i)(Ic, null), (0, eD.i)(Om, null);
+       (0, CU.e)(PE, null), (0, CU.e)(rX, null);
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6608` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6728) · [Before (L6608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6608)

```diff
-       } = (0, qD.H)(), TD = (0, VD.b)(), vD = (0, mD.useRef)(null), nD = (0, mD.useRef)(null), sD = (0, mD.useRef)(null), uD = (0, mD.useRef)(null), yD = (0, mD.useRef)(null), SD = (0, mD.useRef)(null), CD = (0, aa.j)("hiddenPlayerNames"), [jD, bD] = (0, mD.useState)(null), {
+       } = (0, BU.J)(), dU = (0, bU.b)(), HU = (0, cU.useRef)(null), sU = (0, cU.useRef)(null), hU = (0, cU.useRef)(null), vU = (0, cU.useRef)(null), AU = (0, cU.useRef)(null), nU = (0, cU.useRef)(null), MU = (0, Da.l)("hiddenPlayerNames"), [VU, rU] = (0, cU.useState)(null), {
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6612-L6661` → after: `L6732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6732) · [Before (L6612-L6661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6612-L6661)

```diff
-       } = (0, Zk.Q)(jD, jD, !1, !0), PD = aD.getPlace(), ND = cD.getAddress(), GD = cD.isInSewers(), tD = PD && function(DD, ED, aD, cD, mD) {
-         if (cD) return {
-           key: "sewers",
-           name: DD("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (ED.kind) {
-           case "hudTown":
-             return "city" !== ED.place ? {
-               key: ED.place,
-               name: DD(`greenvilleGame:${ED.place}`),
-               eyebrow: null
-             } : "tile" === aD.kind ? {
-               key: `place|${Kc[aD.district]}`,
-               name: Kc[aD.district],
-               eyebrow: null
- ... (34 more removed lines; see GitHub link above)
+       } = (0, Wd.N)(VU, VU, !1, !0), lU = aU.getPlace(), RU = EU.getAddress(), FU = EU.isInSewers(), PU = lU && Uc(XU, lU, RU, FU, MU), IU = PU ? PU.key : null;
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6667-L6668` → after: `L6738-L6739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6738-L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6738-L6739) · [Before (L6667-L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6667-L6668)

```diff
-         const mD = (0, ID.e)();
-         null === (DD = uD.current) || void 0 === DD || DD.cancel(), uD.current = nD.current.animate(mD ? TT : kT, {
+         const cU = (0, DU.b)();
+         null === (UU = vU.current) || void 0 === UU || UU.cancel(), vU.current = sU.current.animate(cU ? Bd : zd, {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6670-L6685` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6741) · [Before (L6670-L6685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6670-L6685)

```diff
-         }), null === (ED = yD.current) || void 0 === ED || ED.cancel(), !mD && sD.current && (yD.current = sD.current.animate(function(DD) {
-           const ED = `0 calc(${cT} + ${(1.4-1)*DD}px)`;
-           return [{
-             translate: "0 0",
-             easing: "ease-out"
-           }, {
-             translate: ED,
-             offset: .12
-           }, {
-             translate: ED,
-             offset: .7,
-             easing: "ease-in-out"
-           }, {
-             translate: "0 0"
-           }]
-         }(nD.current.offsetHeight), {
+         }), null === (pU = AU.current) || void 0 === pU || pU.cancel(), !cU && hU.current && (AU.current = hU.current.animate(ud(sU.current.offsetHeight), {
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6690` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6746) · [Before (L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6690)

```diff
-         null === (DD = uD.current) || void 0 === DD || DD.cancel(), null === (ED = yD.current) || void 0 === ED || ED.cancel(), FD.o.set(null)
+         null === (UU = vU.current) || void 0 === UU || UU.cancel(), null === (pU = AU.current) || void 0 === pU || pU.cancel(), KU.k.set(null)
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6694` → after: `L6750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6750) · [Before (L6694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6694)

```diff
-           FD.o.set(HD)
+           KU.k.set(ZU)
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6704-L6705` → after: `L6760-L6761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6760-L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6760-L6761) · [Before (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6704-L6705)

```diff
-           "--greenville-top-clearance": null === WD ? void 0 : `${WD}px`,
-           "--greenville-toasts-clearance": null === AD ? void 0 : `${AD}px`
+           "--greenville-top-clearance": null === TU ? void 0 : `${TU}px`,
+           "--greenville-toasts-clearance": null === qU ? void 0 : `${qU}px`
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6729` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6785) · [Before (L6729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6729)

```diff
-       return (0, wD.jsxs)(cE.c, {
+       return (0, fU.jsxs)(Xp.e, {
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6757` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6813) · [Before (L6757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6757)

```diff
-       } = (0, qD.H)(), {
+       } = (0, BU.J)(), {
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6767` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6823) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6767)

```diff
-           children: (0, wD.jsx)(jD.e, {
+           children: (0, fU.jsx)(VU.d, {
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6785` → after: `L6841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6841) · [Before (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6785)

```diff
-               transform: `scaleX(${TD?1:Math.min(1,mD/kD)})`
+               transform: `scaleX(${dU?1:Math.min(1,cU/XU)})`
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6790` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6846) · [Before (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6790)

```diff
-           children: [(0, EE.f)(mD), "/", (0, EE.f)(kD)]
+           children: [(0, Ep.g)(cU), "/", (0, Ep.g)(XU)]
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6806` → after: `L6862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6862) · [Before (L6806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6806)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6813` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6869) · [Before (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6813)

```diff
-             children: [ED.locked && (0, wD.jsx)(ME.e, {
+             children: [pU.locked && (0, fU.jsx)(Rp.d, {
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6815` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6871) · [Before (L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6815)

```diff
-             }), aD(`greenvilleGame:${ED.tierKey}`)]
+             }), aU(`greenvilleGame:${pU.tierKey}`)]
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6821-L6822` → after: `L6877-L6878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6877-L6878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6877-L6878) · [Before (L6821-L6822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6821-L6822)

```diff
-               material: aD(`greenvilleGame:${ED.materialKey}`),
-               object: aD(`greenvilleGame:${ED.objectKey}`)
+               material: aU(`greenvilleGame:${pU.materialKey}`),
+               object: aU(`greenvilleGame:${pU.objectKey}`)
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6828` → after: `L6884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6884) · [Before (L6828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6828)

```diff
-                   transform: `scaleX(${ED.percent/100})`
+                   transform: `scaleX(${pU.percent/100})`
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6854` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6910) · [Before (L6854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6854)

```diff
-       } = (0, qD.H)();
+       } = (0, BU.J)();
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6865` → after: `L6921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6921) · [Before (L6865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6865)

```diff
-           children: [(0, wD.jsx)(ME.e, {
+           children: [(0, fU.jsx)(Rp.d, {
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6874` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6930) · [Before (L6874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6874)

```diff
-       FT = CE.b + 1e4,
+       td = bp.c + 1e4,
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6882` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6938) · [Before (L6882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6882)

```diff
-       return null === DD ? "" : "jobs" === DD.kind ? DD.kind : `${DD.owner}|${DD.lineKey}|${DD.action}`
+       return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6886` → after: `L6942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6942) · [Before (L6886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6886)

```diff
-         this.markers = DD, this.Ou = ED, this.send = aD, this.celebrate = cD, this.nav = mD, this.view = jT, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
+         this.markers = UU, this.Ov = pU, this.send = aU, this.celebrate = EU, this.nav = cU, this.view = Jd, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L6901` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R6957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6957) · [Before (L6901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L6901)

```diff
-         }, this.OC = DD => {
+         }, this.mM = UU => {
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7051` → after: `L7107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7107) · [Before (L7051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7051)

```diff
-         this.view = DD, this.Ou(DD)
+         this.view = UU, this.Ov(UU)
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7068` → after: `L7124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7124) · [Before (L7068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7068)

```diff
-         return null !== (DD = this.tries.getPending().at(-1)) && void 0 !== DD ? DD : this.confirmedHouse
+         return null !== (UU = this.tries.getPending().at(-1)) && void 0 !== UU ? UU : this.confirmedHouse
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7079` → after: `L7135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7135) · [Before (L7079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7079)

```diff
-       (0, eD.i)(yT, null);
+       (0, CU.e)(jd, null);
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7081` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7137) · [Before (L7081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7081)

```diff
-       return (0, wD.jsx)(tE.c, {
+       return (0, fU.jsx)(xp.e, {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7107-L7108` → after: `L7163-L7164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7163-L7164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7163-L7164) · [Before (L7107-L7108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7107-L7108)

```diff
-       } = (0, qD.H)();
-       return (0, wD.jsxs)(cE.c, {
+       } = (0, BU.J)();
+       return (0, fU.jsxs)(Xp.e, {
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7138` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7194) · [Before (L7138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7138)

```diff
-                 aD.OC(mD)
+                 aU.mM(cU)
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7141` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7197) · [Before (L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7141)

```diff
-                 src: `/textures/games/greenville/${kD}`,
+                 src: `/textures/games/greenville/${XU}`,
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7146` → after: `L7202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7202) · [Before (L7146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7146)

```diff
-                 children: cD(`greenvilleGame:${TD}`)
+                 children: EU(`greenvilleGame:${dU}`)
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7150` → after: `L7206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7206) · [Before (L7150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7150)

```diff
-         }), (0, wD.jsx)(AE.m, {
+         }), (0, fU.jsx)(Fp.j, {
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7158-L7161` → after: `L7214-L7217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7214-L7217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7214-L7217) · [Before (L7158-L7161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7158-L7161)

```diff
-     var AT = aD(66386),
-       PT = aD(2238),
-       NT = aD(3209),
-       GT = aD(7340);
+     var Od = aU(66804),
+       UH = aU(2231),
+       pH = aU(3267),
+       aH = aU(7414);
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7167` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7223) · [Before (L7167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7167)

```diff
-         } = (0, QD.n)(["isTouchScreen"]),
+         } = (0, xU.o)(["isTouchScreen"]),
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7170` → after: `L7226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7226) · [Before (L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7170)

```diff
-         ID = ED => () => performance.now() >= sD.current && !(0, PT.t)() && null === DD.getView().picker && (ED(), !0),
+         DU = pU => () => performance.now() >= hU.current && !(0, UH.s)() && null === UU.getView().picker && (pU(), !0),
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7172` → after: `L7228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7228) · [Before (L7172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7172)

```diff
-         yD = (0, GT.f)("hudCard", uD ? {
+         AU = (0, aH.h)("hudCard", vU ? {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7177` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7233) · [Before (L7177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7177)

```diff
-         sD.current = yD ? performance.now() + NT.v : 1 / 0
+         hU.current = AU ? performance.now() + pH.u : 1 / 0
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7198` → after: `L7254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7254) · [Before (L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7198)

```diff
-       QT = new Vc.d;
+       dH = new YE.b;
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7212-L7216` → after: `L7268-L7272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7268-L7272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7268-L7272) · [Before (L7212-L7216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7212-L7216)

```diff
-       (0, eD.i)(yT, null);
-       const aD = (0, jc.k)(Fc.o),
-         cD = (0, FD.q)("topCentre"),
-         kD = (0, Vc.h)(QT),
-         TD = aD ? kD : cD,
+       (0, CU.e)(jd, null);
+       const aU = (0, uE.m)(BE.v),
+         EU = (0, KU.l)("topCentre"),
+         XU = (0, YE.d)(dH),
+         dU = aU ? XU : EU,
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7248` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7304) · [Before (L7248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7248)

```diff
-       } = (0, qD.H)(), {
+       } = (0, BU.J)(), {
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7250-L7252` → after: `L7306-L7308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7306-L7308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7306-L7308) · [Before (L7250-L7252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7250-L7252)

```diff
-       } = (0, QD.n)(["isTouchScreen"]), TD = mD(`greenvilleGame:${ED.lineKey}${ED.byDevice&&kD?"Touch":""}`, {
-         count: (0, EE.f)(ED.count),
-         goal: (0, EE.f)(ED.goal),
+       } = (0, xU.o)(["isTouchScreen"]), dU = cU(`greenvilleGame:${pU.lineKey}${pU.byDevice&&XU?"Touch":""}`, {
+         count: (0, Ep.g)(pU.count),
+         goal: (0, Ep.g)(pU.goal),
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7256` → after: `L7312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7312) · [Before (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7256)

```diff
-       } : null, sD = XT(), ID = tT(aD, VT(ED), "go" === ED.action ? aD.go : null, nD, sD.compact), uD = "go" === ED.action && (0, wD.jsxs)(AE.m, {
+       } : null, hU = AH(), DU = EH(aU, yd(pU), "go" === pU.action ? aU.go : null, sU, hU.compact), vU = "go" === pU.action && (0, fU.jsxs)(Fp.j, {
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7273` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7329) · [Before (L7273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7273)

```diff
-             children: [(0, EE.f)(Math.min(ED.count, ED.goal)), "/", (0, EE.f)(ED.goal)]
+             children: [(0, Ep.g)(Math.min(pU.count, pU.goal)), "/", (0, Ep.g)(pU.goal)]
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7282` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7338) · [Before (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7282)

```diff
-               width: `${Math.min(100,100*ED.count/ED.goal)}%`
+               width: `${Math.min(100,100*pU.count/pU.goal)}%`
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7304` → after: `L7360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7360) · [Before (L7304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7304)

```diff
-       } = (0, qD.H)(), kD = () => {
+       } = (0, BU.J)(), XU = () => {
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7322` → after: `L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7378) · [Before (L7322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7322)

```diff
-               children: (0, wD.jsx)(jD.e, {
+               children: (0, fU.jsx)(VU.d, {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7329` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7385) · [Before (L7329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7329)

```diff
-             }), (0, wD.jsx)(AE.m, {
+             }), (0, fU.jsx)(Fp.j, {
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7355-L7356` → after: `L7411-L7412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7411-L7412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7411-L7412) · [Before (L7355-L7356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7355-L7356)

```diff
-       } = (0, qD.H)();
-       return (0, wD.jsxs)(AE.i, {
+       } = (0, BU.J)();
+       return (0, fU.jsxs)(Fp.e, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7367` → after: `L7423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7423) · [Before (L7367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7367)

```diff
-       const DD = (0, AT.e)(),
+       const UU = (0, Od.i)(),
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7392` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7448) · [Before (L7392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7392)

```diff
-       return (0, wD.jsxs)(cE.c, {
+       return (0, fU.jsxs)(Xp.e, {
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7408` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7464) · [Before (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7408)

```diff
-               ...(0, Pk.g)((() => {
+               ...(0, kX.f)((() => {
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7429` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7485) · [Before (L7429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7429)

```diff
-       (0, eD.i)(yT, null), (0, eD.i)(dm, null);
+       (0, CU.e)(jd, null), (0, CU.e)(TX, null);
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7432` → after: `L7488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7488) · [Before (L7432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7432)

```diff
-       } = (0, QD.n)(["isTouchScreen"]), {
+       } = (0, xU.o)(["isTouchScreen"]), {
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7434` → after: `L7490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7490) · [Before (L7434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7434)

```diff
-       } = (0, qD.H)(), mD = ED.getTarget(), kD = ED.getShownHome();
+       } = (0, BU.J)(), cU = pU.getTarget(), XU = pU.getShownHome();
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7441` → after: `L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7497) · [Before (L7441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7441)

```diff
-           extra: aD && (0, wD.jsx)(ME.e, {
+           extra: aU && (0, fU.jsx)(Rp.d, {
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7445` → after: `L7501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7501) · [Before (L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7445)

```diff
-           children: (0, wD.jsx)(ME.e, {
+           children: (0, fU.jsx)(Rp.d, {
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7452` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7508) · [Before (L7452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7452)

```diff
-           children: (0, wD.jsx)(ME.e, {
+           children: (0, fU.jsx)(Rp.d, {
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7458-L7459` → after: `L7514-L7515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7514-L7515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7514-L7515) · [Before (L7458-L7459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7458-L7459)

```diff
-     var xT = aD(66717),
-       iT = aD(66724);
+     var KH = aU(67172),
+       VH = aU(67180);
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7506` → after: `L7562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7562) · [Before (L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7506)

```diff
-             ...iT.h,
+             ...VH.f,
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7553` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7609) · [Before (L7553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7553)

```diff
-           if (DD && DD !== (null === (kD = this.precipitation) || void 0 === kD ? void 0 : kD.style)) null === (TD = this.precipitation) || void 0 === TD || TD.dispose(), this.precipitation = new xT.c(this.api, DD)
+           if (UU && UU !== (null === (XU = this.precipitation) || void 0 === XU ? void 0 : XU.style)) null === (dU = this.precipitation) || void 0 === dU || dU.dispose(), this.precipitation = new KH.b(this.api, UU)
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7560` → after: `L7616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7616) · [Before (L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7560)

```diff
-         this.rain.set(.35 * sD, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * sD : 0, null)
+         this.rain.set(.35 * hU, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * hU : 0, null)
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7634` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7690) · [Before (L7634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7634)

```diff
-       (0, eD.i)(lT, null);
+       (0, CU.e)(rH, null);
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7637` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7693) · [Before (L7637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7637)

```diff
-       } = (0, qD.H)(), cD = ED ? ED.getWeather() : "clear";
+       } = (0, BU.J)(), EU = pU ? pU.getWeather() : "clear";
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7648` → after: `L7704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7704) · [Before (L7648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7648)

```diff
-       return (0, wD.jsx)(FD.e, {
+       return (0, fU.jsx)(KU.d, {
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7653-L7654` → after: `L7709-L7710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7709-L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7709-L7710) · [Before (L7653-L7654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7653-L7654)

```diff
-           "aria-label": `${aD(TD)}: ${sD}`,
-           children: [(0, wD.jsx)(ME.e, {
+           "aria-label": `${aU(dU)}: ${hU}`,
+           children: [(0, fU.jsx)(Rp.d, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7669` → after: `L7725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7725) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7669)

```diff
-           kD.l.Ou(xc, DD)
+           XU.n.Ov(Hc, UU)
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7672` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7728) · [Before (L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7672)

```diff
-           kD.l.Ou(uD, DD)
+           XU.n.Ov(vU, UU)
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7686` → after: `L7742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7742) · [Before (L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7686)

```diff
-             (0, nD.F)()
+             (0, sU.D)()
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7689` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7745) · [Before (L7689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7689)

```diff
-           dismiss: nD.r
+           dismiss: sU.p
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7692` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7748) · [Before (L7692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7692)

```diff
-           kD.l.Ou(Wa, DD)
+           XU.n.Ov(xa, UU)
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7700` → after: `L7756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7756) · [Before (L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7700)

```diff
-           kD.l.Ou(bE, DD)
+           XU.n.Ov(Wp, UU)
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7708` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7764) · [Before (L7708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7708)

```diff
-           kD.l.Ou(iE, DD)
+           XU.n.Ov(Jp, UU)
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7716` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7772) · [Before (L7716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7716)

```diff
-           kD.l.Ou(pc, DD)
+           XU.n.Ov(Kc, UU)
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7719` → after: `L7775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7775) · [Before (L7719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7719)

```diff
-           kD.l.Ou(Ic, DD)
+           XU.n.Ov(PE, UU)
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7721` → after: `L7777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7777) · [Before (L7721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7721)

```diff
-           kD.l.Ou(uc, DD)
+           XU.n.Ov(IE, UU)
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7723-L7726` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7779-L7780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7779-L7780) · [Before (L7723-L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7723-L7726)

```diff
-         PD = new ak(function(DD) {
-           return "profIsland" === DD ? Hk : Kk
-         }(aD), (DD => {
-           kD.l.Ou(Om, DD)
+         lU = new lX(pd(aU), (UU => {
+           XU.n.Ov(rX, UU)
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7728` → after: `L7782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7782) · [Before (L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7728)

```diff
-           kD.l.Ou(dm, DD)
+           XU.n.Ov(TX, UU)
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7730` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7784) · [Before (L7730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7730)

```diff
-           kD.l.Ou(Dk, DD)
+           XU.n.Ov(fX, UU)
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7733` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7787) · [Before (L7733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7733)

```diff
-           kD.l.Ou(wm, DD)
+           XU.n.Ov(jc, UU)
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7740` → after: `L7794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7794) · [Before (L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7740)

```diff
-           kD.l.Ou(OE, DD)
+           XU.n.Ov(da, UU)
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7742` → after: `L7796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7796) · [Before (L7742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7742)

```diff
-           kD.l.Ou(dE, DD)
+           XU.n.Ov(Ha, UU)
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7747` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7801) · [Before (L7747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7747)

```diff
-           kD.l.Ou(La, DD)
+           XU.n.Ov(pE, UU)
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7749` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7803) · [Before (L7749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7749)

```diff
-           kD.l.Ou(xa, DD)
+           XU.n.Ov(aE, UU)
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7754` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7808) · [Before (L7754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7754)

```diff
-           kD.l.Ou(Xk, DD)
+           XU.n.Ov(Dd, UU)
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7762` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7816) · [Before (L7762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7762)

```diff
-           (0, TD.d)(ID, SD)
+           (0, dU.c)(DU, nU)
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7771-L7773` → after: `L7825-L7827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7825-L7827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7825-L7827) · [Before (L7771-L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7771-L7773)

```diff
-             kD.l.Ou(lT, DD)
-           })), KD = new eT(new sD.c(bm, "greenvilleGame:marketDistance"), (DD => {
-             kD.l.Ou(yT, DD)
+             XU.n.Ov(rH, UU)
+           })), IU = new kd(new hU.e(Sc, "greenvilleGame:marketDistance"), (UU => {
+             XU.n.Ov(jd, UU)
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7776` → after: `L7830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7830) · [Before (L7776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7776)

```diff
-           }), CD.celebrate, PD), BD = (0, nD.S)((0, mD.createElement)(mD.Fragment, null, (0, mD.createElement)(vT, {
+           }), MU.celebrate, lU), uU = (0, sU.R)((0, cU.createElement)(cU.Fragment, null, (0, cU.createElement)(Yd, {
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7833` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7887) · [Before (L7833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7833)

```diff
-           }), JD = (0, nD.N)(ND.open), RD = (0, vD.u)({
+           }), YU = (0, sU.L)(RU.open), NU = (0, HU.s)({
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7854` → after: `L7908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7908) · [Before (L7854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7854)

```diff
-           "greenvilleBackpack" === DD ? FD.Wy(ED) : "greenvilleOreBuyer" === DD ? bD.Wy(ED) : "greenvilleLumberMill" === DD ? QD.Wy(ED) : "greenvilleDemolition" === DD ? WD.Wy(ED) : "greenvilleGarage" === DD ? wD.Wy(ED) : "greenvilleFarmBoard" === DD ? rD.Wy(ED) : "greenvilleSmug … [truncated]
+           "greenvilleBackpack" === UU ? KU.bA(pU) : "greenvilleOreBuyer" === UU ? rU.bA(pU) : "greenvilleLumberMill" === UU ? xU.bA(pU) : "greenvilleDemolition" === UU ? TU.bA(pU) : "greenvilleGarage" === UU ? fU.bA(pU) : "greenvilleFarmBoard" === UU ? zU.bA(pU) : "greenvilleSmug … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7859` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7913) · [Before (L7859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7859)

```diff
-   66197: (DD, ED, aD) => {
+   66559: (UU, pU, aU) => {
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7861-L7863` → after: `L7915-L7917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7915-L7917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7915-L7917) · [Before (L7861-L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7861-L7863)

```diff
-       e: () => cD,
-       h: () => vD,
-       l: () => mD
+       c: () => EU,
+       f: () => sU,
+       h: () => cU
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7908` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R7997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7997) · [Before (L7908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7908)

```diff
-         const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
+         const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7913-L7946` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8002) · [Before (L7913-L7946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7913-L7946)

```diff
-         const mD = DD.createParticles(function(DD, ED) {
-           var aD, mD;
-           return {
-             texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
-             capacity: ED,
-             minLifeTime: DD.life[0] / cD,
-             maxLifeTime: DD.life[1] / cD,
-             minEmitPower: DD.power[0] * cD,
-             maxEmitPower: DD.power[1] * cD,
-             minSize: DD.size[0],
-             maxSize: DD.size[1],
-             emitRate: 0,
-             gravity: [0, DD.lift * cD * cD, 0],
-             dir1: [-DD.spread, 1, -DD.spread],
-             dir2: [DD.spread, 1, DD.spread],
-             colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
- ... (18 more removed lines; see GitHub link above)
+         const EU = UU.createParticles(dU(this.style, this.capacity), {
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7961` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8017) · [Before (L7961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7961)

```diff
-   66717: (DD, ED, aD) => {
+   67172: (UU, pU, aU) => {
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7963` → after: `L8019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8019) · [Before (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7963)

```diff
-       c: () => mD
+       b: () => cU
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L7965` → after: `L8021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8021) · [Before (L7965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L7965)

```diff
-     var cD = aD(104);
+     var EU = aU(106);
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8018` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8074) · [Before (L8018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8018)

```diff
-   66652: (DD, ED, aD) => {
+   67097: (UU, pU, aU) => {
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8020` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8076) · [Before (L8020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8020)

```diff
-       return document.querySelector(`.HotBar [data-inven-idx="${DD}"]`)
+       return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8023` → after: `L8079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8079) · [Before (L8023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8023)

```diff
-       e: () => cD
+       b: () => EU
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8026` → after: `L8082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8082) · [Before (L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8026)

```diff
-   66724: (DD, ED, aD) => {
+   67180: (UU, pU, aU) => {
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8029` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8085) · [Before (L8029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8029)

```diff
-       h: () => nD
+       f: () => sU
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8031-L8032` → after: `L8087-L8088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8087-L8088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8087-L8088) · [Before (L8031-L8032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8031-L8032)

```diff
-     var cD = aD(4700),
-       mD = aD(66197);
+     var EU = aU(4816),
+       cU = aU(66559);
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8070-L8073` → after: `L8126-L8129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8126-L8129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8126-L8129) · [Before (L8070-L8073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8070-L8073)

```diff
-           minLifeTime: TD[0] / mD.e,
-           maxLifeTime: TD[1] / mD.e,
-           minEmitPower: 1.1 * mD.e * .8,
-           maxEmitPower: 1.1 * mD.e * 1.2,
+           minLifeTime: dU[0] / cU.c,
+           maxLifeTime: dU[1] / cU.c,
+           minEmitPower: 1.1 * cU.c * .8,
+           maxEmitPower: 1.1 * cU.c * 1.2,
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8080` → after: `L8136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8136) · [Before (L8080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8080)

```diff
-           blendMode: cD.d.Standard
+           blendMode: EU.e.Standard
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8103-L8106` → after: `L8159-L8162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8159-L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8159-L8162) · [Before (L8103-L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8103-L8106)

```diff
-           minLifeTime: sD[0] / mD.e,
-           maxLifeTime: sD[1] / mD.e,
-           minEmitPower: 14 * mD.e * .9,
-           maxEmitPower: 14 * mD.e * 1.1,
+           minLifeTime: hU[0] / cU.c,
+           maxLifeTime: hU[1] / cU.c,
+           minEmitPower: 14 * cU.c * .9,
+           maxEmitPower: 14 * cU.c * 1.1,
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8113` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8169) · [Before (L8113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8113)

```diff
-           blendMode: cD.d.Standard
+           blendMode: EU.e.Standard
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8119` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8175) · [Before (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8119)

```diff
-   66386: (DD, ED, aD) => {
+   66804: (UU, pU, aU) => {
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8123` → after: `L8178-L8179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8178-L8179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8178-L8179) · [Before (L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8123)

```diff
-       i: () => TD
+       i: () => HU,
+       l: () => dU
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8125` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8181) · [Before (L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8125)

```diff
-     var cD = aD(1187);
+     var EU = aU(1207);
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8129` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8185) · [Before (L8129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8129)

```diff
-       return (0, cD.c)(mD)
+       return (0, EU.e)(cU)
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8133` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8189) · [Before (L8133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8133)

```diff
-       return (0, cD.g)(mD, DD)
+       return (0, EU.i)(cU, UU)
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8137` → after: `L8193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8193) · [Before (L8137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8137)

```diff
-       return (0, cD.e)(mD)
+       return (0, EU.h)(cU)
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8140` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8196) · [Before (L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8140)

```diff
-   66401: (DD, ED, aD) => {
+   66812: (UU, pU, aU) => {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8142-L8143` → after: `L8198-L8199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8198-L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8198-L8199) · [Before (L8142-L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8142-L8143)

```diff
-       c: () => TD,
-       d: () => kD
+       d: () => dU,
+       f: () => XU
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8163` → after: `L8219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8219) · [Before (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8163)

```diff
-       cD.x === ED && cD.y === aD || (cD.x = ED, cD.y = aD, DD.style.translate = `${ED}vw ${aD}vh`)
+       EU.x === pU && EU.y === aU || (EU.x = pU, EU.y = aU, UU.style.translate = `${pU}vw ${aU}vh`)
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8166` → after: `L8222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8222) · [Before (L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8166)

```diff
-   44052: (DD, ED, aD) => {
+   44283: (UU, pU, aU) => {
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8168-L8169` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8224-L8225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8224-L8225) · [Before (L8168-L8169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8168-L8169)

```diff
-       b: () => vD,
-       f: () => TD
+       c: () => sU,
+       g: () => HU
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8171` → after: `L8227-L8232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8227-L8232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8227-L8232) · [Before (L8171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8171)

```diff
-     var cD = aD(10504);
+     var EU = aU(10610);
+ 
+     function cU(UU, pU, aU) {
+       const EU = UU - pU + (UU - aU);
+       return Math.max(.65, Math.min(1.2, .97 + .055 * EU))
+     }
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8186` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8247) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8186)

```diff
-         const ID = null !== (ED = null === (aD = cD.m[DD]) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : "",
+         const DU = null !== (pU = null === (aU = EU.l[UU]) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : "",
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8188-L8189` → after: `L8249-L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8249-L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8249-L8250) · [Before (L8188-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8188-L8189)

```diff
-           yD = null !== (TD = this.averages[ID]) && void 0 !== TD ? TD : this.averages[uD],
-           SD = null !== (vD = null !== (nD = null === yD || void 0 === yD ? void 0 : yD[0]) && void 0 !== nD ? nD : mD[uD]) && void 0 !== vD ? vD : 0 === (null === yD || void 0 === yD ? void 0 : yD.length) ? null : kD;
+           AU = null !== (cU = this.averages[DU]) && void 0 !== cU ? cU : this.averages[vU],
+           nU = null !== (HU = null !== (sU = null === AU || void 0 === AU ? void 0 : AU[0]) && void 0 !== sU ? sU : XU[vU]) && void 0 !== HU ? HU : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : dU;
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8194` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8255) · [Before (L8194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8194)

```diff
-         for (let ED = 1; ED < 65536; ED++) void 0 !== cD.m[ED] && null !== this.get(ED) && (DD[ED] = 1);
+         for (let pU = 1; pU < 65536; pU++) void 0 !== EU.l[pU] && null !== this.get(pU) && (UU[pU] = 1);
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8198-L8201` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8259) · [Before (L8198-L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8198-L8201)

```diff
-         const vD = function(DD, ED, aD) {
-             const cD = DD - ED + (DD - aD);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * cD))
-           }(cD, mD === TD ? cD : mD, kD === TD ? cD : kD),
+         const sU = cU(EU, XU === HU ? EU : XU, dU === HU ? EU : dU),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   66730: (DD, ED, aD) => {
+   67188: (UU, pU, aU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4)

```diff
-   66738: (DD, ED, aD) => {
+   67194: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L18-L20` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L18-L20)

```diff
-     var mD = aD(70),
-       kD = aD(66272),
-       TD = aD(148);
+     var cU = aU(76),
+       XU = aU(66659),
+       dU = aU(153);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L24)

```diff
-       return `${"Basic"===ED?"":`${ED} `}${"Simple"===DD?"":`${DD} `}Lucky Block`
+       return `${"Basic"===pU?"":`${pU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
```
