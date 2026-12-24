# Changed — Bundle Modifications Report (Part 043 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `43 / 87` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (719 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3918-L3920` → after: `L3918-L3920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3918-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3918-L3920) · [Before (L3918-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3918-L3920)

```diff
-         (null === fV || IV.colour !== fV.colour || IV.inRange !== fV.inRange || !yV && IV.distance !== fV.distance) && (this.snapshot = IV, this.wX(IV));
-         const dV = MV.b.computeShortestRotation(GV, (0, MV.sb)([kV, 0, iV]));
-         null === this.arrow || Math.abs(dV - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${dV}rad)`, this.arrowTurn = dV)
+         (null === mi || Ii.colour !== mi.colour || Ii.inRange !== mi.inRange || !Gi && Ii.distance !== mi.distance) && (this.snapshot = Ii, this.dS(Ii));
+         const vi = Pi.c.computeShortestRotation(ui, (0, Pi.zb)([ei, 0, Ri]));
+         null === this.arrow || Math.abs(vi - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${vi}rad)`, this.arrowTurn = vi)
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3923` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3923) · [Before (L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3923)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.wX(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.dS(null)
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3930` → after: `L3930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3930) · [Before (L3930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3930)

```diff
-         this.wX = VV, this.now = GV, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.dS = ii, this.now = ui, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3955` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3955) · [Before (L3955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3955)

```diff
-         }, this.wX(this.snapshot)
+         }, this.dS(this.snapshot)
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3958` → after: `L3958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3958) · [Before (L3958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3958)

```diff
-         this.snapshot = null, this.wX(null)
+         this.snapshot = null, this.dS(null)
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3967` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3967) · [Before (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3967)

```diff
-         this.wX = VV, this.snapshot = null, this.token = 0, this.timers = []
+         this.dS = ii, this.snapshot = null, this.token = 0, this.timers = []
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3989) · [Before (L3989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3989)

```diff
-         const iV = Math.max(null !== FV && void 0 !== FV ? FV : GV, GV),
+         const Ri = Math.max(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4016` → after: `L4016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4016) · [Before (L4016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4016)

```diff
-         this.snapshot = VV, this.wX(VV)
+         this.snapshot = ii, this.dS(ii)
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4068` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4068) · [Before (L4068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4068)

```diff
-         }, this.Rj = VV => {
+         }, this.wD = ii => {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4078` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4078) · [Before (L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4078)

```diff
-               iV = kV.tideChartLit & ~(null !== (FV = null === VV || void 0 === VV ? void 0 : VV.tideChartLit) && void 0 !== FV ? FV : 0);
+               Ri = ei.tideChartLit & ~(null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.tideChartLit) && void 0 !== Ui ? Ui : 0);
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4091) · [Before (L4091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4091)

```diff
-           iV = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.tideChartIsland) && void 0 !== FV ? FV : null,
+           Ri = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.tideChartIsland) && void 0 !== Ui ? Ui : null,
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4141` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4141) · [Before (L4141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4141)

```diff
-         return null !== (FV = VV.tideCharts.find((VV => VV.tideChartIsland === GV))) && void 0 !== FV ? FV : null
+         return null !== (Ui = ii.tideCharts.find((ii => ii.tideChartIsland === ui))) && void 0 !== Ui ? Ui : null
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4164` → after: `L4164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4164) · [Before (L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4164)

```diff
-           MV = [`${yV}: ${IV}.`];
+           Pi = [`${Gi}: ${Ii}.`];
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4188) · [Before (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4188)

```diff
-           castToken: null !== (FV = null === (kV = this.cast) || void 0 === kV ? void 0 : kV.token) && void 0 !== FV ? FV : 0
+           castToken: null !== (Ui = null === (ei = this.cast) || void 0 === ei ? void 0 : ei.token) && void 0 !== Ui ? Ui : 0
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4204` → after: `L4204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4204) · [Before (L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4204)

```diff
-           lV = null !== (VV = null !== (GV = null !== (FV = this.findChart(kV, this.open ? this.picked : null)) && void 0 !== FV ? FV : iV) && void 0 !== GV ? GV : this.findChart(kV, this.lastIsland)) && void 0 !== VV ? VV : kV.tideCharts[0],
+           Wi = null !== (ii = null !== (ui = null !== (Ui = this.findChart(ei, this.open ? this.picked : null)) && void 0 !== Ui ? Ui : Ri) && void 0 !== ui ? ui : this.findChart(ei, this.lastIsland)) && void 0 !== ii ? ii : ei.tideCharts[0],
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4210` → after: `L4210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4210) · [Before (L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4210)

```diff
-           card: lV === iV ? fV : this.describe(lV),
+           card: Wi === Ri ? mi : this.describe(Wi),
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4331` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4331) · [Before (L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4331)

```diff
-           fV = null !== (VV = null !== (GV = null === (FV = lV.find((VV => VV.id === this.selected))) || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : null === (kV = lV[0]) || void 0 === kV ? void 0 : kV.id) && void 0 !== VV ? VV : "";
+           mi = null !== (ii = null !== (ui = null === (Ui = Wi.find((ii => ii.id === this.selected))) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null === (ei = Wi[0]) || void 0 === ei ? void 0 : ei.id) && void 0 !== ii ? ii : "";
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4346` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4346) · [Before (L4346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4346)

```diff
-         this.wX = VV, this.snapshot = null
+         this.dS = ii, this.snapshot = null
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4359` → after: `L4359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4359) · [Before (L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4359)

```diff
-             const VV = null !== (lV = iV.get(fV)) && void 0 !== lV ? lV : [];
+             const ii = null !== (Wi = Ri.get(mi)) && void 0 !== Wi ? Wi : [];
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4385` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4385) · [Before (L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4385)

```diff
-         }(VV), this.wX(this.snapshot)
+         }(ii), this.dS(this.snapshot)
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4449` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4449) · [Before (L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4449)

```diff
-         const iV = null !== FV.npcId && kV.includes(FV.npcId) ? FV.npcId : null !== (VV = kV[0]) && void 0 !== VV ? VV : null;
+         const Ri = null !== Ui.npcId && ei.includes(Ui.npcId) ? Ui.npcId : null !== (ii = ei[0]) && void 0 !== ii ? ii : null;
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4456) · [Before (L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4456)

```diff
-               styling: null !== (GV = null === (FV = this.speakers.get(VV)) || void 0 === FV ? void 0 : FV.dialogueSpeakerStyling) && void 0 !== GV ? GV : VV,
+               styling: null !== (ui = null === (Ui = this.speakers.get(ii)) || void 0 === Ui ? void 0 : Ui.dialogueSpeakerStyling) && void 0 !== ui ? ui : ii,
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4490` → after: `L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4490) · [Before (L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4490)

```diff
-           return [GV, "string" === typeof FV ? FV : this.translate(FV.translationKey)]
+           return [ui, "string" === typeof Ui ? Ui : this.translate(Ui.translationKey)]
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4494-L4496` → after: `L4494-L4496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4494-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4494-L4496) · [Before (L4494-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4494-L4496)

```diff
-     var xk = FV(448),
-       sk = FV(1634),
-       Nk = FV(116);
+     var Je = Ui(424),
+       we = Ui(1545),
+       Be = Ui(121);
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4500` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4500) · [Before (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4500)

```diff
-       const GV = xk.o[VV];
+       const ui = Je.m[ii];
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4533` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4533) · [Before (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4533)

```diff
-         const GV = null !== (VV = this.signatures) && void 0 !== VV ? VV : [],
+         const ui = null !== (ii = this.signatures) && void 0 !== ii ? ii : [],
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4538-L4539` → after: `L4538-L4539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4538-L4539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4538-L4539) · [Before (L4538-L4539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4538-L4539)

```diff
-             key: `${VV.autographSignedAtMs}|${VV.autographSignerName}`,
-             name: (0, sk.d)(VV.autographSignerName, !Nk.featureFlags.canSeeRealPlayerNames),
+             key: `${ii.autographSignedAtMs}|${ii.autographSignerName}`,
+             name: (0, we.e)(ii.autographSignerName, !Be.featureFlags.canSeeRealPlayerNames),
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4657` → after: `L4657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4657) · [Before (L4657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4657)

```diff
-         }), QV), this.mailbox = new BF(RV, (() => UV() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), ZV), this.quests.translateWithIcons = null !== FV && void 0 !== FV ? FV : null, this.skills.onLevelUp = VV => {
+         }), uu), this.mailbox = new VU(Xi, (() => fi() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), oi), this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.skills.onLevelUp = ii => {
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4664` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4664) · [Before (L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4664)

```diff
-         return null === VV || GV <= 0 || !("hudPurseCoins" in VV) ? VV : {
+         return null === ii || ui <= 0 || !("hudPurseCoins" in ii) ? ii : {
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4681` → after: `L4681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4681) · [Before (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4681)

```diff
-         this.quests.translateWithIcons = null !== FV && void 0 !== FV ? FV : null, this.navigation.setTranslator(VV, GV), this.lampLight.setTranslator(VV, GV), this.mailbox.setItemName(kV);
+         this.quests.translateWithIcons = null !== Ui && void 0 !== Ui ? Ui : null, this.navigation.setTranslator(ii, ui), this.lampLight.setTranslator(ii, ui), this.mailbox.setItemName(ei);
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4689` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4689) · [Before (L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4689)

```diff
-     var ki = FV(1414),
+     var RR = Ui(1320),
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4691-L4699` → after: `L4691-L4699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4691-L4699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4691-L4699) · [Before (L4691-L4699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4691-L4699)

```diff
-       li = FV(21),
-       fi = FV(42367),
-       Ki = FV(6425),
-       yi = FV(2812),
-       Ii = FV(2605),
-       di = FV(9974),
-       Xi = FV(1565),
-       Mi = FV(1966),
-       Li = FV(1444);
+       mR = Ui(22),
+       lR = Ui(42352),
+       GR = Ui(6713),
+       IR = Ui(2778),
+       vR = Ui(2579),
+       SR = Ui(10232),
+       PR = Ui(1470),
+       DR = Ui(1928),
+       ZR = Ui(1366);
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4707` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4707) · [Before (L4707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4707)

```diff
-       const iV = (0, Mi.f)(Qk, GV.getHudSnapshot()),
+       const Ri = (0, DR.i)(iR, ui.getHudSnapshot()),
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4709` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4709) · [Before (L4709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4709)

```diff
-       (0, Mi.d)(SG, (VV => {
+       (0, DR.h)(Au, (ii => {
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4713` → after: `L4713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4713) · [Before (L4713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4713)

```diff
-       (0, Mi.d)(AF, (VV => {
+       (0, DR.h)(gU, (ii => {
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4720` → after: `L4720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4720) · [Before (L4720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4720)

```diff
-             transform: `scale(${FV})`
+             transform: `scale(${Ui})`
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4731` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4731) · [Before (L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4731)

```diff
-       } = (0, Xi.D)(), {
+       } = (0, PR.H)(), {
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4733-L4734` → after: `L4733-L4734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4733-L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733-L4734) · [Before (L4733-L4734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4733-L4734)

```diff
-       } = (0, li.l)(["isTouchScreen"]), [dV, XV] = (0, AV.useState)(null);
-       return (0, Ki.o)(dV, ".SkyblockRightHud"), null !== iV || FV ? (0, Li.jsx)(fi.f, {
+       } = (0, mR.j)(["isTouchScreen"]), [vi, Si] = (0, qi.useState)(null);
+       return (0, GR.s)(vi, ".SkyblockRightHud"), null !== Ri || Ui ? (0, ZR.jsx)(lR.g, {
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4753` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4753) · [Before (L4753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4753)

```diff
-                       color: MV.s.cyanUiText
+                       color: Pi.v.cyanUiText
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4758` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4758) · [Before (L4758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4758)

```diff
-                       color: MV.s.goldUiText
+                       color: Pi.v.goldUiText
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4761` → after: `L4761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4761) · [Before (L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4761)

```diff
-                       level: (0, di.f)(lV)
+                       level: (0, SR.e)(Wi)
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4769` → after: `L4769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4769) · [Before (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4769)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4773` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773) · [Before (L4773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4773)

```diff
-                   }), (0, di.f)(iV.hudPurseCoins)]
+                   }), (0, SR.e)(Ri.hudPurseCoins)]
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4777` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4777) · [Before (L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4777)

```diff
-                 children: (0, Li.jsx)(Ii.c, {
+                 children: (0, ZR.jsx)(vR.b, {
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4789` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789) · [Before (L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789)

```diff
-     var Ri = FV(65681);
+     var QR = Ui(65777);
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4797` → after: `L4797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4797) · [Before (L4797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4797)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4802` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4802) · [Before (L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4802)

```diff
-         children: (0, Li.jsx)(Ri.c, {
+         children: (0, ZR.jsx)(QR.b, {
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4807` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807) · [Before (L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4807)

```diff
-     const gi = FV(65875),
+     const YR = Ui(65985),
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4812` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4812) · [Before (L4812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4812)

```diff
-       return null !== (FV = Yi[VV]) && void 0 !== FV ? FV : Yi[GV]
+       return null !== (Ui = dR[ii]) && void 0 !== Ui ? Ui : dR[ui]
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4863-L4864` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4863-L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4863-L4864) · [Before (L4863-L4864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4863-L4864)

```diff
-     var Oi = FV(7017),
-       ti = FV(1979);
+     var tR = Ui(7291),
+       TR = Ui(1939);
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4904) · [Before (L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4904)

```diff
-             transform: `scaleX(${GV/100})`
+             transform: `scaleX(${ui/100})`
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4988` → after: `L4988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988) · [Before (L4988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988)

```diff
-               VV.style.left = `${GV.x}px`, VV.style.top = `${GV.y}px`
+               ii.style.left = `${ui.x}px`, ii.style.top = `${ui.y}px`
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5000-L5001` → after: `L5000-L5001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5000-L5001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5000-L5001) · [Before (L5000-L5001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5000-L5001)

```diff
-     var Bi = FV(65673),
-       mi = FV(65662);
+     var jR = Ui(65769),
+       nR = Ui(65762);
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5009) · [Before (L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5009)

```diff
-       const KV = (0, Mi.f)(dV, lV.getSnapshot()),
+       const li = (0, DR.i)(vi, Wi.getSnapshot()),
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5012` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5012) · [Before (L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5012)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5018` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5018) · [Before (L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5018)

```diff
-         RV = (0, Bi.c)(MV, jV, `${KV.open}|${KV.tab}|${null===XV||void 0===XV||null===(GV=XV.background)||void 0===GV?void 0:GV.geometryKey}`, null !== (FV = null === XV || void 0 === XV || null === (kV = XV.background) || void 0 === kV ? void 0 : kV.ratio) && void 0 !== FV ? FV  … [truncated]
+         Xi = (0, jR.e)(Pi, Zi, `${li.open}|${li.tab}|${null===Si||void 0===Si||null===(ui=Si.background)||void 0===ui?void 0:ui.geometryKey}`, null !== (Ui = null === Si || void 0 === Si || null === (ei = Si.background) || void 0 === ei ? void 0 : ei.ratio) && void 0 !== Ui ? Ui  … [truncated]
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5022` → after: `L5022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5022) · [Before (L5022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5022)

```diff
-           "--map-ratio": String(null !== (iV = null === eV || void 0 === eV ? void 0 : eV.ratio) && void 0 !== iV ? iV : 2),
+           "--map-ratio": String(null !== (Ri = null === Qi || void 0 === Qi ? void 0 : Qi.ratio) && void 0 !== Ri ? Ri : 2),
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5027` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5027) · [Before (L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5027)

```diff
-           transform: `translate(${100*RV.view.x}%, ${100*RV.view.y}%) scale(${RV.view.zoom})`
+           transform: `translate(${100*Xi.view.x}%, ${100*Xi.view.y}%) scale(${Xi.view.zoom})`
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5068` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5068) · [Before (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5068)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5085` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5085) · [Before (L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5085)

```diff
-                 style: jV ? YV : void 0,
+                 style: Zi ? Yi : void 0,
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5118-L5119` → after: `L5118-L5119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5118-L5119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5118-L5119) · [Before (L5118-L5119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5118-L5119)

```diff
-                         left: `${VV.position[0]}%`,
-                         top: `${VV.position[1]}%`
+                         left: `${ii.position[0]}%`,
+                         top: `${ii.position[1]}%`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5121` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121) · [Before (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121)

```diff
-                       children: [(0, Li.jsxs)(ti.d, {
+                       children: [(0, ZR.jsxs)(TR.e, {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5137` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5137) · [Before (L5137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5137)

```diff
-                           children: (0, Li.jsx)(Ri.c, {
+                           children: (0, ZR.jsx)(QR.b, {
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5154-L5155` → after: `L5154-L5155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5154-L5155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5154-L5155) · [Before (L5154-L5155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5154-L5155)

```diff
-                       left: `clamp(3rem, ${VV.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${VV.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${ii.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${ii.position[1]}%, calc(100% - 2rem))`
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5157) · [Before (L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5157)

```diff
-                     children: (0, Li.jsxs)(ti.d, {
+                     children: (0, ZR.jsxs)(TR.e, {
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5169` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5169) · [Before (L5169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5169)

```diff
-                         children: (0, Li.jsx)(Ri.c, {
+                         children: (0, ZR.jsx)(QR.b, {
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5221` → after: `L5221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5221) · [Before (L5221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5221)

```diff
-       } = (0, Xi.D)(), {
+       } = (0, PR.H)(), {
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5223) · [Before (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5223)

```diff
-       } = (0, li.l)(["isTouchScreen"]);
+       } = (0, mR.j)(["isTouchScreen"]);
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5227` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5227) · [Before (L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5227)

```diff
-         children: [lV && (0, Li.jsx)(ti.d, {
+         children: [Wi && (0, ZR.jsx)(TR.e, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5253-L5254` → after: `L5253-L5254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5253-L5254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5253-L5254) · [Before (L5253-L5254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5253-L5254)

```diff
-                 left: `${VV.position[0]}%`,
-                 top: `${VV.position[1]}%`,
+                 left: `${ii.position[0]}%`,
+                 top: `${ii.position[1]}%`,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5258) · [Before (L5258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5258)

```diff
-               children: (0, Li.jsx)(Ri.c, {
+               children: (0, ZR.jsx)(QR.b, {
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265) · [Before (L5265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265)

```diff
-             children: (0, Li.jsx)(Ri.c, {
+             children: (0, ZR.jsx)(QR.b, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5303` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303) · [Before (L5303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5303)

```diff
-       } = (0, Xi.D)(), iV = (0, Mi.f)(SG, GV.getSnapshot()), lV = Ai();
+       } = (0, PR.H)(), Ri = (0, DR.i)(Au, ui.getSnapshot()), Wi = hR();
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5305` → after: `L5305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5305) · [Before (L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5305)

```diff
-         children: ["hud" === FV && (0, Li.jsx)(fi.f, {
+         children: ["hud" === Ui && (0, ZR.jsx)(lR.g, {
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5326` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326) · [Before (L5326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326)

```diff
-         }), "hud" === FV && (0, Li.jsx)(fi.f, {
+         }), "hud" === Ui && (0, ZR.jsx)(lR.g, {
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5372` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372) · [Before (L5372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372)

```diff
-               }), (0, Li.jsx)(ti.g, {
+               }), (0, ZR.jsx)(TR.h, {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5381` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5381) · [Before (L5381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5381)

```diff
-                 children: iV.skills.map((VV => (0, Li.jsxs)(ti.d, {
+                 children: Ri.skills.map((ii => (0, ZR.jsxs)(TR.e, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5391` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5391) · [Before (L5391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5391)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5406) · [Before (L5406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5406)

```diff
-                       label: `${VV.label}: ${VV.xp}`
+                       label: `${ii.label}: ${ii.xp}`
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5417) · [Before (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5417)

```diff
-                   children: (0, Li.jsx)(yi.e, {
+                   children: (0, ZR.jsx)(IR.c, {
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5453-L5455` → after: `L5453-L5455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5453-L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5453-L5455) · [Before (L5453-L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5453-L5455)

```diff
-     var Ei = FV(1878),
-       ui = FV(7922),
-       ri = FV(481);
+     var NR = Ui(1815),
+       yR = Ui(8168),
+       KR = Ui(476);
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5464` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5464) · [Before (L5464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5464)

```diff
-         children: (0, Li.jsx)(yi.e, {
+         children: (0, ZR.jsx)(IR.c, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5481) · [Before (L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5481)

```diff
-           label: `${(0,ri.Vb)(GV)}: ${kV}`
+           label: `${(0,KR.Yb)(ui)}: ${ei}`
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5555-L5556` → after: `L5555-L5556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5555-L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5555-L5556) · [Before (L5555-L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5555-L5556)

```diff
-       } = (0, Xi.D)(), iV = GV.focusStep;
-       return (0, Li.jsxs)(ti.d, {
+       } = (0, PR.H)(), Ri = ui.focusStep;
+       return (0, ZR.jsxs)(TR.e, {
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5595) · [Before (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5595)

```diff
-       const kV = (0, Mi.f)(xG, GV.getSnapshot()),
+       const ei = (0, DR.i)(wu, ui.getSnapshot()),
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5598` → after: `L5598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5598) · [Before (L5598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5598)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5648) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5648)

```diff
-               }), (0, Li.jsx)(ti.g, {
+               }), (0, ZR.jsx)(TR.h, {
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5713` → after: `L5713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5713) · [Before (L5713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5713)

```diff
-                 }), !kV.detail.completed && !kV.detail.tracked && (0, Li.jsx)(ti.h, {
+                 }), !ei.detail.completed && !ei.detail.tracked && (0, ZR.jsx)(TR.j, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5717` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5717) · [Before (L5717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5717)

```diff
-                 }), kV.detail.canViewDialogue && (0, Li.jsx)(ti.d, {
+                 }), ei.detail.canViewDialogue && (0, ZR.jsx)(TR.e, {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5728-L5729` → after: `L5728-L5729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5728-L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5728-L5729) · [Before (L5728-L5729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5728-L5729)

```diff
-     var Hi = FV(1897),
-       ni = FV(4589);
+     var AR = Ui(1845),
+       MR = Ui(4815);
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5732-L5733` → after: `L5732-L5733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5732-L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5732-L5733) · [Before (L5732-L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5732-L5733)

```diff
-       const lV = VV => "linear" === iV ? VV : {
-           xV: iV,
+       const Wi = ii => "linear" === Ri ? ii : {
+           Fe: Ri,
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5742` → after: `L5742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5742) · [Before (L5742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5742)

```diff
-         vV: GV,
+         Ne: ui,
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5744` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5744) · [Before (L5744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5744)

```diff
-         PV: fV
+         Ke: mi
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5902-L5904` → after: `L5902-L5904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5902-L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5902-L5904) · [Before (L5902-L5904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5902-L5904)

```diff
-     var fl = FV(42060),
-       Kl = FV(65393),
-       yl = FV(42055);
+     var WW = Ui(42159),
+       mW = Ui(65499),
+       lW = Ui(42154);
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5912-L5913` → after: `L5912-L5913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5912-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5912-L5913) · [Before (L5912-L5913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5912-L5913)

```diff
-         [fV, KV] = null !== (kV = VV.legs) && void 0 !== kV ? kV : [0, 0],
-         [yV, IV] = null !== (iV = GV.legs) && void 0 !== iV ? iV : [0, 0];
+         [mi, li] = null !== (ei = ii.legs) && void 0 !== ei ? ei : [0, 0],
+         [Gi, Ii] = null !== (Ri = ui.legs) && void 0 !== Ri ? Ri : [0, 0];
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6119` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6119) · [Before (L6119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6119)

```diff
-         return [GV, (0, yl.d)((0, fl.e)(FV), GV)]
+         return [ui, (0, lW.d)((0, WW.d)(Ui), ui)]
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6125-L6126` → after: `L6125-L6126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6125-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6125-L6126) · [Before (L6125-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6125-L6126)

```diff
-         const FV = (0, Kl.b)(VV).poseRig;
-         return null !== (GV = gl[VV]) && void 0 !== GV ? GV : void 0 === FV ? null : el[FV]
+         const Ui = (0, mW.e)(ii).poseRig;
+         return null !== (ui = QW[ii]) && void 0 !== ui ? ui : void 0 === Ui ? null : XW[Ui]
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6136` → after: `L6136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6136) · [Before (L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6136)

```diff
-     const Ol = (0, AV.lazy)((() => (0, ni.c)(FV.e(290).then((() => FV(67926))), (VV => VV.MobPreview))));
+     const sW = (0, qi.lazy)((() => (0, MR.d)(Ui.e(291).then((() => Ui(68065))), (ii => ii.MobPreview))));
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6146` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6146) · [Before (L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6146)

```diff
-       } = (0, Xi.D)(), KV = Ai(), {
+       } = (0, PR.H)(), li = hR(), {
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6165` → after: `L6165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6165) · [Before (L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6165)

```diff
-           }), (0, Li.jsx)(ti.g, {
+           }), (0, ZR.jsx)(TR.h, {
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6173` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6173) · [Before (L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6173)

```diff
-             children: [(0, Li.jsx)(ti.d, {
+             children: [(0, ZR.jsx)(TR.e, {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6195` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195) · [Before (L6195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6195)

```diff
-                   animation: null !== (GV = wl(yV.bossMobType)) && void 0 !== GV ? GV : void 0
+                   animation: null !== (ui = YW(Gi.bossMobType)) && void 0 !== ui ? ui : void 0
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6202` → after: `L6202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6202) · [Before (L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6202)

```diff
-             }), (0, Li.jsx)(ti.d, {
+             }), (0, ZR.jsx)(TR.e, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6223` → after: `L6223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6223) · [Before (L6223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6223)

```diff
-               children: null !== (FV = yV.bossName) && void 0 !== FV ? FV : "???"
+               children: null !== (Ui = Gi.bossName) && void 0 !== Ui ? Ui : "???"
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6235` → after: `L6235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6235) · [Before (L6235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6235)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6241` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6241) · [Before (L6241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6241)

```diff
-               }), null === yV.lockedHintHighlight && (null !== (kV = yV.lockedHint) && void 0 !== kV ? kV : yV.summary)]
+               }), null === Gi.lockedHintHighlight && (null !== (ei = Gi.lockedHint) && void 0 !== ei ? ei : Gi.summary)]
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6253` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6253) · [Before (L6253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6253)

```diff
-           }), (0, Li.jsx)(ti.l, {
+           }), (0, ZR.jsx)(TR.p, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6268) · [Before (L6268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6268)

```diff
-       return (0, Li.jsxs)(ti.d, {
+       return (0, ZR.jsxs)(TR.e, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6303` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6303) · [Before (L6303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6303)

```diff
-       const FV = (0, Mi.f)(bG, GV.getSnapshot()),
+       const Ui = (0, DR.i)(Cu, ui.getSnapshot()),
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6306` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306) · [Before (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6333` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6333) · [Before (L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6333)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6379` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379)

```diff
-       return (0, Li.jsxs)(ti.d, {
+       return (0, ZR.jsxs)(TR.e, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6390` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6390) · [Before (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6390)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6405` → after: `L6405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6405) · [Before (L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6405)

```diff
-             label: `${GV.name}: ${GV.progress}`
+             label: `${ui.name}: ${ui.progress}`
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6420) · [Before (L6420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6420)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6425` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425) · [Before (L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6456` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456) · [Before (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6456)

```diff
-       const FV = (0, Mi.f)(YF, GV.getSnapshot()),
+       const Ui = (0, DR.i)(sU, ui.getSnapshot()),
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6459` → after: `L6459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6459) · [Before (L6459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6459)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6483` → after: `L6483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6483) · [Before (L6483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6483)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6490` → after: `L6490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6490) · [Before (L6490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6490)

```diff
-             children: FV.categories.map((VV => (0, Li.jsxs)(ti.d, {
+             children: Ui.categories.map((ii => (0, ZR.jsxs)(TR.e, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6501` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501) · [Before (L6501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501)

```diff
-                 children: (0, Li.jsx)(yi.e, {
+                 children: (0, ZR.jsx)(IR.c, {
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6538` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538) · [Before (L6538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6538)

```diff
-       const FV = (0, Mi.f)(mF, GV.getSnapshot()),
+       const Ui = (0, DR.i)(HU, ui.getSnapshot()),
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6541) · [Before (L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6541)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6565) · [Before (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6565)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6572` → after: `L6572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6572) · [Before (L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6572)

```diff
-               children: kV(`skyblockDevQuests:state_${VV}`)
+               children: ei(`skyblockDevQuests:state_${ii}`)
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6586` → after: `L6586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6586) · [Before (L6586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6586)

```diff
-               }), kV(`skyblockDevQuests:edge_${VV}`)]
+               }), ei(`skyblockDevQuests:edge_${ii}`)]
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6667` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6667) · [Before (L6667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6667)

```diff
-         "--pop-at": `${HF}ms`,
+         "--pop-at": `${bU}ms`,
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6673` → after: `L6673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6673) · [Before (L6673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6673)

```diff
-         "--ember-left": `${(4+92*(.618034*GV%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*ui%1)).toFixed(1)}%`,
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6676-L6677` → after: `L6676-L6677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6676-L6677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6676-L6677) · [Before (L6676-L6677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6676-L6677)

```diff
-         "--ember-duration": `${(5.5+7*GV%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*GV%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*ui%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*ui%8).toFixed(2)}s`
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6701` → after: `L6701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6701) · [Before (L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6701)

```diff
-       VV.style.setProperty("--part-size", `${Math.floor(Math.max(kV,Math.min(...lV)))}px`)
+       ii.style.setProperty("--part-size", `${Math.floor(Math.max(ei,Math.min(...Wi)))}px`)
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6709` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709) · [Before (L6709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709)

```diff
-       const KV = (0, Mi.f)(hF, fV.getSnapshot()),
+       const li = (0, DR.i)(ie, mi.getSnapshot()),
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6712` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6712) · [Before (L6712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6712)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6741` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6741) · [Before (L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6741)

```diff
-         eV = null !== (FV = null === RV || void 0 === RV ? void 0 : RV.preview.tier) && void 0 !== FV ? FV : 0,
+         Qi = null !== (Ui = null === Xi || void 0 === Xi ? void 0 : Xi.preview.tier) && void 0 !== Ui ? Ui : 0,
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6757-L6760` → after: `L6757-L6760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6757-L6760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6757-L6760) · [Before (L6757-L6760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6757-L6760)

```diff
-                 "--x0": `${(.15*lV).toFixed(2)}rem`,
-                 "--y0": `${(.15*fV).toFixed(2)}rem`,
-                 "--x": `${lV.toFixed(2)}rem`,
-                 "--y": `${fV.toFixed(2)}rem`,
+                 "--x0": `${(.15*Wi).toFixed(2)}rem`,
+                 "--y0": `${(.15*mi).toFixed(2)}rem`,
+                 "--x": `${Wi.toFixed(2)}rem`,
+                 "--y": `${mi.toFixed(2)}rem`,
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6762-L6763` → after: `L6762-L6763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6762-L6763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6762-L6763) · [Before (L6762-L6763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6762-L6763)

```diff
-                 "--size": `${IV.toFixed(2)}rem`,
-                 "--duration": `${Math.round(dV)}ms`,
+                 "--size": `${Ii.toFixed(2)}rem`,
+                 "--duration": `${Math.round(vi)}ms`,
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6775` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6775) · [Before (L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6775)

```diff
-         tV = null !== wV && (0, Li.jsx)(yi.e, {
+         ti = null !== di && (0, ZR.jsx)(IR.c, {
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6808` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6808) · [Before (L6808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6808)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6836` → after: `L6836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6836) · [Before (L6836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6836)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6848` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6848) · [Before (L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6848)

```diff
-                 "--tier": null === wV ? "transparent" : MV.db[wV.enchantmentTier]
+                 "--tier": null === di ? "transparent" : Pi.hb[di.enchantmentTier]
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6861` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6861) · [Before (L6861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6861)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6933` → after: `L6933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6933) · [Before (L6933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6933)

```diff
-               }), (0, Li.jsxs)(ti.l, {
+               }), (0, ZR.jsxs)(TR.p, {
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6944-L6945` → after: `L6944-L6945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6944-L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6944-L6945) · [Before (L6944-L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6944-L6945)

```diff
-                       "--settle-y": `${FV.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(FV.b,FV.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${Ui.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(Ui.b,Ui.a)/Math.PI).toFixed(2)}deg`
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6955` → after: `L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6955) · [Before (L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6955)

```diff
-                     children: (0, Li.jsx)(yi.e, {
+                     children: (0, ZR.jsx)(IR.c, {
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7006` → after: `L7006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7006) · [Before (L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7006)

```diff
-     var ul = FV(65719);
+     var NW = Ui(65813);
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7020` → after: `L7020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020) · [Before (L7020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7020)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7025` → after: `L7025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7025) · [Before (L7025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7025)

```diff
-           children: (0, di.f)(FV)
+           children: (0, SR.e)(Ui)
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7044` → after: `L7044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7044) · [Before (L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7044)

```diff
-       } = (0, Xi.D)(), KV = function(VV) {
+       } = (0, PR.H)(), li = function(ii) {
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7064` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7064) · [Before (L7064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7064)

```diff
-           children: [(0, Li.jsx)(yi.e, {
+           children: [(0, ZR.jsx)(IR.c, {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7083` → after: `L7083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7083) · [Before (L7083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7083)

```diff
-           }), (0, Li.jsx)(ti.d, {
+           }), (0, ZR.jsx)(TR.e, {
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7092` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7092) · [Before (L7092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7092)

```diff
-       }, FV.justBought ? iV : 0)
+       }, Ui.justBought ? Ri : 0)
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7112` → after: `L7112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7112) · [Before (L7112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7112)

```diff
-       } = (0, Xi.D)(), jV = (0, ul.e)(GV, fV, FV);
+       } = (0, PR.H)(), Zi = (0, NW.d)(ui, mi, Ui);
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7157` → after: `L7157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7157) · [Before (L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7157)

```diff
-               }), (0, Li.jsx)(ti.g, {
+               }), (0, ZR.jsx)(TR.h, {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7201` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7201) · [Before (L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7201)

```diff
-       const FV = (0, Mi.f)(Gk, GV.getSnapshot()),
+       const Ui = (0, DR.i)(ee, ui.getSnapshot()),
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7247` → after: `L7247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7247) · [Before (L7247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7247)

```diff
-         className: ii()("SkyblockMoon", `Moon-${GV}`, FV),
+         className: WR()("SkyblockMoon", `Moon-${ui}`, Ui),
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7256` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7256) · [Before (L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7256)

```diff
-       const FV = (0, Mi.f)(ik, GV.getSnapshot()),
+       const Ui = (0, DR.i)(me, ui.getSnapshot()),
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7259-L7260` → after: `L7259-L7260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7259-L7260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7259-L7260) · [Before (L7259-L7260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7259-L7260)

```diff
-         } = (0, Xi.D)();
-       return FV.enabled ? (0, Li.jsx)(fi.f, {
+         } = (0, PR.H)();
+       return Ui.enabled ? (0, ZR.jsx)(lR.g, {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7291` → after: `L7291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7291) · [Before (L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7291)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7312` → after: `L7312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7312) · [Before (L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7312)

```diff
-       const FV = (0, Mi.f)(ik, GV.getSnapshot()),
+       const Ui = (0, DR.i)(me, ui.getSnapshot()),
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7315` → after: `L7315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7315) · [Before (L7315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7315)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7343` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7343) · [Before (L7343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7343)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7408` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7408) · [Before (L7408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7408)

```diff
-       } = (0, Xi.D)(), fV = kV.shop, KV = (null === (GV = kV.sparkle) || void 0 === GV ? void 0 : GV.id) === FV.id;
+       } = (0, PR.H)(), mi = ei.shop, li = (null === (ui = ei.sparkle) || void 0 === ui ? void 0 : ui.id) === Ui.id;
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7437` → after: `L7437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7437) · [Before (L7437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7437)

```diff
-             }), (0, Li.jsx)(ti.W, {
+             }), (0, ZR.jsx)(TR.U, {
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7447` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7447) · [Before (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7447)

```diff
-           }) : (0, Li.jsx)(ti.d, {
+           }) : (0, ZR.jsx)(TR.e, {
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7456` → after: `L7456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7456) · [Before (L7456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7456)

```diff
-           }) : (0, Li.jsx)(ti.d, {
+           }) : (0, ZR.jsx)(TR.e, {
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7480` → after: `L7480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7480) · [Before (L7480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7480)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7495` → after: `L7495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7495) · [Before (L7495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7495)

```diff
-         }) : (0, Li.jsx)(ti.d, {
+         }) : (0, ZR.jsx)(TR.e, {
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7515` → after: `L7515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7515) · [Before (L7515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7515)

```diff
-       const FV = (0, Mi.f)(gk, GV.getSnapshot()),
+       const Ui = (0, DR.i)(de, ui.getSnapshot()),
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7518` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7518) · [Before (L7518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7518)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7600` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7600) · [Before (L7600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7600)

```diff
-               }) : (0, Li.jsx)(ti.d, {
+               }) : (0, ZR.jsx)(TR.e, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7624` → after: `L7624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7624) · [Before (L7624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7624)

```diff
-       const FV = (0, Mi.f)(gk, GV.getSnapshot()),
+       const Ui = (0, DR.i)(de, ui.getSnapshot()),
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7627-L7628` → after: `L7627-L7628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7627-L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7627-L7628) · [Before (L7627-L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7627-L7628)

```diff
-         } = (0, Xi.D)();
-       return FV.releasing ? (0, Li.jsx)(fi.f, {
+         } = (0, PR.H)();
+       return Ui.releasing ? (0, ZR.jsx)(lR.g, {
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7661` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7661) · [Before (L7661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7661)

```diff
-       } = (0, Xi.D)(), lV = GV.featuredFish;
+       } = (0, PR.H)(), Wi = ui.featuredFish;
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7663) · [Before (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7663)

```diff
-         className: ii()("SkyblockKeepersChairIsland", `Island-${GV.id}`, GV.favoured && "Aimed", !GV.relit && "Dark"),
+         className: WR()("SkyblockKeepersChairIsland", `Island-${ui.id}`, ui.favoured && "Aimed", !ui.relit && "Dark"),
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7673` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7673) · [Before (L7673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7673)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7690` → after: `L7690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7690) · [Before (L7690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7690)

```diff
-         }) : (0, Li.jsx)(ti.d, {
+         }) : (0, ZR.jsx)(TR.e, {
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7709-L7710` → after: `L7709-L7710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7709-L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7709-L7710) · [Before (L7709-L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7709-L7710)

```diff
-       const kV = (0, Mi.f)(Ik, GV.getSnapshot()),
-         iV = (0, Mi.f)(gk, FV.getSnapshot()),
+       const ei = (0, DR.i)(Se, ui.getSnapshot()),
+         Ri = (0, DR.i)(de, Ui.getSnapshot()),
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7714) · [Before (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7714)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7740` → after: `L7740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7740) · [Before (L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7740)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7785` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7785) · [Before (L7785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7785)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7815` → after: `L7815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7815) · [Before (L7815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7815)

```diff
-           }), GV.aimed && (0, Li.jsx)(ti.W, {
+           }), ui.aimed && (0, ZR.jsx)(TR.U, {
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7837` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7837) · [Before (L7837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7837)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(Xk, GV.getSnapshot());
+       } = (0, PR.H)(), ei = (0, DR.i)(De, ui.getSnapshot());
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7842` → after: `L7842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7842) · [Before (L7842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7842)

```diff
-       return (0, Li.jsx)(fi.f, {
+       return (0, ZR.jsx)(lR.g, {
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7853` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7853) · [Before (L7853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7853)

```diff
-           }, `pulse:${kV.newsToken}`), (0, Li.jsx)("span", {
+           }, `pulse:${ei.newsToken}`), (0, ZR.jsx)("span", {
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7856` → after: `L7856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7856) · [Before (L7856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7856)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7860` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7860) · [Before (L7860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7860)

```diff
-           }, `icon:${kV.newsToken}`), kV.freshCount > 0 && (0, Li.jsx)("span", {
+           }, `icon:${ei.newsToken}`), ei.freshCount > 0 && (0, ZR.jsx)("span", {
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7884` → after: `L7884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7884) · [Before (L7884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7884)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7892` → after: `L7892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7892) · [Before (L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7892)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7941` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7941) · [Before (L7941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7941)

```diff
-       } = (0, Xi.D)(), iV = (0, Mi.f)(uk, GV.getSnapshot()), lV = iV.islands.find((VV => VV.id === FV));
+       } = (0, PR.H)(), Ri = (0, DR.i)(Ke, ui.getSnapshot()), Wi = Ri.islands.find((ii => ii.id === Ui));
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7958` → after: `L7958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7958) · [Before (L7958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7958)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7971` → after: `L7971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7971) · [Before (L7971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7971)

```diff
-       const kV = (0, Mi.f)(uk, FV.getSnapshot()),
+       const ei = (0, DR.i)(Ke, Ui.getSnapshot()),
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7974` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7974) · [Before (L7974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7974)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7977` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7977) · [Before (L7977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7977)

```diff
-       const fV = null !== (GV = kV.islands.find((VV => VV.id === kV.selected))) && void 0 !== GV ? GV : null;
+       const mi = null !== (ui = ei.islands.find((ii => ii.id === ei.selected))) && void 0 !== ui ? ui : null;
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8000` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8000) · [Before (L8000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8000)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8016` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8016) · [Before (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8016)

```diff
-                 className: ii()("SkyblockReachLogTab", `Island-${VV.id}`, GV && "Selected", VV.charm.given && "GoldPage"),
+                 className: WR()("SkyblockReachLogTab", `Island-${ii.id}`, ui && "Selected", ii.charm.given && "GoldPage"),
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8027` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8027) · [Before (L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8027)

```diff
-             className: ii()("SkyblockRegularsPage", null !== fV && `Island-${fV.id}`),
+             className: WR()("SkyblockRegularsPage", null !== mi && `Island-${mi.id}`),
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8063-L8064` → after: `L8063-L8064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8063-L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8063-L8064) · [Before (L8063-L8064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8063-L8064)

```diff
-         "--x": `${(88*(.618034*GV%1)).toFixed(1)}%`,
-         "--y": `${(10+37*GV%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*ui%1)).toFixed(1)}%`,
+         "--y": `${(10+37*ui%70).toFixed(1)}%`,
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8074` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8074) · [Before (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8074)

```diff
-         "--left": `${(3+94*((.618034*GV+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*ui+.3)%1)).toFixed(1)}%`,
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8077-L8078` → after: `L8077-L8078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8077-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8077-L8078) · [Before (L8077-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8077-L8078)

```diff
-         "--duration": `${(8+7*GV%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*GV%12).toFixed(2)}s`
+         "--duration": `${(8+7*ui%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*ui%12).toFixed(2)}s`
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8085` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8085) · [Before (L8085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8085)

```diff
-           className: ii()("SkyblockReachLogDepths", null !== GV && `Island-${GV}`),
+           className: WR()("SkyblockReachLogDepths", null !== ui && `Island-${ui}`),
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8090` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8090) · [Before (L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8090)

```diff
-           }, `shaft${GV}`))), Mf.map(((VV, GV) => (0, Li.jsx)("span", {
+           }, `shaft${ui}`))), Sm.map(((ii, ui) => (0, ZR.jsx)("span", {
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8093` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8093) · [Before (L8093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8093)

```diff
-           }, `mote${GV}`))), Lf.map(((VV, GV) => (0, Li.jsx)("span", {
+           }, `mote${ui}`))), Pm.map(((ii, ui) => (0, ZR.jsx)("span", {
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8096` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8096) · [Before (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8096)

```diff
-           }, `bubble${GV}`)))]
+           }, `bubble${ui}`)))]
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8107` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8107) · [Before (L8107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8107)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8116` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8116) · [Before (L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8116)

```diff
-         title: `${FV("skyblockGame:hiddenWatersTitle")}: ${iV}`,
+         title: `${Ui("skyblockGame:hiddenWatersTitle")}: ${Ri}`,
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8119) · [Before (L8119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8119)

```diff
-           viewBox: `0 0 100 ${kV}`,
+           viewBox: `0 0 100 ${ei}`,
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8153` → after: `L8153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8153) · [Before (L8153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8153)

```diff
-       } = (0, Xi.D)(), iV = null === GV || void 0 === GV ? void 0 : GV.glimpses.get(FV);
+       } = (0, PR.H)(), Ri = null === ui || void 0 === ui ? void 0 : ui.glimpses.get(Ui);
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8164` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8164) · [Before (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8164)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8186` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8186) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8186)

```diff
-       of = wf.slice(0, 2);
+       dm = Ym.slice(0, 2);
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8189` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8189) · [Before (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8189)

```diff
-       return VV ? wf : of
+       return ii ? Ym : dm
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8199` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8199) · [Before (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8199)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8224` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8224) · [Before (L8224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8224)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8264` → after: `L8264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8264) · [Before (L8264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8264)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8282` → after: `L8282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8282) · [Before (L8282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8282)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8298` → after: `L8298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8298) · [Before (L8298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8298)

```diff
-           }), (0, Li.jsx)(yi.e, {
+           }), (0, ZR.jsx)(IR.c, {
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8329` → after: `L8329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8329) · [Before (L8329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8329)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8354` → after: `L8354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8354) · [Before (L8354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8354)

```diff
-       const fV = (0, Mi.f)(Xk, kV.getSnapshot()),
+       const mi = (0, DR.i)(De, ei.getSnapshot()),
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8356` → after: `L8356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8356) · [Before (L8356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8356)

```diff
-           return (0, Mi.f)(Sk, VV.getSnapshot())
+           return (0, DR.i)(ae, ii.getSnapshot())
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8358` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358) · [Before (L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358)

```diff
-         yV = (0, Mi.f)(uk, iV.getSnapshot()),
+         Gi = (0, DR.i)(Ke, Ri.getSnapshot()),
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8361` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8361) · [Before (L8361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8361)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8364` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8364) · [Before (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8364)

```diff
-       const XV = null !== (GV = fV.pages.find((VV => VV.id === fV.selected))) && void 0 !== GV ? GV : null;
+       const Si = null !== (ui = mi.pages.find((ii => ii.id === mi.selected))) && void 0 !== ui ? ui : null;
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8379` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8379) · [Before (L8379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8379)

```diff
-             island: null !== (FV = null === XV || void 0 === XV ? void 0 : XV.id) && void 0 !== FV ? FV : null
+             island: null !== (Ui = null === Si || void 0 === Si ? void 0 : Si.id) && void 0 !== Ui ? Ui : null
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8391` → after: `L8391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8391) · [Before (L8391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8391)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8408` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8408) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8408)

```diff
-                 className: ii()("SkyblockReachLogTab", `Island-${VV.id}`, GV && "Selected", !VV.awake && "Asleep", VV.gold && "GoldPage", FV && "HasNews"),
+                 className: WR()("SkyblockReachLogTab", `Island-${ii.id}`, ui && "Selected", !ii.awake && "Asleep", ii.gold && "GoldPage", Ui && "HasNews"),
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8425` → after: `L8425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8425) · [Before (L8425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8425)

```diff
-             className: ii()("SkyblockReachLogPage", null !== XV && `Island-${XV.id}`),
+             className: WR()("SkyblockReachLogPage", null !== Si && `Island-${Si.id}`),
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8439` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8439) · [Before (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8439)

```diff
-             className: ii()("SkyblockReachLogFooter", null !== XV && `Island-${XV.id}`, !0 === (null === XV || void 0 === XV ? void 0 : XV.gold) && "GoldPage"),
+             className: WR()("SkyblockReachLogFooter", null !== Si && `Island-${Si.id}`, !0 === (null === Si || void 0 === Si ? void 0 : Si.gold) && "GoldPage"),
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8456` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8456) · [Before (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8456)

```diff
-     var Bf = FV(7918);
+     var rm = Ui(8162);
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8484` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484) · [Before (L8484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(Hk, GV.getSnapshot()), iV = Ai();
+       } = (0, PR.H)(), ei = (0, DR.i)(Me, ui.getSnapshot()), Ri = hR();
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8509` → after: `L8509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8509) · [Before (L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8509)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8519` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8519) · [Before (L8519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8519)

```diff
-               children: kV.characters.map((VV => (0, Li.jsx)(ti.d, {
+               children: ei.characters.map((ii => (0, ZR.jsx)(TR.e, {
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8526` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8526) · [Before (L8526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8526)

```diff
-                 children: (0, Li.jsx)(Ii.c, {
+                 children: (0, ZR.jsx)(vR.b, {
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8532` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8532) · [Before (L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8532)

```diff
-               children: [null !== kV.questFocus && (0, Li.jsx)(ti.d, {
+               children: [null !== ei.questFocus && (0, ZR.jsx)(TR.e, {
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8556` → after: `L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8556) · [Before (L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8556)

```diff
-       const FV = (0, Mi.f)(zk, GV.getSnapshot()),
+       const Ui = (0, DR.i)(pe, ui.getSnapshot()),
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8559` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8559) · [Before (L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8559)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8583` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8583) · [Before (L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8583)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8621` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8621) · [Before (L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8621)

```diff
-                   kit: (0, Hi.g)(VV.rank.icon)
+                   kit: (0, AR.i)(ii.rank.icon)
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8686` → after: `L8686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8686) · [Before (L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8686)

```diff
-       const kV = (0, Mi.f)(sG, GV.getNotificationSnapshot()),
+       const ei = (0, DR.i)(Bu, ui.getNotificationSnapshot()),
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8688` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8688) · [Before (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8688)

```diff
-       return (0, Mi.d)("qteStateUpdated", (VV => {
+       return (0, DR.h)("qteStateUpdated", (ii => {
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8696` → after: `L8696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8696) · [Before (L8696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8696)

```diff
-           className: `SkyblockQuestNotification ${kV.kind} ${kV.phase}`,
+           className: `SkyblockQuestNotification ${ei.kind} ${ei.phase}`,
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8698` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8698) · [Before (L8698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8698)

```diff
-             "--quest-notification-duration": `${kV.durationMs}ms`,
+             "--quest-notification-duration": `${ei.durationMs}ms`,
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8711` → after: `L8711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8711) · [Before (L8711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8711)

```diff
-               children: (0, Li.jsx)(yi.e, {
+               children: (0, ZR.jsx)(IR.c, {
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8744` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8744) · [Before (L8744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8744)

```diff
-         }, `waypoint-${kV.token}`)]
+         }, `waypoint-${ei.token}`)]
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8750` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8750) · [Before (L8750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8750)

```diff
-       return `${GV>>16&255}, ${GV>>8&255}, ${255&GV}`
+       return `${ui>>16&255}, ${ui>>8&255}, ${255&ui}`
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8758` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8758) · [Before (L8758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8758)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(oF, GV.getSnapshot());
+       } = (0, PR.H)(), ei = (0, DR.i)(tU, ui.getSnapshot());
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8768` → after: `L8768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8768) · [Before (L8768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8768)

```diff
-           "--portal-duration": `${kV.durationMs}ms`
+           "--portal-duration": `${ei.durationMs}ms`
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8838-L8839` → after: `L8838-L8839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8838-L8839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8838-L8839) · [Before (L8838-L8839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8838-L8839)

```diff
-               left: `${iV.x}px`,
-               top: `${iV.y}px`,
+               left: `${Ri.x}px`,
+               top: `${Ri.y}px`,
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8845` → after: `L8845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8845) · [Before (L8845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8845)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8875-L8878` → after: `L8875-L8878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8875-L8878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8875-L8878) · [Before (L8875-L8878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8875-L8878)

```diff
-             left: `${GV.x}px`,
-             top: `${GV.y}px`,
-             "--coin-bx": `${VV.x}px`,
-             "--coin-by": `${VV.y}px`,
+             left: `${ui.x}px`,
+             top: `${ui.y}px`,
+             "--coin-bx": `${ii.x}px`,
+             "--coin-by": `${ii.y}px`,
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8881` → after: `L8881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8881) · [Before (L8881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8881)

```diff
-             "--coin-delay": `${cF(lV,kV)}ms`,
+             "--coin-delay": `${kU(Wi,ei)}ms`,
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8884` → after: `L8884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8884) · [Before (L8884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8884)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8904` → after: `L8904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8904) · [Before (L8904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8904)

```diff
-           children: [(0, Li.jsx)(yi.e, {
+           children: [(0, ZR.jsx)(IR.c, {
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8907` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8907) · [Before (L8907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8907)

```diff
-           }), (0, di.f)(FV.dailyRewardCoins)]
+           }), (0, SR.e)(Ui.dailyRewardCoins)]
```

#### 488. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8910` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8910) · [Before (L8910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8910)

```diff
-           children: [(0, Li.jsx)(yi.e, {
+           children: [(0, ZR.jsx)(IR.c, {
```

#### 489. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8939` → after: `L8939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8939) · [Before (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8939)

```diff
-               children: [(0, Li.jsx)(yi.e, {
+               children: [(0, ZR.jsx)(IR.c, {
```

#### 490. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8942` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8942) · [Before (L8942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8942)

```diff
-               }), (0, di.f)(VV.dailyRewardCoins)]
+               }), (0, SR.e)(ii.dailyRewardCoins)]
```

#### 491. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8945` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8945) · [Before (L8945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8945)

```diff
-               children: [(0, Li.jsx)(yi.e, {
+               children: [(0, ZR.jsx)(IR.c, {
```

#### 492. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8961` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8961) · [Before (L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8961)

```diff
-       } = (0, Xi.D)(), kV = (0, AV.useRef)(null), iV = (0, AV.useRef)(null), [lV, fV] = (0, AV.useState)(null);
+       } = (0, PR.H)(), ei = (0, qi.useRef)(null), Ri = (0, qi.useRef)(null), [Wi, mi] = (0, qi.useState)(null);
```

#### 493. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8967` → after: `L8967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8967) · [Before (L8967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8967)

```diff
-           const VV = Array.from(null !== (FV = null === (lV = iV.current) || void 0 === lV ? void 0 : lV.children) && void 0 !== FV ? FV : [], (VV => vf(VV.getBoundingClientRect())));
+           const ii = Array.from(null !== (Ui = null === (Wi = Ri.current) || void 0 === Wi ? void 0 : Wi.children) && void 0 !== Ui ? Ui : [], (ii => cm(ii.getBoundingClientRect())));
```

#### 494. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8978` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8978) · [Before (L8978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8978)

```diff
-           const [FV, kV] = (0, AV.useState)((() => (0, CG.e)() ? VV : 0));
+           const [Ui, ei] = (0, qi.useState)((() => (0, fu.e)() ? ii : 0));
```

#### 495. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8997` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8997) · [Before (L8997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8997)

```diff
-           "--daily-duration": `${GV.durationMs}ms`
+           "--daily-duration": `${ui.durationMs}ms`
```

#### 496. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9020` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9020) · [Before (L9020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9020)

```diff
-             children: [(0, Li.jsx)(yi.e, {
+             children: [(0, ZR.jsx)(IR.c, {
```

#### 497. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9024` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9024) · [Before (L9024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9024)

```diff
-               children: ["+", (0, di.f)(yV)]
+               children: ["+", (0, SR.e)(Gi)]
```

#### 498. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9031` → after: `L9031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9031) · [Before (L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9031)

```diff
-               children: [(0, Li.jsx)(yi.e, {
+               children: [(0, ZR.jsx)(IR.c, {
```

#### 499. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9059` → after: `L9059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9059) · [Before (L9059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9059)

```diff
-         const FV = (0, Mi.f)(qF, GV.getSnapshot());
+         const Ui = (0, DR.i)(hU, ui.getSnapshot());
```

#### 500. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9072-L9073` → after: `L9072-L9073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9072-L9073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9072-L9073) · [Before (L9072-L9073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9072-L9073)

```diff
-         "--letter-delay": `${hf(VV)}ms`,
-         "--letter-land": `${hf(VV)+300}ms`
+         "--letter-delay": `${Bm(ii)}ms`,
+         "--letter-land": `${Bm(ii)+300}ms`
```

#### 501. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9115` → after: `L9115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9115) · [Before (L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9115)

```diff
-       } = (0, Xi.D)(), KV = null !== (GV = null === (FV = iV.items[0]) || void 0 === FV ? void 0 : FV.itemName) && void 0 !== GV ? GV : bf;
+       } = (0, PR.H)(), li = null !== (ui = null === (Ui = Ri.items[0]) || void 0 === Ui ? void 0 : Ui.itemName) && void 0 !== ui ? ui : wm;
```

#### 502. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9122` → after: `L9122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9122) · [Before (L9122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9122)

```diff
-           children: (0, Li.jsx)(yi.e, {
+           children: (0, ZR.jsx)(IR.c, {
```

#### 503. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9128` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9128) · [Before (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9128)

```diff
-           children: fV(iV.reasonKey, null !== (kV = iV.reasonParams) && void 0 !== kV ? kV : void 0)
+           children: mi(Ri.reasonKey, null !== (ei = Ri.reasonParams) && void 0 !== ei ? ei : void 0)
```

#### 504. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9133` → after: `L9133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9133) · [Before (L9133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9133)

```diff
-             children: [(0, Li.jsx)(yi.e, {
+             children: [(0, ZR.jsx)(IR.c, {
```

#### 505. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9136` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9136) · [Before (L9136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9136)

```diff
-             }), "+", (0, di.f)(iV.coins)]
+             }), "+", (0, SR.e)(Ri.coins)]
```

#### 506. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9139` → after: `L9139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9139) · [Before (L9139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9139)

```diff
-             children: [(0, Li.jsx)(yi.e, {
+             children: [(0, ZR.jsx)(IR.c, {
```

#### 507. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9154` → after: `L9154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9154) · [Before (L9154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9154)

```diff
-       } = (0, Xi.D)();
+       } = (0, PR.H)();
```

#### 508. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9158` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9158) · [Before (L9158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9158)

```diff
-           "--mail-duration": `${GV.durationMs}ms`,
+           "--mail-duration": `${ui.durationMs}ms`,
```

#### 509. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9161` → after: `L9161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9161) · [Before (L9161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9161)

```diff
-           "--more-land": `${hf(GV.letters.length)+300}ms`
+           "--more-land": `${Bm(ui.letters.length)+300}ms`
```

#### 510. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9194` → after: `L9194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9194) · [Before (L9194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9194)

```diff
-       const FV = (0, Mi.f)(aF, GV.getSnapshot());
+       const Ui = (0, DR.i)(nU, ui.getSnapshot());
```

#### 511. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9206` → after: `L9206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9206) · [Before (L9206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9206)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(wk, GV.getSnapshot());
+       } = (0, PR.H)(), ei = (0, DR.i)(Oe, ui.getSnapshot());
```

#### 512. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9217` → after: `L9217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9217) · [Before (L9217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9217)

```diff
-       return (0, Li.jsx)(fi.f, {
+       return (0, ZR.jsx)(lR.g, {
```

#### 513. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9220` → after: `L9220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9220) · [Before (L9220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9220)

```diff
-           className: ii()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${kV.fuelState}`, {
+           className: WR()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${ei.fuelState}`, {
```

#### 514. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9225-L9226` → after: `L9225-L9226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9225-L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9225-L9226) · [Before (L9225-L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9225-L9226)

```diff
-             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${kV.flare}`
-           }, `flare:${kV.flareToken}`), (0, Li.jsx)("div", {
+             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${ei.flare}`
+           }, `flare:${ei.flareToken}`), (0, ZR.jsx)("div", {
```

#### 515. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9235` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9235) · [Before (L9235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9235)

```diff
-               children: (0, Li.jsx)(yi.e, {
+               children: (0, ZR.jsx)(IR.c, {
```

#### 516. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9239-L9240` → after: `L9239-L9240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9239-L9240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9239-L9240) · [Before (L9239-L9240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9239-L9240)

```diff
-             }, `${GV}:${VV.wornToken}`)))
-           }, `pieces:${kV.setLitToken}`), (0, Li.jsxs)("div", {
+             }, `${ui}:${ii.wornToken}`)))
+           }, `pieces:${ei.setLitToken}`), (0, ZR.jsxs)("div", {
```

#### 517. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9245` → after: `L9245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9245) · [Before (L9245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9245)

```diff
-               className: ii()("SkyblockMagmawardFuelCounter", kV.pulse && `SkyblockMagmawardFuelCounter-${kV.pulse}`),
+               className: WR()("SkyblockMagmawardFuelCounter", ei.pulse && `SkyblockMagmawardFuelCounter-${ei.pulse}`),
```

#### 518. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9248` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9248) · [Before (L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9248)

```diff
-                 children: (0, Li.jsx)(yi.e, {
+                 children: (0, ZR.jsx)(IR.c, {
```

#### 519. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9256` → after: `L9256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9256) · [Before (L9256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9256)

```diff
-             }, `counter:${kV.pulseToken}`), "burn" === kV.pulse && (0, Li.jsx)("span", {
+             }, `counter:${ei.pulseToken}`), "burn" === ei.pulse && (0, ZR.jsx)("span", {
```

#### 520. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9259` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9259) · [Before (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9259)

```diff
-             }, `ember:${kV.pulseToken}`)]
+             }, `ember:${ei.pulseToken}`)]
```

#### 521. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9261` → after: `L9261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9261) · [Before (L9261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9261)

```diff
-             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${iV.tone} SmallTextBold`,
+             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Ri.tone} SmallTextBold`,
```

#### 522. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9275-L9276` → after: `L9275-L9276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9275-L9276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9275-L9276) · [Before (L9275-L9276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9275-L9276)

```diff
-       } = (0, Xi.D)(), iV = (0, Mi.f)(tk, GV.getSnapshot());
-       return null === iV ? null : (0, Li.jsx)(fi.f, {
+       } = (0, PR.H)(), Ri = (0, DR.i)(Te, ui.getSnapshot());
+       return null === Ri ? null : (0, ZR.jsx)(lR.g, {
```

#### 523. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9291` → after: `L9291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9291) · [Before (L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9291)

```diff
-           }, `call:${iV.inRangeToken}`) : (0, Li.jsxs)(Li.Fragment, {
+           }, `call:${Ri.inRangeToken}`) : (0, ZR.jsxs)(ZR.Fragment, {
```

#### 524. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9312-L9313` → after: `L9312-L9313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9312-L9313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9312-L9313) · [Before (L9312-L9313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9312-L9313)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(Ak, GV.getSnapshot());
-       return null === kV ? null : (0, Li.jsx)(fi.f, {
+       } = (0, PR.H)(), ei = (0, DR.i)(he, ui.getSnapshot());
+       return null === ei ? null : (0, ZR.jsx)(lR.g, {
```

#### 525. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9325` → after: `L9325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9325) · [Before (L9325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9325)

```diff
-           }, `burst:${kV.burstToken}`), (0, Li.jsxs)("div", {
+           }, `burst:${ei.burstToken}`), (0, ZR.jsxs)("div", {
```

#### 526. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9330` → after: `L9330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9330) · [Before (L9330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9330)

```diff
-                 transform: `scaleX(${kV.ratio})`
+                 transform: `scaleX(${ei.ratio})`
```

#### 527. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9334` → after: `L9334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9334) · [Before (L9334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9334)

```diff
-             }, `gain:${kV.gainToken}`), kV.full && Array.from({
+             }, `gain:${ei.gainToken}`), ei.full && Array.from({
```

#### 528. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9341` → after: `L9341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9341) · [Before (L9341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9341)

```diff
-             children: (0, Li.jsx)(yi.e, {
+             children: (0, ZR.jsx)(IR.c, {
```

#### 529. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9350` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9350) · [Before (L9350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9350)

```diff
-           }, `ready:${kV.fullToken}`)]
+           }, `ready:${ei.fullToken}`)]
```

#### 530. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9361` → after: `L9361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9361) · [Before (L9361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9361)

```diff
-       } = (0, Xi.D)(), kV = (0, Mi.f)(ck, GV.getSnapshot());
+       } = (0, PR.H)(), ei = (0, DR.i)(re, ui.getSnapshot());
```

#### 531. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9365` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9365) · [Before (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9365)

```diff
-           animationDuration: `${kV.waitMs}ms`,
+           animationDuration: `${ei.waitMs}ms`,
```

#### 532. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9369` → after: `L9369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9369) · [Before (L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9369)

```diff
-           animationDuration: `${kV.waitMs}ms`
+           animationDuration: `${ei.waitMs}ms`
```

#### 533. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9422-L9423` → after: `L9422-L9423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9422-L9423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9422-L9423) · [Before (L9422-L9423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9422-L9423)

```diff
-             className: ii()("SkyblockTideChartCell", `Cell-${VV}`, iV && "Pulse", lV && "Cast", FV && GV.hereCell === kV && "Here")
-           }, `${kV}:${iV?`p${GV.pulseToken}`:""}:${lV?`c${GV.castToken}`:""}`)
+             className: WR()("SkyblockTideChartCell", `Cell-${ii}`, Ri && "Pulse", Wi && "Cast", Ui && ui.hereCell === ei && "Here")
+           }, `${ei}:${Ri?`p${ui.pulseToken}`:""}:${Wi?`c${ui.castToken}`:""}`)
```

#### 534. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9432` → after: `L9432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9432) · [Before (L9432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9432)

```diff
-       const FV = (0, Mi.f)(ak, GV.getSnapshot()),
+       const Ui = (0, DR.i)(je, ui.getSnapshot()),
```

#### 535. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9435` → after: `L9435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9435) · [Before (L9435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9435)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 536. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9443` → after: `L9443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9443) · [Before (L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9443)

```diff
-       return (0, Li.jsx)(fi.f, {
+       return (0, ZR.jsx)(lR.g, {
```

#### 537. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9471` → after: `L9471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9471) · [Before (L9471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9471)

```diff
-       const FV = (0, Mi.f)(ak, GV.getSnapshot()),
+       const Ui = (0, DR.i)(je, ui.getSnapshot()),
```

#### 538. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9474` → after: `L9474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9474) · [Before (L9474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9474)

```diff
-         } = (0, Xi.D)(),
+         } = (0, PR.H)(),
```

#### 539. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9500` → after: `L9500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9500) · [Before (L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9500)

```diff
-             }), (0, Li.jsx)(ti.g, {
+             }), (0, ZR.jsx)(TR.h, {
```

#### 540. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9514` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9514) · [Before (L9514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9514)

```diff
-                 GV.Rj(VV.island)
+                 ui.wD(ii.island)
```

#### 541. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9573` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9573) · [Before (L9573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9573)

```diff
-     var XK = FV(1422);
+     var Il = Ui(1329);
```

#### 542. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9582` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9582) · [Before (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9582)

```diff
-       } = (0, Xi.D)(), iV = kV.code;
+       } = (0, PR.H)(), Ri = ei.code;
```

#### 543. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9584` → after: `L9584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9584) · [Before (L9584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9584)

```diff
-         FV.setTranslator(((VV, GV) => (0, Xi.A)(iV, VV, GV)), iV, ((VV, GV) => (0, Xi.w)(iV, VV, GV)))
+         Ui.setTranslator(((ii, ui) => (0, PR.C)(Ri, ii, ui)), Ri, ((ii, ui) => (0, PR.w)(Ri, ii, ui)))
```

#### 544. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9586-L9587` → after: `L9586-L9587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9586-L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9586-L9587) · [Before (L9586-L9587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9586-L9587)

```diff
-       const lV = (0, Mi.f)(dV, FV.map.getSnapshot()),
-         fV = null !== (0, XK.q)();
+       const Wi = (0, DR.i)(vi, Ui.map.getSnapshot()),
+         mi = null !== (0, Il.s)();
```

#### 545. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9680` → after: `L9680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9680) · [Before (L9680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9680)

```diff
-     var jK = FV(13507);
+     var Pl = Ui(13801);
```

#### 546. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9722` → after: `L9722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9722) · [Before (L9722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9722)

```diff
-         Rj: !0,
+         wD: !0,
```

#### 547. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9736` → after: `L9736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9736) · [Before (L9736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9736)

```diff
-         Rj: !0,
+         wD: !0,
```

#### 548. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9792` → after: `L9792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9792) · [Before (L9792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9792)

```diff
-         return null !== (VV = null === (GV = this.localHook) || void 0 === GV ? void 0 : GV.hookId) && void 0 !== VV ? VV : null
+         return null !== (ii = null === (ui = this.localHook) || void 0 === ui ? void 0 : ui.hookId) && void 0 !== ii ? ii : null
```

#### 549. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9819` → after: `L9819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9819) · [Before (L9819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9819)

```diff
-     var YK = FV(3972);
+     var Ql = Ui(3983);
```

#### 550. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9908` → after: `L9908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9908) · [Before (L9908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9908)

```diff
-             blendMode: YK.b.Add,
+             blendMode: Ql.d.Add,
```

#### 551. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9914-L9919` → after: `L9914-L9919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9914-L9919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9914-L9919) · [Before (L9914-L9919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9914-L9919)

```diff
-     var tK = FV(1623),
-       qK = FV(2653),
-       AK = FV(36),
-       TK = FV(65648),
-       cK = FV(948);
-     const pK = cK.h.Ij * cK.h.playerEyeToHeightRatio;
+     var sl = Ui(1521),
+       Ol = Ui(2618),
+       tl = Ui(45),
+       Tl = Ui(65752),
+       ql = Ui(914);
+     const hl = ql.e.oD * ql.e.playerEyeToHeightRatio;
```

#### 552. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9964-L9965` → after: `L9964-L9965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9964-L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9964-L9965) · [Before (L9964-L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9964-L9965)

```diff
-     var BK = FV(2803),
-       mK = FV(65233);
+     var rl = Ui(2769),
+       kl = Ui(65307);
```

#### 553. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9969) · [Before (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9969)

```diff
-     for (const WK of MV.oc) DK[`${WK} Portal`] = WK;
+     for (const Kl of Pi.Cc) jl[`${Kl} Portal`] = Kl;
```

#### 554. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9971-L9972` → after: `L9971-L9972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9971-L9972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9971-L9972) · [Before (L9971-L9972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9971-L9972)

```diff
-       UK = Object.fromEntries(CK.map((VV => [VV, (0, MV.B)(MV.s[`${(0,MV.cd)(DK[VV])}Team`])])));
-     Object.fromEntries(CK.map((VV => [VV, MV.s[`${(0,MV.cd)(DK[VV])}UiText`]])));
+       Vl = Object.fromEntries(nl.map((ii => [ii, (0, Pi.J)(Pi.v[`${(0,Pi.Bd)(jl[ii])}Team`])])));
+     Object.fromEntries(nl.map((ii => [ii, Pi.v[`${(0,Pi.Bd)(jl[ii])}UiText`]])));
```

#### 555. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9979` → after: `L9979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9979) · [Before (L9979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9979)

```diff
-         this.unlocked = VV, this.PX();
+         this.unlocked = ii, this.xS();
```

#### 556. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10018` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10018) · [Before (L10018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10018)

```diff
-         const GV = this.unlocked ? this.portal.unlockedBlock : null !== (VV = this.portal.lockedBlock) && void 0 !== VV ? VV : "Light Gray Portal",
+         const ui = this.unlocked ? this.portal.unlockedBlock : null !== (ii = this.portal.lockedBlock) && void 0 !== ii ? ii : "Light Gray Portal",
```

#### 557. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10025` → after: `L10025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10025) · [Before (L10025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10025)

```diff
-             for (let lV = FV[2]; lV <= kV[2]; lV++) this.presentation.hasChunk(iV, VV, lV) && this.presentation.rY(iV, VV, lV) !== GV && this.presentation.tM(iV, VV, lV, GV)
+             for (let Wi = Ui[2]; Wi <= ei[2]; Wi++) this.presentation.hasChunk(Ri, ii, Wi) && this.presentation.RY(Ri, ii, Wi) !== ui && this.presentation.DP(Ri, ii, Wi, ui)
```

#### 558. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10028-L10030` → after: `L10028-L10030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10028-L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10028-L10030) · [Before (L10028-L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10028-L10030)

```diff
-     var EK = FV(1428),
-       uK = FV(65702);
-     FV(65692);
+     var El = Ui(1347),
+       fl = Ui(65797);
+     Ui(65790);
```

#### 559. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10046-L10047` → after: `L10046-L10047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10046-L10047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10046-L10047) · [Before (L10046-L10047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10046-L10047)

```diff
-           translate: (VV, GV) => (0, Xi.A)(tK.f.get().getCurrentLanguageCode(), VV, GV),
-           translateWithIcons: (VV, GV) => (0, Xi.w)(tK.f.get().getCurrentLanguageCode(), VV, GV),
+           translate: (ii, ui) => (0, PR.C)(sl.d.get().getCurrentLanguageCode(), ii, ui),
+           translateWithIcons: (ii, ui) => (0, PR.w)(sl.d.get().getCurrentLanguageCode(), ii, ui),
```

#### 560. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10049` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10049) · [Before (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10049)

```diff
-             VV ? (0, xV.C)() : (0, xV.m)()
+             ii ? (0, Ji.w)() : (0, Ji.i)()
```

#### 561. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10051` → after: `L10051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10051) · [Before (L10051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10051)

```diff
-           dismissMenu: xV.o,
+           dismissMenu: Ji.m,
```

#### 562. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10053` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10053) · [Before (L10053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10053)

```diff
-             sV.i.wX(SG, VV, !0)
+             wi.h.dS(Au, ii, !0)
```

#### 563. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10056` → after: `L10056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10056) · [Before (L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10056)

```diff
-             sV.i.wX(xG, VV, !0)
+             wi.h.dS(wu, ii, !0)
```

#### 564. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10059` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10059) · [Before (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10059)

```diff
-             sV.i.wX(sG, VV, !0)
+             wi.h.dS(Bu, ii, !0)
```

#### 565. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10062` → after: `L10062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10062) · [Before (L10062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10062)

```diff
-             sV.i.wX(bG, VV, !0)
+             wi.h.dS(Cu, ii, !0)
```

#### 566. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10065` → after: `L10065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10065) · [Before (L10065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10065)

```diff
-             sV.i.wX(YF, VV, !0)
+             wi.h.dS(sU, ii, !0)
```

#### 567. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10068` → after: `L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10068) · [Before (L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10068)

```diff
-             sV.i.wX(dV, VV, !0)
+             wi.h.dS(vi, ii, !0)
```

#### 568. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10071` → after: `L10071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10071) · [Before (L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10071)

```diff
-             sV.i.wX(Qk, VV, !0)
+             wi.h.dS(iR, ii, !0)
```

#### 569. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10074` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10074) · [Before (L10074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10074)

```diff
-             sV.i.wX(oF, VV, !0)
+             wi.h.dS(tU, ii, !0)
```

#### 570. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10076` → after: `L10076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10076) · [Before (L10076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10076)

```diff
-           isLoadingScreenUp: () => li.e.get("loadingOverlayVisible"),
+           isLoadingScreenUp: () => mR.c.get("loadingOverlayVisible"),
```

#### 571. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10078` → after: `L10078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10078) · [Before (L10078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10078)

```diff
-             sV.i.wX(qF, VV, !0)
+             wi.h.dS(hU, ii, !0)
```

#### 572. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10081` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10081) · [Before (L10081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10081)

```diff
-             sV.i.wX(aF, VV, !0)
+             wi.h.dS(nU, ii, !0)
```

#### 573. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10084` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10084) · [Before (L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10084)

```diff
-             sV.i.wX(mF, VV, !0)
+             wi.h.dS(HU, ii, !0)
```

#### 574. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10087` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10087) · [Before (L10087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10087)

```diff
-             sV.i.wX(hF, VV, !0)
+             wi.h.dS(ie, ii, !0)
```

#### 575. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10090` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10090) · [Before (L10090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10090)

```diff
-             sV.i.wX(Gk, VV, !0)
+             wi.h.dS(ee, ii, !0)
```

#### 576. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10093` → after: `L10093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10093) · [Before (L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10093)

```diff
-             sV.i.wX(Ik, VV, !0)
+             wi.h.dS(Se, ii, !0)
```

#### 577. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10096` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10096) · [Before (L10096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10096)

```diff
-             sV.i.wX(Xk, VV, !0)
+             wi.h.dS(De, ii, !0)
```

#### 578. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10099` → after: `L10099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10099) · [Before (L10099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10099)

```diff
-             sV.i.wX(gk, VV, !0)
+             wi.h.dS(de, ii, !0)
```

#### 579. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10102` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10102) · [Before (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10102)

```diff
-             sV.i.wX(wk, VV, !0)
+             wi.h.dS(Oe, ii, !0)
```

#### 580. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10105` → after: `L10105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10105) · [Before (L10105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10105)

```diff
-             sV.i.wX(tk, VV, !0)
+             wi.h.dS(Te, ii, !0)
```

#### 581. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10108` → after: `L10108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10108) · [Before (L10108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10108)

```diff
-             sV.i.wX(Ak, VV, !0)
+             wi.h.dS(he, ii, !0)
```

#### 582. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10111` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10111) · [Before (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10111)

```diff
-             sV.i.wX(ck, VV, !0)
+             wi.h.dS(re, ii, !0)
```

#### 583. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10114` → after: `L10114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10114) · [Before (L10114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10114)

```diff
-             sV.i.wX(ik, VV, !0)
+             wi.h.dS(me, ii, !0)
```

#### 584. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10117` → after: `L10117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10117) · [Before (L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10117)

```diff
-             sV.i.wX(ak, VV, !0)
+             wi.h.dS(je, ii, !0)
```

#### 585. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10120` → after: `L10120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10120) · [Before (L10120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10120)

```diff
-             sV.i.wX(uk, VV, !0)
+             wi.h.dS(Ke, ii, !0)
```

#### 586. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10123` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10123) · [Before (L10123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10123)

```diff
-             sV.i.wX(Sk, VV, !0)
+             wi.h.dS(ae, ii, !0)
```

#### 587. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10126` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10126) · [Before (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10126)

```diff
-             sV.i.wX(Hk, VV, !0)
+             wi.h.dS(Me, ii, !0)
```

#### 588. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10129` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10129) · [Before (L10129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10129)

```diff
-             sV.i.wX(zk, VV, !0)
+             wi.h.dS(pe, ii, !0)
```

#### 589. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10135` → after: `L10135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10135) · [Before (L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10135)

```diff
-             mV.playSound(lV, "exp_collect", .35, 1 + .6 * VV / (GV - 1)), sV.i.wX(AF, VV === GV - 1)
+             Vi.playSound(Wi, "exp_collect", .35, 1 + .6 * ii / (ui - 1)), wi.h.dS(gU, ii === ui - 1)
```

#### 590. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10146` → after: `L10146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10146) · [Before (L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10146)

```diff
-           journeyStorage: AK.m,
+           journeyStorage: tl.l,
```

#### 591. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10208` → after: `L10208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10208) · [Before (L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10208)

```diff
-         const UV = rK[null !== FV && void 0 !== FV ? FV : ""],
+         const fi = Nl[null !== Ui && void 0 !== Ui ? Ui : ""],
```

#### 592. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10215` → after: `L10215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10215) · [Before (L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10215)

```diff
-               return null !== VV && mV.checkValid(VV) ? mV.Yq(VV) : null
+               return null !== ii && Vi.checkValid(ii) ? Vi.bY(ii) : null
```

#### 593. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10221` → after: `L10221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10221) · [Before (L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10221)

```diff
-               NV.d.play("fishBite", VV)
+               Bi.h.play("fishBite", ii)
```

#### 594. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10229` → after: `L10229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10229) · [Before (L10229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10229)

```diff
-               const [GV, , FV] = mV.Yq(VV);
+               const [ui, , Ui] = Vi.bY(ii);
```

#### 595. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10249` → after: `L10249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10249) · [Before (L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10249)

```diff
-             playerPosition: () => mV.checkValid(lV) ? mV.Yq(lV) : null,
+             playerPosition: () => Vi.checkValid(Wi) ? Vi.bY(Wi) : null,
```

#### 596. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10251` → after: `L10251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10251) · [Before (L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10251)

```diff
-               MG: FV,
+               Ki: Ui,
```

#### 597. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10260` → after: `L10260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10260) · [Before (L10260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10260)

```diff
-             lavaParticles: (0, nV.d)(lV, (() => !zV.listsLava))
+             lavaParticles: (0, bi.b)(Wi, (() => !Li.listsLava))
```

#### 598. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10263-L10264` → after: `L10263-L10264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10263-L10264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10263-L10264) · [Before (L10263-L10264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10263-L10264)

```diff
-             mV = VV, DV = new mK.SkyblockEntityFacing(VV, UV ? rV : null), fV.portalTransit.resumeArrival(null !== FV && void 0 !== FV ? FV : null), (null !== FV && void 0 !== FV ? FV : iV) === iV && (hV = sV.i.subscribe("appManagerUpdated|menuStack", (VV => {
-               const GV = (0, EK.N)(VV);
+             Vi = ii, Hi = new kl.SkyblockEntityFacing(ii, fi ? ci : null), mi.portalTransit.resumeArrival(null !== Ui && void 0 !== Ui ? Ui : null), (null !== Ui && void 0 !== Ui ? Ui : Ri) === Ri && (iu = wi.h.subscribe("appManagerUpdated|menuStack", (ii => {
+               const ui = (0, El.I)(ii);
```

#### 599. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10267` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10267) · [Before (L10267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10267)

```diff
-             for (const [kV, iV] of Object.entries(null !== (GV = JV[null !== FV && void 0 !== FV ? FV : ""]) && void 0 !== GV ? GV : {})) {
+             for (const [ei, Ri] of Object.entries(null !== (ui = Ni[null !== Ui && void 0 !== Ui ? Ui : ""]) && void 0 !== ui ? ui : {})) {
```

#### 600. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10271-L10273` → after: `L10271-L10273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10271-L10273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10271-L10273) · [Before (L10271-L10273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10271-L10273)

```diff
-                 rY: (GV, FV, kV) => VV.blockIdToBlockName(VV.getBlockId(GV, FV, kV)),
-                 tM: (GV, FV, kV, iV) => {
-                   VV.tM(GV, FV, kV, iV)
+                 RY: (ui, Ui, ei) => ii.blockIdToBlockName(ii.getBlockId(ui, Ui, ei)),
+                 DP: (ui, Ui, ei, Ri) => {
+                   ii.DP(ui, Ui, ei, Ri)
```

#### 601. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10280` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10280) · [Before (L10280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10280)

```diff
-             BV = (0, BK.d)((VV => (0, cG.e)(VV) ? (0, cG.b)(VV) : null)), fV.resolveItemName = (GV, FV) => {
+             ni = (0, rl.e)((ii => (0, ku.c)(ii) ? (0, ku.b)(ii) : null)), mi.resolveItemName = (ui, Ui) => {
```

#### 602. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10282` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10282) · [Before (L10282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10282)

```diff
-               return kV && "object" === typeof kV && "translationKey" in kV ? FV(kV.translationKey, (0, Xi.s)(kV.params, qK.b.shown)) : "string" === typeof kV ? FV(kV) : GV
+               return ei && "object" === typeof ei && "translationKey" in ei ? Ui(ei.translationKey, (0, PR.t)(ei.params, Ol.d.shown)) : "string" === typeof ei ? Ui(ei) : ui
```

#### 603. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10284` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10284) · [Before (L10284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10284)

```diff
-               "quest" === VV ? mV.playSound(lV, "magicAccent1", 1, 1) : "skillLevel" === VV ? mV.playSound(lV, "magicAccent1", 1, .6) : "landmark" === VV ? mV.playSound(lV, "trumpetFlare", 1, .6) : "npcNote" === VV ? mV.playSound(lV, "magicAccent2", .8, 1.1) : "started" === VV ?  … [truncated]
+               "quest" === ii ? Vi.playSound(Wi, "magicAccent1", 1, 1) : "skillLevel" === ii ? Vi.playSound(Wi, "magicAccent1", 1, .6) : "landmark" === ii ? Vi.playSound(Wi, "trumpetFlare", 1, .6) : "npcNote" === ii ? Vi.playSound(Wi, "magicAccent2", .8, 1.1) : "started" === ii ?  … [truncated]
```

#### 604. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10295` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10295) · [Before (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10295)

```diff
-                   const kV = VV.playSound(GV, FV.Rj ? (0, jK.h)(FV.sound) : FV.sound, FV.volume, FV.rate);
+                   const ei = ii.playSound(ui, Ui.wD ? (0, Pl.d)(Ui.sound) : Ui.sound, Ui.volume, Ui.rate);
```

#### 605. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10308` → after: `L10308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10308) · [Before (L10308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10308)

```diff
-               (0, TK.d)(mV, lV)
+               (0, Tl.b)(Vi, Wi)
```

#### 606. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10310` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10310) · [Before (L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10310)

```diff
-             for (const FV of ["enemy", "npc"]) fV.compass.register(new eV(fV.map, FV, (GV => VV.checkValid(GV) ? VV.Yq(GV) : void 0), (GV => VV.isAlive(GV))))
+             for (const Ui of ["enemy", "npc"]) mi.compass.register(new Qi(mi.map, Ui, (ui => ii.checkValid(ui) ? ii.bY(ui) : void 0), (ui => ii.isAlive(ui))))
```

#### 607. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10313` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10313) · [Before (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10313)

```diff
-             const FV = mV.checkValid(lV) ? mV.Yq(lV) : null;
+             const Ui = Vi.checkValid(Wi) ? Vi.bY(Wi) : null;
```

#### 608. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10318` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10318) · [Before (L10318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10318)

```diff
-             hV && sV.i.unsubscribe(hV), null === (VV = BV) || void 0 === VV || VV(), zV.dispose(), null === (GV = DV) || void 0 === GV || GV.dispose(), SV.dispose(), fV.dispose(), null === (FV = KV) || void 0 === FV || FV(), null === (kV = yV) || void 0 === kV || kV(), null === ( … [truncated]
+             iu && wi.h.unsubscribe(iu), null === (ii = ni) || void 0 === ii || ii(), Li.dispose(), null === (ui = Hi) || void 0 === ui || ui.dispose(), ai.dispose(), mi.dispose(), null === (Ui = li) || void 0 === Ui || Ui(), null === (ei = Gi) || void 0 === ei || ei(), null === ( … [truncated]
```

#### 609. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10327-L10328` → after: `L10327-L10328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10327-L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10327-L10328) · [Before (L10327-L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10327-L10328)

```diff
-                 IV = ("hub" === FV || "mining_1" === FV) && (MV.Hc.some((VV => VV === KV)) || Object.hasOwn(WV, KV) || "mining_1" === FV && "Block of Coal" === KV);
-               VV || void 0 === yV && !IV || mV.tM(GV, kV, iV, null !== yV && void 0 !== yV ? yV : EV)
+                 Ii = ("hub" === Ui || "mining_1" === Ui) && (Pi.Zc.some((ii => ii === li)) || Object.hasOwn(Fi, li) || "mining_1" === Ui && "Block of Coal" === li);
+               ii || void 0 === Gi && !Ii || Vi.DP(ui, ei, Ri, null !== Gi && void 0 !== Gi ? Gi : yi)
```

#### 610. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10333` → after: `L10333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10333) · [Before (L10333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10333)

```diff
-             const [FV, kV, iV] = mV.Yq(GV);
+             const [Ui, ei, Ri] = Vi.bY(ui);
```

#### 611. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10338` → after: `L10338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10338) · [Before (L10338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10338)

```diff
-                 QV: GV
+                 Be: ui
```

#### 612. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10346` → after: `L10346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10346) · [Before (L10346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10346)

```diff
-               return void(null === (FV = bV.get(VV)) || void 0 === FV || FV.WX(kV))
+               return void(null === (Ui = Ci.get(ii)) || void 0 === Ui || Ui.oS(ei))
```

#### 613. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10348-L10356` → after: `L10348-L10356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10348-L10356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10348-L10356) · [Before (L10348-L10356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10348-L10356)

```diff
-             if ("skyblockDailyReward" === VV) return void fV.dailyReward.WX(GV);
-             if ("skyblockMailbox" === VV) return void fV.mailbox.WX(GV);
-             if ("skyblockPortalTransit" === VV) return void fV.portalTransit.WX(GV);
-             if ("skyblockLava" === VV) return void zV.WX(GV);
-             if ("skyblockForge" === VV) return void fV.forge.WX(GV);
-             if ("skyblockMagmaward" === VV) return void fV.magmaward.WX(GV);
-             if ("skyblockGlowtide" === VV) return void fV.glowtide.WX(GV);
-             if ("skyblockGlowMeter" === VV) return void fV.glowMeter.WX(GV);
-             if ("skyblockHushWait" === VV) return void fV.hushWait.WX(GV);
+             if ("skyblockDailyReward" === ii) return void mi.dailyReward.oS(ui);
+             if ("skyblockMailbox" === ii) return void mi.mailbox.oS(ui);
+             if ("skyblockPortalTransit" === ii) return void mi.portalTransit.oS(ui);
+             if ("skyblockLava" === ii) return void Li.oS(ui);
+             if ("skyblockForge" === ii) return void mi.forge.oS(ui);
+             if ("skyblockMagmaward" === ii) return void mi.magmaward.oS(ui);
+             if ("skyblockGlowtide" === ii) return void mi.glowtide.oS(ui);
+             if ("skyblockGlowMeter" === ii) return void mi.glowMeter.oS(ui);
+             if ("skyblockHushWait" === ii) return void mi.hushWait.oS(ui);
```

#### 614. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10359` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10359) · [Before (L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10359)

```diff
-               return fV.passage.WX(VV), fV.reachLog.receivePassagePhase(VV.passagePhase), tV ??= (0, qV.u)({
+               return mi.passage.oS(ii), mi.reachLog.receivePassagePhase(ii.passagePhase), ti ??= (0, Ti.t)({
```

#### 615. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10377` → after: `L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10377) · [Before (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10377)

```diff
-               return fV.tideCharts.WX(VV), void(VV.tideCharts.length > 0 && (TV ??= (0, qV.u)({
+               return mi.tideCharts.oS(ii), void(ii.tideCharts.length > 0 && (gi ??= (0, Ti.t)({
```

#### 616. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10389` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10389) · [Before (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10389)

```diff
-             if (VV === PV.x) {
+             if (ii === Ai.C) {
```

#### 617. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10395` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10395) · [Before (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10395)

```diff
-               return void SV.hookWaiting(VV, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.remainingMs) && void 0 !== kV ? kV : null)
+               return void ai.hookWaiting(ii, null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.remainingMs) && void 0 !== ei ? ei : null)
```

#### 618. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10398-L10399` → after: `L10398-L10399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10398-L10399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10398-L10399) · [Before (L10398-L10399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10398-L10399)

```diff
-             if ("skyblockSmuggler" === VV) return void fV.smuggler.WX(GV);
-             if ("skyblockKeepersChair" === VV) return fV.keepersChair.WX(GV), void fV.lampLight.setAtChair(fV.keepersChair.isAtChair());
+             if ("skyblockSmuggler" === ii) return void mi.smuggler.oS(ui);
+             if ("skyblockKeepersChair" === ii) return mi.keepersChair.oS(ui), void mi.lampLight.setAtChair(mi.keepersChair.isAtChair());
```

#### 619. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10403` → after: `L10403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10403) · [Before (L10403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10403)

```diff
-               if (fV.lampLight.WX(VV), VV.lampLightReleasing) OV ??= (0, qV.u)({
+               if (mi.lampLight.oS(ii), ii.lampLightReleasing) Oi ??= (0, Ti.t)({
```

#### 620. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10418-L10420` → after: `L10418-L10420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10418-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10418-L10420) · [Before (L10418-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10418-L10420)

```diff
-             if ("skyblockRegulars" === VV) return void fV.regulars.WX(GV);
-             if ("skyblockHiddenWaters" === VV) return void fV.hiddenWaters.WX(GV);
-             if ("skyblockReachLog" === VV) return fV.reachLog.WX(GV), void(oV ??= (0, qV.u)({
+             if ("skyblockRegulars" === ii) return void mi.regulars.oS(ui);
+             if ("skyblockHiddenWaters" === ii) return void mi.hiddenWaters.oS(ui);
+             if ("skyblockReachLog" === ii) return mi.reachLog.oS(ui), void(si ??= (0, Ti.t)({
```

#### 621. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10431` → after: `L10431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10431) · [Before (L10431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10431)

```diff
-               for (const [VV, FV, kV, iV] of GV) mV.tM(VV, FV, kV, iV);
+               for (const [ii, Ui, ei, Ri] of ui) Vi.DP(ii, Ui, ei, Ri);
```

#### 622. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10435-L10441` → after: `L10435-L10441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10435-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10435-L10441) · [Before (L10435-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10435-L10441)

```diff
-             else if ("skyblockMap" === VV) fV.map.WX(GV);
-             else if (VV === HV.g) fV.skills.WX(GV);
-             else if (VV === aV && "dialogue" === GV.kind) fV.dialogue.WX(GV);
-             else if (VV === aV) fV.quests.WX(GV);
-             else if ("skyblockDungeons" === VV) fV.dungeons.WX(GV);
-             else if ("sbCollections" === VV) fV.collections.WX(GV);
-             else if ("skyblockQuestGraph" === VV) fV.questGraph.WX(GV);
+             else if ("skyblockMap" === ii) mi.map.oS(ui);
+             else if (ii === Mi.e) mi.skills.oS(ui);
+             else if (ii === ji && "dialogue" === ui.kind) mi.dialogue.oS(ui);
+             else if (ii === ji) mi.quests.oS(ui);
+             else if ("skyblockDungeons" === ii) mi.dungeons.oS(ui);
+             else if ("sbCollections" === ii) mi.collections.oS(ui);
+             else if ("skyblockQuestGraph" === ii) mi.questGraph.oS(ui);
```

#### 623. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10444` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10444) · [Before (L10444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10444)

```diff
-               fV.autographs.WX(GV)
+               mi.autographs.oS(ui)
```

#### 624. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10447) · [Before (L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10447)

```diff
-               const VV = (0, qV.u)({
+               const ii = (0, Ti.t)({
```

#### 625. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10458` → after: `L10458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10458) · [Before (L10458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10458)

```diff
-                 GV = (0, xV.M)(fV.map.show);
+                 ui = (0, Ji.D)(mi.map.show);
```

#### 626. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10462` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10462) · [Before (L10462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10462)

```diff
-             }!IV && fV.skills.getSnapshot().enabled && (IV = (0, qV.u)({
+             }!Ii && mi.skills.getSnapshot().enabled && (Ii = (0, Ti.t)({
```

#### 627. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10472` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10472) · [Before (L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10472)

```diff
-             })), !wV && fV.collections.getSnapshot().enabled && (wV = (0, qV.u)({
+             })), !di && mi.collections.getSnapshot().enabled && (di = (0, Ti.t)({
```

#### 628. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10482` → after: `L10482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10482) · [Before (L10482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10482)

```diff
-             })), !XV && fV.quests.getSnapshot().enabled && (XV = (0, qV.u)({
+             })), !Si && mi.quests.getSnapshot().enabled && (Si = (0, Ti.t)({
```

#### 629. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10492` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10492) · [Before (L10492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10492)

```diff
-             })), !pV && fV.autographs.getSnapshot().enabled && (pV = (0, qV.u)({
+             })), !ki && mi.autographs.getSnapshot().enabled && (ki = (0, Ti.t)({
```

#### 630. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10505` → after: `L10505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10505) · [Before (L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10505)

```diff
-             (IV || XV || lV) && jV !== lV && (jV = lV, null === (dV = LV) || void 0 === dV || dV(), LV = (0, qV.u)({
+             (Ii || Si || Wi) && Zi !== Wi && (Zi = Wi, null === (vi = Di) || void 0 === vi || vi(), Di = (0, Ti.t)({
```

#### 631. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10517` → after: `L10517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10517) · [Before (L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10517)

```diff
-             KV || (KV = (0, xV.Q)((0, AV.createElement)(MK, {
+             li || (li = (0, Ji.J)((0, qi.createElement)(vl, {
```

#### 632. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10526` → after: `L10526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10526) · [Before (L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10526)

```diff
-           PX: () => {
+           xS: () => {
```

#### 633. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10528-L10529` → after: `L10528-L10529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10528-L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10528-L10529) · [Before (L10528-L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10528-L10529)

```diff
-             for (const GV of bV.values()) GV.PX();
-             zV.PX(), null === (VV = DV) || void 0 === VV || VV.PX(), fV.skills.PX(), fV.quests.PX(), fV.dailyReward.PX(), fV.mailbox.PX(), fV.map.PX()
+             for (const ui of Ci.values()) ui.xS();
+             Li.xS(), null === (ii = Hi) || void 0 === ii || ii.xS(), mi.skills.xS(), mi.quests.xS(), mi.dailyReward.xS(), mi.mailbox.xS(), mi.map.xS()
```

#### 634. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10534` → after: `L10534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10534) · [Before (L10534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10534)

```diff
-   65848: (VV, GV, FV) => {
+   65962: (ii, ui, Ui) => {
```

#### 635. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10539-L10540` → after: `L10539-L10540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10539-L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10539-L10540) · [Before (L10539-L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10539-L10540)

```diff
-     var kV = FV(169);
-     const iV = (0, kV.sb)([0, 0, -1]),
+     var ei = Ui(171);
+     const Ri = (0, ei.zb)([0, 0, -1]),
```

#### 636. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10543` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10543) · [Before (L10543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10543)

```diff
-         bearing: (0, kV.sb)([0, 0, 1])
+         bearing: (0, ei.zb)([0, 0, 1])
```

#### 637. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10546` → after: `L10546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10546) · [Before (L10546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10546)

```diff
-         bearing: (0, kV.sb)([-1, 0, 0])
+         bearing: (0, ei.zb)([-1, 0, 0])
```

#### 638. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10552` → after: `L10552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10552) · [Before (L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10552)

```diff
-         bearing: (0, kV.sb)([1, 0, 0])
+         bearing: (0, ei.zb)([1, 0, 0])
```
